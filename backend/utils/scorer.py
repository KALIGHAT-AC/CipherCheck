"""
Module 3: Password Scorer
Produces a score label and max 4 sharp, actionable recommendations.
"""
from __future__ import annotations
import re

class PasswordScorer:
    def __init__(self, password, entropy_bits, is_breached,
                 has_lowercase, has_uppercase, has_digits, has_symbols):
        self.pw          = password
        self.entropy     = entropy_bits
        self.is_breached = is_breached
        self.has_lower   = has_lowercase
        self.has_upper   = has_uppercase
        self.has_digits  = has_digits
        self.has_symbols = has_symbols
        self.L           = len(password)

    def _score_label(self) -> str:
        if self.is_breached:          return "Breached"
        if self.entropy < 28:         return "Weak"
        if self.entropy < 50:         return "Moderate"
        if self.entropy < 80:         return "Strong"
        return "Very Strong"

    def _recs(self) -> list[str]:
        r = []
        if self.is_breached:
            r.append("🚨 Found in breach databases — change this password everywhere immediately.")
        if self.L < 8:
            r.append(f"Too short at {self.L} chars. Minimum 12 chars — length is the #1 entropy multiplier.")
        elif self.L < 12:
            r.append(f"At {self.L} chars you're below the safe threshold. Aim for 16+ for Strong rating.")
        elif self.L < 16 and self.entropy < 80:
            r.append("Stretch to 16+ characters to reach Very Strong entropy.")
        missing = []
        if not self.has_upper:   missing.append("uppercase (A–Z)")
        if not self.has_digits:  missing.append("digits (0–9)")
        if not self.has_symbols: missing.append("symbols (!@#$…)")
        if missing:
            r.append(f"Missing {', '.join(missing)} — each new charset multiplies the attacker's search space.")
        if re.search(r"(.)\1{2,}", self.pw):
            r.append("Repeated characters (aaa, 111) drastically reduce effective entropy — use random chars instead.")
        if any(w in self.pw.lower() for w in ["qwerty","asdf","zxcv","1234","abcd"]):
            r.append("Keyboard-walk patterns (qwerty, 1234) are in every attacker's first-pass dictionary.")
        if self.entropy >= 80 and not self.is_breached and len(r) == 0:
            r.append("✅ Excellent entropy. Store this in a reputable password manager to keep it safe.")
        if self.entropy < 50:
            r.append("Consider a passphrase: 4 random words + symbols (e.g. cloud!river$peak#lake) = high entropy + memorable.")
        return r[:4]

    def evaluate(self) -> tuple[str, list[str]]:
        return self._score_label(), self._recs()
