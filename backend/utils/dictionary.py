"""
Module 1: Dictionary Attack Simulator
Loads common_passwords.txt at startup into a set for O(1) lookup.
Falls back to a hardcoded emergency list if the file is missing.
"""
import os, logging

logger = logging.getLogger(__name__)

# Emergency fallback — top 50 passwords always caught even without file
EMERGENCY_LIST = {
    "123456","password","123456789","12345678","12345","1234567","1234567890",
    "qwerty","abc123","000000","1234","iloveyou","password1","qqww1122","123123",
    "654321","qwertyuiop","qwerty123","zxcvbnm","password123","asdfghjkl","dragon",
    "master","monkey","shadow","sunshine","princess","welcome","superman","batman",
    "football","baseball","soccer","hockey","michael","charlie","donald","jessica",
    "letmein","admin","login","111111","11111111","666666","112233","121212",
    "1qaz2wsx","qazwsx","mustang","passw0rd","trustno1","starwars","hello",
}

class DictionaryAttackEngine:
    def __init__(self, wordlist_path: str):
        self.passwords: set[str] = set(EMERGENCY_LIST)  # always populated
        self._load(wordlist_path)

    def _load(self, path: str) -> None:
        if not os.path.exists(path):
            logger.warning(f"Wordlist not found at '{path}'. Using emergency list of {len(self.passwords)} passwords.")
            return
        count = 0
        with open(path, "r", encoding="utf-8", errors="ignore") as f:
            for line in f:
                word = line.strip()
                if word:
                    self.passwords.add(word.lower())
                    count += 1
        logger.info(f"Dictionary engine loaded {count:,} passwords from file + {len(EMERGENCY_LIST)} hardcoded.")

    def check(self, password: str) -> bool:
        """Case-insensitive exact match. Always catches top-50 even without file."""
        return password.lower() in self.passwords
