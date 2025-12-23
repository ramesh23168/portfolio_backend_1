FastAPI backend for Contact form

Setup

1. Create a virtual environment and activate it:

```
python -m venv .venv
.venv\Scripts\activate
```

2. Install dependencies:

```
pip install -r requirements.txt
```


3. Create a `.env` file in the `backend` folder or set `DATABASE_URL` environment variable.

You can copy the example and edit it:

```
copy .env.example .env
```

Example `.env` (this project loads dotenv automatically):

```
DATABASE_URL=postgresql://postgres:Ramesh%40123@localhost:5432/portfolio_db
FRONTEND_URL=http://localhost:3000
```

Alternatively set `DATABASE_URL` manually (PowerShell):

```
set DATABASE_URL=postgresql://postgres:Ramesh%40123@localhost:5432/portfolio_db
```

4. Run the app:

```
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The endpoint `POST /contacts` accepts JSON with `name`, `email`, `subject`, and `message` fields.

SMTP email notifications
------------------------
To receive notification emails when someone submits the contact form, add SMTP config to your `.env`:

```
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your_smtp_user
SMTP_PASSWORD=your_smtp_password
EMAIL_FROM=no-reply@example.com
EMAIL_TO=you@example.com
```

The backend will send a short plain-text email to the addresses in `EMAIL_TO` whenever a new contact is saved. The sending occurs as a background task so it won't block the HTTP request.

If you want to receive SMS instead, some carriers support email-to-SMS gateways (e.g. `15551234567@vtext.com` for Verizon). Tell me the carrier and 16-digit number you mentioned and I can add instructions or automatically include that address in `EMAIL_TO`.

Gmail-specific notes
--------------------
If you use Gmail as your SMTP provider, set the host and port as:

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
```

Important: Google generally requires an "App Password" for SMTP access if your account uses 2-Step Verification. Steps:

1. Enable 2-Step Verification on your Google account.
2. Go to Security → App passwords and create a new app password for "Mail" on "Windows Computer" (or another device).
3. Use the generated 16-character app password as `SMTP_PASSWORD` in your `.env` (replace the current password).

After updating `.env`, restart the backend and test sending using `python test_send_email.py`.

If you prefer, I can update `backend/.env` to set `SMTP_HOST=smtp.gmail.com` for you and attempt a test send — but you'll need to confirm you will provide an app password (do NOT paste it into public chat). For security, keep `.env` private and add it to `.gitignore`.
