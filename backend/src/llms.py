import os
from crewai import LLM 
from dotenv import load_dotenv
load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
_OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

llama3_groq = LLM(
   model="groq/llama-3.3-70b-versatile",
   temperature=0,
   api_key=GROQ_API_KEY
)



##############################################
### OPENAI (do mais fraco para o mais potente)
##############################################
gpt_4o_mini_openai = LLM(
   model="openai/gpt-4o-mini", 
   api_key=_OPENAI_API_KEY,
   temperature=0,
)

gpt_6_luna_openai = LLM(
   model="openai/gpt-6-luna", 
   reasoning_effort="medium",
   api_key=_OPENAI_API_KEY,
   temperature=1,
)