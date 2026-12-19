"""
Password Security Analyzer — FastAPI Backend
Entry point: uvicorn main:app --reload --port 8000
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import os
from dotenv import load_dotenv

from routers.analyze import router as analyze_router
from utils.dictionary import DictionaryAttackEngine

load_dotenv()

# ── Startup / shutdown lifecycle ──────────────────────────────────────────────
@asynccontextmanager
async def lifespan(app: FastAPI):
    """Load the password wordlist into memory once at startup."""
    print(f"[startup] CORS allowed origins: {allowed_origins}")
    wordlist_path = os.getenv("WORDLIST_PATH", "./data/common_passwords.txt")
    app.state.dictionary_engine = DictionaryAttackEngine(wordlist_path)
    print(f"[startup] Loaded {len(app.state.dictionary_engine.passwords):,} passwords into dictionary engine.")
    yield
    print("[shutdown] Cleaning up resources.")


# ── App factory ───────────────────────────────────────────────────────────────
app = FastAPI(
    title="Password Security Analyzer API",
    description="Simulates dictionary and brute-force attacks on passwords using cryptographic entropy math.",
    version="1.0.0",
    lifespan=lifespan,
)

# ── CORS ──────────────────────────────────────────────────────────────────────
raw_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173,http://localhost:3000")
allowed_origins = [o.strip() for o in raw_origins.split(",")]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Routers ───────────────────────────────────────────────────────────────────
app.include_router(analyze_router, prefix="/api")


# ── Health check ──────────────────────────────────────────────────────────────
@app.get("/health", tags=["health"])
async def health_check():
    return {"status": "ok", "service": "password-analyzer-api"}


# ── Dev runner ────────────────────────────────────────────────────────────────
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host=os.getenv("HOST", "0.0.0.0"),
        port=int(os.getenv("PORT", 8000)),
        reload=True,
    )
