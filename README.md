# 📗 CipherCheck — Password Strength Analyzer

> A full-stack educational password-analysis application that combines a browser-side strength indicator with a FastAPI-powered analysis report.

CipherCheck is designed to demonstrate password-analysis concepts through a React interface and a Python API. It checks a candidate against a local common-password wordlist, estimates theoretical search-space size using character-pool entropy arithmetic, and provides a strength category with recommendations.

> **Important security note:** The current Analyze action sends the entered candidate password to the backend in an HTTP JSON request. Do not submit real, reused, or account passwords to a publicly hosted instance. Use synthetic test passwords only.

---

## 🧭 Overview

CipherCheck consists of two parts:

- **Frontend:** A React application built with Vite. It provides the landing page, analyzer interface, live client-side strength indicator, password generator, theme toggle, and analysis-result presentation.
- **Backend:** A Python API built with FastAPI. It validates analysis requests, checks a local common-password list, calculates an entropy/search-space estimate, and returns a category and recommendations.

The browser-side strength indicator is a separate heuristic from the backend report. The terminal-style panel is an animated presentation of the analysis flow; it is not a live shell or a record of real cracking activity.

CipherCheck is an educational analyzer, **not** a password-cracking engine or an online breach-verification service.

## 🏗️ Architecture

```text
                         User
                          │
                          ▼
                 ┌──────────────────┐
                 │  React Frontend  │
                 │   (Vite Client)  │
                 └────────┬─────────┘
                          │
              ┌───────────┴────────────┐
              │                        │
              ▼                        ▼
      Browser-side heuristic     Analyze action
                                       │
                                       │ HTTP POST
                                       ▼
                              ┌──────────────────┐
                              │   FastAPI API    │
                              │                  │
                              └────────┬─────────┘
                                       │
                   ┌───────────────────┼──────────────────┐
                   │                   │                  │
                   ▼                   ▼                  ▼
            Common-password      Entropy and         Score and
             wordlist check      search-space        recommendations
                                  calculation
                   │                   │                  │
                   └───────────────────┴──────────────────┘
                                       │
                                       ▼
                                JSON response
                                       │
                                       ▼
                              React results UI
```

During local development, Vite proxies requests from `/api` to the FastAPI server at `http://localhost:8000`.

## ✨ Key Features

- 🔐 Password analysis through a dedicated FastAPI endpoint
- ⚡ Live browser-side character-class strength indicator
- 📚 Case-insensitive exact-match check against a local common-password wordlist
- 🧮 Character-pool entropy and theoretical search-space calculations
- 📊 Backend strength categories and actionable recommendations
- 🎲 Password candidate generator using the browser Web Crypto API
- 👁️ Password visibility toggle and clear control
- 📋 Clipboard-copy action
- 🌗 Dark/light theme with browser `localStorage` persistence
- 🟩 Matrix-style animated background
- 💻 Terminal-inspired animated analysis panel
- 📖 FastAPI interactive API documentation
- 📱 Mobile app download (Coming Soon)

## 🧰 Tech Stack

| Layer | Technologies |
|---|---|
| Frontend framework | React 18, JavaScript |
| Frontend build tool | Vite |
| Client-side routing | React Router v6 |
| HTTP client | Axios |
| UI animation | Framer Motion |
| Icons | Lucide React |
| Styling | CSS, inline styles, Tailwind CSS directives/dependencies |
| Frontend linting | ESLint |
| Backend language | Python |
| Backend framework | FastAPI |
| ASGI server | Uvicorn |
| Request validation | Pydantic |
| Environment configuration | python-dotenv |
| Cross-origin requests | FastAPI/Starlette CORS middleware |
| Additional declared dependency | HTTPX |

See [`Tech_Stack.md`](./Tech_Stack.md) for the further detailed analysis of the project's working and Tech Stack

## 📁 Project Structure

```text
PasswordChecker_v2/
├── README.md
├── Tech_Stack.md
├── .gitignore
│
├── backend/
│   ├── .env.example
│   ├── requirements.txt
│   ├── main.py
│   ├── data/
│   │   └── common_passwords.txt
│   ├── routers/
│   │   ├── __init__.py
│   │   └── analyze.py
│   └── utils/
│       ├── __init__.py
│       ├── dictionary.py
│       ├── entropy.py
│       ├── scorer.py
│       └── download_wordlist.py
│
└── frontend/
    ├── .gitignore
    ├── README.md
    ├── index.html
    ├── eslint.config.js
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    ├── public/
    │   ├── favicon.svg
    │   └── icons.svg
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── components/
        │   ├── MatrixRain.jsx
        │   ├── Navbar.jsx
        │   ├── StrengthMeter.jsx
        │   └── TerminalPanel.jsx
        ├── hooks/
        │   ├── usePasswordAnalysis.js
        │   └── useTheme.js
        ├── pages/
        │   ├── AnalyzerPage.jsx
        │   └── LandingPage.jsx
        ├── styles/
        │   └── globals.css
        └── utils/
            └── formatters.js
```

