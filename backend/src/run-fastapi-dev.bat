ECHO OFF
ECHO ...running backend of SMaLLM
@REM  ECHO "...deactivateing .venv"
@REM  call ..\.venv\Scripts\deactivate.bat
@REM  ECHO "...activateing .venv"
@REM  call ..\.venv\Scripts\activate.bat
@REM  ECHO "...running fastapi dev"
uv run fastapi dev
@REM uvicorn main:app --reload
