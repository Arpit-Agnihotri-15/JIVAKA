import os, secrets, time, hashlib
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from fastapi import FastAPI, HTTPException, Request, Response
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy import create_engine, MetaData, Table, Column, String, LargeBinary, Integer, select

app = FastAPI()
db = create_engine(os.getenv("DATABASE_URL", "sqlite:///local.db"))
meta = MetaData()
vault = Table("vault", meta, Column("owner", String, primary_key=True),
              Column("version", Integer), Column("wrapped", LargeBinary), Column("data", LargeBinary))
meta.create_all(db)
master = AESGCM(bytes.fromhex(os.environ["VAULT_KEY"]))
codes, sessions, attempts = {}, {}, {}


class Phone(BaseModel):
    phone: str = Field(pattern=r"^\+91[6-9]\d{9}$")


class Challenge(Phone):
    code: str = Field(pattern=r"^[0-9]{6}$")


class Record(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True, str_max_length=800)
    version: int = Field(ge=0)
    name: str = Field(min_length=1, max_length=80)
    allergies: str
    medications: str
    conditions: str
    contact: str
    insurance: str
    accounts: str


@app.middleware("http")
async def protect(req: Request, next_call):
    if req.method != "GET" and req.headers.get("origin") != "http://127.0.0.1:3000":
        return Response(status_code=403)
    res = await next_call(req)
    res.headers["Cache-Control"] = "no-store"
    return res


@app.post("/api/code")
async def issue(body: Phone):
    if os.getenv("LOCAL_OTP") != "1":
        raise HTTPException(503, "SMS provider unavailable")
    now = time.time()
    if attempts.get(body.phone, 0) > now:
        raise HTTPException(429, "Wait a minute before trying again")
    attempts[body.phone] = now + 60
    code = f"{secrets.randbelow(1000000):06}"
    codes[body.phone] = [code, now + 300, 5]
    print("Local development code", code, flush=True)
    return {"expires": 300}


@app.post("/api/login")
async def login(body: Challenge, response: Response):
    entry = codes.get(body.phone)
    if not entry or entry[1] <= time.time() or not entry[2]:
        raise HTTPException(401, "Request a new code")
    entry[2] -= 1
    if not secrets.compare_digest(entry[0], body.code):
        raise HTTPException(401, "Incorrect code")
    del codes[body.phone]
    token = secrets.token_urlsafe(32)
    sessions[token] = (hashlib.sha256(body.phone.encode()).hexdigest(), time.time()+1800)
    response.set_cookie("sid", token, httponly=True, samesite="strict", max_age=1800)
    return {"authenticated": True}


@app.post("/api/logout")
async def logout(request: Request, response: Response):
    sessions.pop(request.cookies.get("sid"), None)
    response.delete_cookie("sid")


def owner(request):
    uid, expiry = sessions.get(request.cookies.get("sid"), (None, 0))
    if expiry <= time.time():
        raise HTTPException(401, "Sign in again")
    return uid


def seal(cipher, data, uid):
    nonce = secrets.token_bytes(12)
    return nonce + cipher.encrypt(nonce, data, uid.encode())


@app.get("/api/vault")
def read(request: Request):
    uid = owner(request)
    with db.connect() as conn:
        row = conn.execute(select(vault).where(vault.c.owner == uid)).first()
    if not row:
        return None
    key = master.decrypt(row.wrapped[:12], row.wrapped[12:], uid.encode())
    return Record.model_validate_json(AESGCM(key).decrypt(row.data[:12], row.data[12:], uid.encode()))


@app.put("/api/vault")
def save(request: Request, body: Record):
    uid = owner(request)
    old = body.version
    body.version += 1
    key = AESGCM.generate_key(bit_length=256)
    values = dict(version=body.version, wrapped=seal(master, key, uid),
                  data=seal(AESGCM(key), body.model_dump_json().encode(), uid))
    from sqlalchemy.exc import IntegrityError
    try:
        with db.begin() as conn:
            if old == 0:
                conn.execute(vault.insert().values(owner=uid, **values))
            elif not conn.execute(vault.update().where(vault.c.owner == uid, vault.c.version == old).values(**values)).rowcount:
                raise HTTPException(409, "Reload before editing this newer record")
    except IntegrityError:
        raise HTTPException(409, "Record already exists")
    return body

