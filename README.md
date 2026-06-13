# Iqra University — Degree Attestation System (Frontend)

A React + Tailwind CSS frontend for a university degree attestation workflow:
login, application form, document uploads, payment, degree issuance with a
QR code + blockchain transaction hash, and a public verification page.

## Tech stack

- React 18 + Vite
- React Router v6
- Axios (pre-configured client in `src/api/axios.js`)
- Tailwind CSS (custom "academic seal" theme — navy / gold / parchment)

## Getting started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## Demo / mock behaviour

There is no backend yet, so the app simulates the workflow using
`localStorage` so you can click through the entire flow:

- **Login** (`/login`): only accepts emails ending in `@iqra.edu.pk`.
  Any password with 4+ characters works (this is where you'd wire up
  `POST /auth/login` via `src/context/AuthContext.jsx`).
- **Dashboard** (`/dashboard`): shows status + everything submitted so far.
- **Attestation form** (`/application`): name, father's name, CNIC, email,
  degree program, and the four required document uploads.
- **Payment** (`/payment`): Crypto / OneLink tabs + screenshot upload.
- After payment, the dashboard shows a **"Simulate approval"** button
  (stand-in for the registrar approving the request) which generates a
  Degree ID, a fake blockchain tx hash, and QR data.
- **Degree view** (`/degree`): shows the generated degree, tx hash, and a
  QR code (rendered via the public `api.qrserver.com` QR image service).
- **Verification** (`/verify`): public page (no login required) — paste a
  Degree ID or QR data to verify against the locally stored record.

## Wiring up a real backend

1. Set `VITE_API_BASE_URL` in a `.env` file to your API's base URL.
2. Replace the mock logic in:
   - `src/context/AuthContext.jsx` — `login()`
   - `src/context/ApplicationContext.jsx` — `submitApplication()`,
     `submitPayment()`, `simulateApproval()` (→ replace with polling/
     websocket for registrar approval), and document upload should send
     `FormData` via `api.post('/applications/:id/documents', formData)`.
   - `src/pages/Verification.jsx` — `lookupDegree()` → `GET /degrees/verify?id=`.
3. The Axios instance in `src/api/axios.js` already attaches the stored auth
   token as a Bearer header and redirects to `/login` on 401 responses.

## Project structure

```
src/
├── api/axios.js              # Configured Axios instance
├── components/
│   ├── Button.jsx
│   ├── FormFields.jsx        # TextField, SelectField
│   ├── FileUpload.jsx        # Drag & drop uploader
│   ├── StatusBadge.jsx
│   ├── Layout.jsx             # Card, PageHeader, Stepper
│   ├── Navbar.jsx
│   ├── ProtectedRoute.jsx
│   └── Seal.jsx               # University seal emblem (SVG)
├── context/
│   ├── AuthContext.jsx
│   └── ApplicationContext.jsx
├── pages/
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── AttestationForm.jsx
│   ├── Payment.jsx
│   ├── DegreeView.jsx
│   ├── Verification.jsx
│   └── NotFound.jsx
├── App.jsx
├── main.jsx
└── index.css
```
