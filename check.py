from pathlib import Path
import os, tempfile, secrets
from fastapi.testclient import TestClient
with tempfile.TemporaryDirectory() as temp:
    os.environ.update(VAULT_KEY=secrets.token_hex(32), LOCAL_OTP="1", DATABASE_URL="sqlite:///"+temp+"/test.db")
    import api
    client = TestClient(api.app, headers={"origin":"http://127.0.0.1:3000"})
    route = "/api/vault"
    assert client.get(route).status_code == 401
    def enter(phone):
        assert client.post("/api/code",json=dict(phone=phone)).is_success
        assert client.post("/api/code",json=dict(phone=phone)).status_code == 429
        data = dict(phone=phone,code=api.codes[phone][0])
        assert client.post("/api/login",json=data).is_success
        assert client.post("/api/login",json=data).status_code == 401
        assert client.get(route).json() is None
    enter("+919999999999")
    row = dict(version=0,name="Test Person",allergies="",conditions="",medications="",contact="",insurance="",accounts="")
    assert client.put(route,json=row).json()["version"] == 1
    assert client.put(route,json=row).status_code == 409
    row["version"]=1
    assert client.get(route).json()==row
    assert client.put(route,json=row).json()["version"]==2
    assert b"Test Person" not in Path(temp,"test.db").read_bytes()
    client.post("/api/logout")
    assert client.get(route).status_code==401
    enter("+918888888888")
    api.db.dispose()
    print("Vault checks passed")
