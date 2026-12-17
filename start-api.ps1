Set-Location $PSScriptRoot
$ErrorActionPreference = 'Stop'
if (!(Test-Path .env.localkey)) {
    $key = & .venv/Scripts/python -c "import secrets; print(secrets.token_hex(32))"
    New-Item -ItemType File -Path .env.localkey -Value $key | Out-Null
}
$env:VAULT_KEY = Get-Content .env.localkey
$env:LOCAL_OTP = '1'
.venv/Scripts/python -m uvicorn api:app --host 127.0.0.1 --port 8000
