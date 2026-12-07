# Portfolio contact API

This backend uses Node.js built-in `http`, the official MongoDB Node.js driver, and no web framework. The `messages` collection is created by MongoDB on the first successful insert.

## Local setup

Requirements: Node.js 22.9 or newer and a MongoDB Atlas cluster.

1. In Atlas, create a database user and allow the backend host's IP address in Network Access.
2. Copy the Atlas driver connection string. Replace its username/password locally; never place it in frontend code or commit it.
3. From this folder, install the MongoDB driver and create your local environment file:

   ```powershell
   npm install
   Copy-Item .env.example .env
   ```

4. Edit `.env`:
   - `MONGODB_URI`: your Atlas connection string.
   - `DATABASE_NAME`: database name, for example `hp_portfolio`.
   - `PORT`: local port, default `3000`.
   - `ALLOWED_ORIGINS`: comma-separated exact origins (scheme, hostname, optional port; no paths). For VS Code Live Server, keep the localhost entries and replace the example deployed domain with your real portfolio origin.
5. Start the server:

   ```powershell
   npm run dev
   ```

   Production hosts should inject environment variables and run `npm start`; do not deploy `.env`.

## Frontend configuration

`gryffinder.html` has a `meta[name="contact-api-url"]` value. It defaults to `http://localhost:3000`; set it to the deployed backend origin, for example `https://your-api-host.example`, when publishing the static portfolio. The frontend sends requests only to `/api/contact` on that origin. Add the exact frontend origin to the backend's `ALLOWED_ORIGINS`.

## API

- `GET /api/health` returns server and database status. It responds `503` while MongoDB is disconnected.
- `POST /api/contact` accepts JSON fields `name`, `email`, `message`, optional `subject`, and the existing optional `github`/`linkedin` profile URLs. A valid message is inserted into `messages` with a `submittedAt` timestamp and receives `201`.

The endpoint limits request bodies to 8 KiB, validates and normalizes fields, rate-limits submissions per remote address, checks a honeypot, restricts browser origins, and returns JSON errors. Database secrets are only read by the backend.

Test the health route:

```powershell
Invoke-RestMethod http://localhost:3000/api/health
```

Test a contact submission:

```powershell
$body = @{
  name = 'Test Visitor'
  email = 'visitor@example.com'
  message = 'Testing the contact API'
} | ConvertTo-Json

Invoke-RestMethod -Method Post `
  -Uri http://localhost:3000/api/contact `
  -ContentType 'application/json' `
  -Body $body
```

## Optional email notification

Messages are inserted into MongoDB before an email notification is attempted. Email is disabled unless all four email variables are configured: `EMAIL_API_URL`, `EMAIL_API_KEY`, `EMAIL_FROM`, and `NOTIFICATION_EMAIL`. The implementation uses Node's built-in `fetch` and expects a Resend-compatible JSON email API (`from`, `to`, `subject`, `text`, and `reply_to`). Set credentials only on the backend host. A notification failure is logged and reported separately; it does not undo the database insert or change the successful contact response.

## Deployment

Deploy this `backend` directory to a Node.js host with Node.js 22.9+, set the start command to `npm start`, and add `MONGODB_URI`, `DATABASE_NAME`, `ALLOWED_ORIGINS`, and `PORT` through the host's environment-variable settings. Configure the MongoDB Atlas IP access list to allow the host. Configure the frontend meta value with the backend's HTTPS origin and add the frontend's HTTPS origin to `ALLOWED_ORIGINS`. After deployment, call `/api/health`; it must report `database: "connected"` before contact submissions can be stored.
