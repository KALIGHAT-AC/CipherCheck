# 📗CipherCheck - 🔐 Password Security Analyzer

A full-stack cybersecurity tool that simulates real-world brute-force and dictionary attacks on passwords using cryptographic entropy math and GPU-speed benchmarks.

---

## 🏗️ Project Structure

```
PasswordChecker_v2/
├── README.md
├── .gitignore
├── backend/                             # Python FastAPI
│   ├── .env.example                     # Example env vars (CORS + wordlist path)
│   ├── main.py                          # FastAPI app entrypoint + lifespan startup loader
│   ├── requirements.txt                 # Backend deps (FastAPI, Uvicorn, Pydantic, dotenv, httpx)
│   ├── data/
│   │   └── common_passwords.txt          # Wordlist used for dictionary attack checks
│   ├── routers/
│   │   ├── __init__.py
│   │   └── analyze.py                   # POST /api/analyze-password endpoint
│   └── utils/
│       ├── __init__.py
│       ├── dictionary.py                # Dictionary attack engine (loads wordlist into a set)
│       ├── entropy.py                   # Brute-force entropy + crack-time math engine
│       ├── scorer.py                    # Score label + recommendations generator
│       └── download_wordlist.py          # Downloads/refreshes common_passwords.txt
└── frontend/                            # React + Vite + Tailwind CSS
    ├── .gitignore
    ├── README.md
    ├── index.html                       # Vite HTML entry
    ├── eslint.config.js                 # ESLint (React hooks + React refresh)
    ├── package.json                     # Frontend deps + scripts
    ├── package-lock.json
    ├── vite.config.js                   # Vite dev server + /api proxy → backend
    ├── node_modules/                    # Generated (local install) — not tracked in git
    ├── public/
    │   ├── favicon.svg
    │   └── icons.svg
    └── src/
        ├── App.jsx                      # App shell + routes
        ├── main.jsx                     # ReactDOM bootstrap + BrowserRouter
        ├── components/
        │   ├── MatrixRain.jsx            # Canvas “matrix rain” background
        │   ├── Navbar.jsx                # Top nav + theme toggle
        │   ├── StrengthMeter.jsx         # Local (client-side) password strength meter
        │   └── TerminalPanel.jsx         # Simulated shell output panel (analysis narration)
        ├── hooks/
        │   ├── usePasswordAnalysis.js    # Calls FastAPI with Axios (idle/loading/success/error)
        │   └── useTheme.js               # Theme persistence + dark-mode toggle
        ├── pages/
        │   ├── AnalyzerPage.jsx          # Main analyzer UI + results/terminal layout
        │   └── LandingPage.jsx           # Marketing/intro page
        ├── styles/
        │   └── globals.css               # Tailwind directives + global styles (fonts/cursor/etc)
        └── utils/
            └── formatters.js             # Formatting + local entropy helpers + password generator
```

### 📁 File-by-file Purpose + Tech Skills Used

#### Root
- `README.md` — Project documentation (setup, structure, math, API). **Skills**: Markdown, Technical Writing
- `.gitignore` — Git ignore rules to keep generated files out of version control. **Skills**: Git

#### Backend (`backend/`)
- `backend/.env.example` — Example configuration for allowed CORS origins + optional wordlist path. **Skills**: Environment Variables, FastAPI (deployment config)
- `backend/requirements.txt` — Python dependency pinning for the API server. **Skills**: Python Packaging (pip), Dependency Management
- `backend/main.py` — FastAPI application factory, CORS middleware, router wiring, and startup loading of the dictionary engine. **Skills**: Python, FastAPI, Uvicorn (ASGI), CORS Middleware, python-dotenv
- `backend/data/common_passwords.txt` — Newline-delimited password wordlist used by the dictionary attack module. **Skills**: Security (password hygiene), Data/Wordlists
- `backend/routers/__init__.py` — Router package marker. **Skills**: Python Modules/Packages
- `backend/routers/analyze.py` — `POST /api/analyze-password` endpoint orchestration + request/response schemas. **Skills**: FastAPI, Pydantic (validation), Python
- `backend/utils/__init__.py` — Utils package marker. **Skills**: Python Modules/Packages
- `backend/utils/dictionary.py` — Loads wordlist into a `set` and performs case-insensitive breach checks. **Skills**: Python, Security (dictionary attacks)
- `backend/utils/entropy.py` — Entropy + brute-force combinations/time math (log₂, GPU speed assumptions) and human-readable formatting. **Skills**: Python, Cryptography/Entropy Math, Performance-minded computation
- `backend/utils/scorer.py` — Converts analysis signals into a score label + actionable recommendations. **Skills**: Python, Security UX (recommendation logic)
- `backend/utils/download_wordlist.py` — Downloads the top-100k password list and writes it to `backend/data/`. **Skills**: Python, HTTP/File I/O, Automation/Scripting

