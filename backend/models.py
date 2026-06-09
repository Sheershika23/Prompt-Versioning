from pydantic import BaseModel
from typing import List

class PromptRequest(BaseModel):
    input: str
    prompts: List[str]