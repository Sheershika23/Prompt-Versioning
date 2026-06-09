import json
import os

FILE = "prompts.json"

def save_prompts(data):
    if not os.path.exists(FILE):
        with open(FILE, "w") as f:
            json.dump([], f)

    with open(FILE, "r") as f:
        existing = json.load(f)

    existing.append(data)

    with open(FILE, "w") as f:
        json.dump(existing, f, indent=2)


def get_prompts():
    if not os.path.exists(FILE):
        return []

    with open(FILE, "r") as f:
        return json.load(f)