#### Frontend (`frontend/`)
- `frontend/package.json` — Frontend dependency manifest and Vite scripts. **Skills**: Node.js Tooling, npm
- `frontend/package-lock.json` — Locked dependency tree for reproducible installs. **Skills**: npm, Dependency Management
- `frontend/index.html` — Vite HTML entrypoint (mount point for React). **Skills**: HTML, Vite
- `frontend/vite.config.js` — Vite configuration, including dev proxy from `/api` to the FastAPI backend. **Skills**: Vite, Dev Proxy/Networking
- `frontend/eslint.config.js` — ESLint setup for React + hooks rules. **Skills**: ESLint, JavaScript Tooling
- `frontend/.gitignore` — Frontend-specific ignore rules (e.g., build artifacts). **Skills**: Git
- `frontend/README.md` — Frontend-local notes/docs (scaffold defaults). **Skills**: Markdown
- `frontend/node_modules/` — Local installed packages (generated). **Skills**: Node.js Tooling
- `frontend/public/favicon.svg` — App icon asset served as-is. **Skills**: SVG/Assets, Web Fundamentals
- `frontend/public/icons.svg` — SVG icon sprite/asset bundle. **Skills**: SVG/Assets, Web Fundamentals

#### Frontend Source (`frontend/src/`)
- `frontend/src/main.jsx` — React entry: mounts app + `BrowserRouter` and imports global styles. **Skills**: React, React Router, JavaScript
- `frontend/src/App.jsx` — Route definitions + theme state wiring for pages. **Skills**: React, React Router
- `frontend/src/pages/LandingPage.jsx` — Landing/marketing page layout and animations. **Skills**: React, Framer Motion, JavaScript
- `frontend/src/pages/AnalyzerPage.jsx` — Analyzer UI, calls the API hook, renders terminal panel + strength meter, uses icon set. **Skills**: React, Axios, Framer Motion, Lucide React, JavaScript
- `frontend/src/components/Navbar.jsx` — Navigation + theme toggle control. **Skills**: React, React Router, Lucide React
- `frontend/src/components/MatrixRain.jsx` — Canvas-based animated background. **Skills**: React, Canvas API, JavaScript
- `frontend/src/components/StrengthMeter.jsx` — Client-side strength meter UI driven by local entropy heuristics. **Skills**: React, JavaScript (regex/math)
- `frontend/src/components/TerminalPanel.jsx` — Simulated terminal UI that narrates the analysis lifecycle (including results formatting). **Skills**: React, JavaScript, UI State/Effects
- `frontend/src/hooks/useTheme.js` — Theme persistence in `localStorage` + dark-mode class toggling. **Skills**: React Hooks, Web APIs (localStorage/DOM)
- `frontend/src/hooks/usePasswordAnalysis.js` — API call lifecycle state machine using Axios. **Skills**: React Hooks, Axios, HTTP/REST
- `frontend/src/utils/formatters.js` — Shared formatting helpers + local entropy scoring + secure password generator (`crypto.getRandomValues`). **Skills**: JavaScript, Web Crypto API, Security (randomness/entropy)
- `frontend/src/styles/globals.css` — Tailwind directives + global CSS (fonts, cursor, animations). **Skills**: Tailwind CSS, CSS

---

## 🚀 Getting Started

### Backend (Python FastAPI)

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Download password list
python utils/download_wordlist.py

# Start server
uvicorn main:app --reload --port 8000
```

### Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: http://localhost:5173  
Backend API at:   http://localhost:8000  
API Docs at:      http://localhost:8000/docs

---

## 🛠️ Tech Stack

### Frontend
| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool & dev server |
| Tailwind CSS | Utility-first styling |
| React Router v6 | Client-side routing |
| Framer Motion | Animations & transitions |
| Axios | HTTP client for API calls |
| Lucide React | Icon library |
| ESLint | Linting / code quality |

### Backend
| Tool | Purpose |
|------|---------|
| FastAPI | High-performance Python API |
| Uvicorn | ASGI server |
| Python-dotenv | Environment variable management |
| CORS Middleware | Allow frontend requests |
| Pydantic | Request/response validation |
| Math / Log2 | Entropy calculations |
| HTTPX | HTTP client dependency (available for integrations/tests) |

---

## 📡 API Reference

### `POST /api/analyze-password`

**Request:**
```json
{ "password": "MyP@ssw0rd!" }
```

**Response:**
```json
{
  "password": "MyP@ssw0rd!",
  "length": 11,
  "pool_size": 94,
  "entropy_bits": 72.4,
  "has_lowercase": true,
  "has_uppercase": true,
  "has_digits": true,
  "has_symbols": true,
  "dictionary_attack": {
    "breached": false
  },
  "brute_force_attack": {
    "combinations": 5.19e21,
    "time_to_crack_seconds": 51900,
    "human_readable_time": "14.4 Hours"
  },
  "overall_score": "Strong",
  "recommendations": [
    "Increase length to 16+ characters for near-uncrackable security.",
    "Avoid common substitutions like @ for 'a' — attackers know these patterns.",
    "Consider using a passphrase like 'correct-horse-battery-staple'."
  ]
}
```

---

## 🔬 How the Math Works

### Entropy Formula
```
E = L × log₂(R)
```
- `L` = password length
- `R` = character pool size (26 lowercase, +26 upper, +10 digits, +32 symbols = 94 max)

### Brute Force Time
```
combinations = R^L
seconds_to_crack = combinations / GPU_SPEED
```
- GPU speed assumed: **100,000,000,000 guesses/sec** (RTX 4090 benchmark)

---

## ⚠️ Disclaimer

This tool is for **educational purposes only**. Never submit real passwords to any online tool. All password analysis should be done locally.
