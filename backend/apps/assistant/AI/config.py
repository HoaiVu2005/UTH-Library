# Cấu hình kết nối và giới hạn của mô hình AI.

GEMINI_MODELS = [
    "gemini-flash-lite-latest",
    "gemini-3.5-flash-lite",
    "gemini-flash-latest",
    "gemini-3.8-flash",
]
GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent"
GEMINI_TIMEOUT_SECONDS = 7
GEMINI_HISTORY_TURNS = 8
GEMINI_MAX_OUTPUT_TOKENS = 1200

