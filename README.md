# JIVAKA
Local owner vault milestone for families preparing for emergencies. Use fictional records only. Anyone reading the API console can access local accounts. Keep both services on loopback.

In Windows PowerShell from this directory with Python 3.14 and Node 25 (tested versions), install once:

    python -m venv .venv
    .venv/Scripts/python -m pip install -r requirements.txt
    npm.cmd ci

Start the API with .\start-api.ps1 and run npm.cmd run dev in a second terminal. Open http://127.0.0.1:3000 and enter a fictional Indian number with +91. Read the code in the API terminal. Save before signing out. The preview includes edits still in memory.

The launcher creates .env.localkey once and sets VAULT_KEY and LOCAL_OTP=1. Losing this file makes local.db unreadable. Keep both private. Set DATABASE_URL in the shell to override SQLite. The example lists variable names only. Do not connect to production.

Run .venv/Scripts/python check.py and npm.cmd run build for checks.
See PROJECT_ARCHITECTURE.md, API_DOCUMENTATION.md and DEVELOPMENT_PLAN.md.
