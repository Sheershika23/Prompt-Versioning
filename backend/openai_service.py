import os
from dotenv import load_dotenv
from openai import OpenAI

# Load .env from current directory
load_dotenv(dotenv_path=".env")

# Debug print (VERY IMPORTANT)
print("LOADED API KEY:", os.getenv("OPENAI_API_KEY"))

api_key = os.getenv("OPENAI_API_KEY")

if not api_key:
    raise ValueError("❌ OPENAI_API_KEY not found. Check your .env file")

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def generate_response(prompt, user_input):
    full_prompt = f"{prompt}\nUser Input: {user_input}"

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "user", "content": full_prompt}
        ]
    )

    return response.choices[0].message.content