"""
Wordlist Downloader
--------------------
Downloads the top 100,000 most common passwords (a subset of the rockyou.txt
breach data) and saves it to ./data/common_passwords.txt

Run this once before starting the backend server:
    python utils/download_wordlist.py
    python utils/download_wordlist.py --force

Source: https://raw.githubusercontent.com/danielmiessler/SecLists/master/Passwords/Common-Credentials/10-million-password-list-top-100000.txt
"""

import os
import sys
import argparse
import urllib.request

WORDLIST_URLS = [
    # Mirror (stable raw URL)
    "https://raw.githubusercontent.com/wikimedia/password-blacklist/master/scripts/data/10_million_password_list_top_100000.txt",
    # SecLists pinned commit (branch paths have changed over time)
    "https://raw.githubusercontent.com/danielmiessler/SecLists/aad07ff/Passwords/10_million_password_list_top_100000.txt",
]
OUTPUT_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "common_passwords.txt")


def download(force: bool = False):
    output = os.path.abspath(OUTPUT_PATH)
    os.makedirs(os.path.dirname(output), exist_ok=True)

    if os.path.exists(output) and not force:
        print(f"[✓] Wordlist already exists at: {output}")
        print("    Re-run with --force to overwrite it.")
        return

    if os.path.exists(output) and force:
        print(f"[!] Overwriting existing wordlist at: {output}")

    print("[→] Downloading wordlist from:")
    for u in WORDLIST_URLS:
        print(f"    - {u}")
    print()

    def progress(block_num, block_size, total_size):
        downloaded = block_num * block_size
        if total_size > 0:
            pct = min(downloaded / total_size * 100, 100)
            bar = "█" * int(pct // 2) + "░" * (50 - int(pct // 2))
            sys.stdout.write(f"\r    [{bar}] {pct:.1f}%")
            sys.stdout.flush()

    try:
        last_err = None
        for url in WORDLIST_URLS:
            try:
                urllib.request.urlretrieve(url, output, reporthook=progress)
                last_err = None
                break
            except Exception as e:
                last_err = e
                continue
        if last_err is not None:
            raise last_err
        print(f"\n\n[✓] Saved to: {output}")

        with open(output, "r", encoding="utf-8", errors="ignore") as f:
            count = sum(1 for line in f if line.strip())
        print(f"[✓] Loaded {count:,} passwords.")
        if count < 50_000:
            print("[!] Warning: wordlist looks unusually small.")
            print("    If this persists, check your network, proxy, or whether a partial file was written.")

    except Exception as e:
        print(f"\n[✗] Download failed: {e}")
        print("    You can manually place a newline-delimited password list at:")
        print(f"    {output}")
        sys.exit(1)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Download the top-100k common password wordlist.")
    parser.add_argument("--force", action="store_true", help="Overwrite existing common_passwords.txt if it exists.")
    args = parser.parse_args()
    download(force=args.force)
