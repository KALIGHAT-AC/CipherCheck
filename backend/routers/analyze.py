"""
Router: /api/analyze-password
Orchestrates the dictionary attack, brute-force math, and scoring modules.
"""

from fastapi import APIRouter, Request, HTTPException
from pydantic import BaseModel, field_validator

from utils.dictionary import DictionaryAttackEngine
from utils.entropy import BruteForceEngine
from utils.scorer import PasswordScorer

router = APIRouter(tags=["analysis"])


# ── Request / Response schemas ────────────────────────────────────────────────
class PasswordRequest(BaseModel):
    password: str

    @field_validator("password")
    @classmethod
    def must_not_be_empty(cls, v: str) -> str:
        if not v or not v.strip():
            raise ValueError("Password must not be empty.")
        if len(v) > 512:
            raise ValueError("Password must be 512 characters or fewer.")
        return v


class DictionaryResult(BaseModel):
    breached: bool


class BruteForceResult(BaseModel):
    combinations: float          # Can be astronomically large — use float
    time_to_crack_seconds: float
    human_readable_time: str


class AnalysisResponse(BaseModel):
    length: int
    pool_size: int
    entropy_bits: float
    has_lowercase: bool
    has_uppercase: bool
    has_digits: bool
    has_symbols: bool
    dictionary_attack: DictionaryResult
    brute_force_attack: BruteForceResult
    overall_score: str
    recommendations: list[str]


# ── Endpoint ──────────────────────────────────────────────────────────────────
@router.post("/analyze-password", response_model=AnalysisResponse)
async def analyze_password(payload: PasswordRequest, request: Request):
    """
    Full password security analysis:
    1. Dictionary attack — checks against top 100k common passwords
    2. Brute-force math — calculates entropy and GPU crack time
    3. Scoring & recommendations
    """
    password = payload.password

    # Pull the dictionary engine loaded at startup
    dictionary_engine: DictionaryAttackEngine = request.app.state.dictionary_engine

    # ── Module 1: Dictionary Attack ──────────────────────────────────────────
    is_breached = dictionary_engine.check(password)

    # ── Module 2: Brute-Force Math ───────────────────────────────────────────
    bf_engine = BruteForceEngine(password)
    bf_result = bf_engine.calculate()

    # ── Module 3: Scoring ────────────────────────────────────────────────────
    scorer = PasswordScorer(
        password=password,
        entropy_bits=bf_result["entropy_bits"],
        is_breached=is_breached,
        has_lowercase=bf_result["has_lowercase"],
        has_uppercase=bf_result["has_uppercase"],
        has_digits=bf_result["has_digits"],
        has_symbols=bf_result["has_symbols"],
    )
    score, recommendations = scorer.evaluate()

    return AnalysisResponse(
        length=len(password),
        pool_size=bf_result["pool_size"],
        entropy_bits=bf_result["entropy_bits"],
        has_lowercase=bf_result["has_lowercase"],
        has_uppercase=bf_result["has_uppercase"],
        has_digits=bf_result["has_digits"],
        has_symbols=bf_result["has_symbols"],
        dictionary_attack=DictionaryResult(breached=is_breached),
        brute_force_attack=BruteForceResult(
            combinations=bf_result["combinations"],
            time_to_crack_seconds=bf_result["time_to_crack_seconds"],
            human_readable_time=bf_result["human_readable_time"],
        ),
        overall_score=score,
        recommendations=recommendations,
    )