Generated folders such as `node_modules/`, Python virtual environments, `__pycache__/`, and build output are local/generated files and should not be committed.

## ⚙️ How It Works

1. The user opens the React application and navigates to the analyzer.
2. While the user types, the frontend updates a simple local character-class strength indicator.
3. When the user explicitly selects Analyze, the frontend sends the candidate password to `POST /api/analyze-password` as JSON.
4. FastAPI validates the request and coordinates the analysis.
5. The dictionary utility checks whether the candidate exactly matches an entry in the loaded wordlist, without regard to letter case.
6. The entropy utility estimates the character pool, theoretical combinations, and time for a fixed assumed guessing rate.
7. The scorer assigns a category and generates recommendations.
8. The API returns a JSON report, which the frontend displays.

The browser-side indicator and backend category use different logic, so their labels or values may not always match.

## 🧮 Analysis Method

### Character-pool estimate

The backend builds a character pool from the character classes detected in the candidate:

| Character class | Approximate pool contribution |
|---|---:|
| Lowercase ASCII letters | 26 |
| Uppercase ASCII letters | 26 |
| Digits | 10 |
| Symbols | 32 |

The pool size is based on the classes present, with a minimum pool value applied by the implementation.

### Entropy estimate

The backend uses the following character-pool formula:

```text
E = L × log₂(R)
```

Where:

- `E` is the estimated entropy in bits.
- `L` is the password length.
- `R` is the estimated character-pool size.

The theoretical number of possible combinations is calculated as:

```text
combinations = R^L
```

The implementation then divides this search-space size by a fixed assumed rate of **100,000,000,000 guesses per second** to produce a theoretical duration.

> **Interpretation caveat:** This is a simplified full-search-space calculation, not a measured cracking benchmark. The assumed rate is a fixed constant, not a live GPU benchmark. The formula assumes independently and uniformly selected characters; real human-created passwords often do not follow that assumption. The displayed duration should therefore not be treated as a reliable prediction of how long an attacker would need.

### Dictionary check

The backend loads a newline-delimited local wordlist into memory and checks for a case-insensitive exact match.

This is not an online breach check. It does not perform substring matching, mutation/rule-based guessing, hash comparison, or verification against external breach databases.

### Strength category

The backend uses the estimated entropy thresholds and dictionary result to produce a category:

- **Breached** — an exact case-insensitive match was found in the loaded local list.
- **Weak** — entropy estimate below 28 bits.
- **Moderate** — entropy estimate from 28 bits to below 50 bits.
- **Strong** — entropy estimate from 50 bits to below 80 bits.
- **Very Strong** — entropy estimate of 80 bits or more.

The category is a result of this project's current simplified scoring rules, not a certification that a password is safe.

## 🚀 Getting Started

### Prerequisites

Install the following:

- Python 3
- Node.js and npm
- Git (if cloning the repository)

A MongoDB database or other external database is not required by the current implementation.

### 1. Clone the repository

```bash
git clone https://github.com/KALIGHAT-AC/CipherCheck
cd PasswordChecker_v2
```

### 2. Configure the backend

Create and activate a virtual environment.

**Windows PowerShell:**

```powershell
cd backend
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
python main.py
```

**macOS/Linux:**

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
python main.py
```

Install the backend dependencies:

```bash
python -m pip install -r requirements.txt
```

#### Environment variables

The backend includes an example configuration file at `backend/.env.example`. Create a local `.env` file based on it if you need to customize the settings.

Example:

```dotenv
HOST=0.0.0.0
PORT=8000
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
WORDLIST_PATH=./data/common_passwords.txt
```

- `HOST` — host address used by the app's direct-run configuration.
- `PORT` — port used by the app's direct-run configuration.
- `ALLOWED_ORIGINS` — comma-separated list of allowed frontend origins.
- `WORDLIST_PATH` — path to the newline-delimited common-password list.

Keep the wordlist path correct for the backend process's working directory. The configured default is relative; launching the backend from an unexpected directory can prevent the intended list from loading and may cause the application to use its small emergency fallback list.

#### Wordlist

The project expects the wordlist at:

```text
backend/data/common_passwords.txt
```

If the file is missing and you intend to obtain it using the included downloader, run this from the `backend` directory:

```bash
python utils/download_wordlist.py
```

The downloader requires network access. Check the source, licensing, and contents of any wordlist before redistributing it.

### 3. Start the backend

From the `backend` directory, with the virtual environment activated:

```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

The backend should be available at:

- API base: `http://localhost:8000`
- Health check: `http://localhost:8000/health`
- Interactive API documentation: `http://localhost:8000/docs`

### 4. Start the frontend

Open a **second terminal** and run:

```bash
cd frontend
npm install
npm run dev
```

Vite normally serves the frontend at:

