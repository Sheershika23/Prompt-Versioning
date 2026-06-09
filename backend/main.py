from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from models import PromptRequest
from openai_service import generate_response
from db import save_prompts, get_prompts

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/compare")
def compare_prompts(data: PromptRequest):
    results = []

    for prompt in data.prompts:
        output = generate_response(prompt, data.input)
        results.append(output)

    save_prompts({
        "input": data.input,
        "prompts": data.prompts,
        "outputs": results
    })

    return {"outputs": results}


@app.get("/history")
def history():
    return get_prompts()