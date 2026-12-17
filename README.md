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

## Website review
Home, About, Contact and Privacy are public. Log in opens the account overview after authentication. Choose Vault to edit. Contact links to public GitHub issues. Never share private data there.

With Chrome installed and the development server running on port 3000, run node browser-check.cjs. It simulates extension attributes and uses intercepted responses for login UI transitions. Run .venv/Scripts/python check.py separately for real API tests.

### Interactive preview
Use the three sample controls on Home to compare a passport with private vault contents and a checklist. Large text saves a display preference in this browser. The FAQ explains the local preview limits.

The signed-in Overview counts nonblank fields equally, including optional fields and unsaved edits. This is a record completion indicator only. Click an Add button to focus the corresponding field. The Passport print action requires a name. Browser print or PDF copies can include unsaved edits and are outside vault encryption. No insurance or account fields are rendered on the Passport.

The Next.js server disables framing, MIME sniffing, referrer disclosure and camera, microphone and location access. Review the permissions policy before adding location features.