```text
http://localhost:5173
```

The development Vite configuration proxies `/api` requests to the backend at `http://localhost:8000`. Start both services for the analyzer to work locally.

## 📡 API Reference

### `GET /health`

Returns a basic backend health/status response.

### `POST /api/analyze-password`

Analyzes a candidate password.

**Request body:**

```json
{
  "password": "Example-Only-Password-123!"
}
```

**Response shape (illustrative):**

```json
{
  "length": 25,
  "pool_size": 94,
  "entropy_bits": 163.47,
  "has_lowercase": true,
  "has_uppercase": true,
  "has_digits": true,
  "has_symbols": true,
  "dictionary_attack": {
    "breached": false
  },
  "brute_force_attack": {
    "combinations": 1.0e+49,
    "time_to_crack_seconds": 1.0e+37,
    "human_readable_time": "Illustrative duration"
  },
  "overall_score": "Very Strong",
  "recommendations": []
}
```

The values above are illustrative and are not a live API result. The actual response does **not** return the submitted password. The request does contain the candidate password, however, so it is transmitted to the backend when Analyze is used.

For the exact request and response schema exposed by the running application, use the interactive documentation at `/docs`.

## 🖼️ Screenshots / Demo

Add screenshots to a `screenshots/` directory and update the image paths below when available.

### Landing Page

![CipherCheck Landing Page](screenshots/landing-page.png)

### Password Analyzer

![CipherCheck Analyzer](screenshots/analyzer.png)

### Analysis Results

![CipherCheck Analysis Results](screenshots/analysis-results.png)


## 🔐 Security & Privacy Considerations

- **Do not use real passwords.** The Analyze action sends the entered candidate to the backend in a JSON request.
- Do not reuse a real account password as a test input, especially on a public deployment.
- The current project does not implement user authentication, API rate limiting, or a password-retention system.
- The backend does not intentionally return the submitted password in its analysis response.
- The frontend keeps the candidate in application memory while the page is in use; the theme preference is stored in browser `localStorage`.
- The clipboard control can copy the candidate password to the system clipboard.
- CORS configuration is not an authentication or access-control substitute.
- A public deployment should use HTTPS, carefully configured origins, request-size limits, rate limiting, secure logging practices, and appropriate hosting protections.
- Never commit `.env` files, credentials, or other secrets.

The current implementation has not been independently security-tested or penetration-tested.

## ⚠️ Current Limitations

- Dictionary checking is limited to exact, case-insensitive matches in the locally loaded list.
- Entropy and duration are simplified theoretical estimates, not a trained password-strength estimator or measured cracking result.
- The fixed guessing rate is not a real-time GPU benchmark.
- The terminal-style output is simulated UI narration, not actual attack execution or system logs.
- Browser-side and backend strength indicators use different heuristics.
- The wordlist path is relative by default and depends on the backend working directory.
- Extremely large inputs may cause numeric overflow values that cannot be serialized as strict JSON.
- The API currently has no authentication or rate limiting.
- Production frontend-to-backend routing must be configured; the Vite `/api` proxy is for development.
- Automated tests and production deployment configuration are not currently included in the project.

## 🌐 Deployment Notes

CipherCheck has a separate frontend and backend:

1. Deploy the **frontend** as a static Vite site.
2. Deploy the **backend** as a Python ASGI web service.
3. Configure the frontend's production `/api` requests to reach the deployed backend, using a same-origin reverse proxy/rewrite or an explicit production API base URL.
4. Set the backend's `ALLOWED_ORIGINS` to the exact deployed frontend origin(s).
5. Configure a reliable absolute `WORDLIST_PATH` and ensure the wordlist is present in the backend deployment.
6. Enable HTTPS and configure appropriate request limits, rate limiting, and safe logging before making the service public.
7. Configure the frontend host to serve the SPA entry point for client-side routes such as `/analyze`.

The local Vite proxy does not automatically configure production API routing. Deployment behavior must be tested on the selected hosting platform.

## 🛣️ Future Improvements

Potential areas for improvement include:

- Perform password analysis entirely in the browser so candidate passwords do not need to be sent to a server.
- Replace or clearly scope the current entropy approximation with a more defensible password-strength estimator.
- Make wordlist loading deterministic and report missing or reduced wordlist coverage clearly.
- Handle very large numeric results safely in JSON responses.
- Add API request limits, rate limiting, and production security headers.
- Add automated backend and frontend tests.
- Improve keyboard accessibility and screen-reader announcements.
- Verify responsive layouts across mobile and desktop browsers.
- Improve password-generator length validation and unbiased random selection.
- Add explicit production API configuration and deployment documentation.

## 📄 License

This project is licensed under the **MIT License**. See [LICENSE](./LICENSE) for details.

---

### 🔐 Analyze thoughtfully. Build stronger password habits. 

Made with ❤️ as an educational cybersecurity project by Soumyajit Ghosh.
