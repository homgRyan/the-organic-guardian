import os
from dotenv import load_dotenv
from supabase import create_client, Client

load_dotenv()

_url: str = os.environ.get("SUPABASE_URL", "")
_key: str = os.environ.get("SUPABASE_KEY", "")

if not _url or not _key:
    raise ValueError("SUPABASE_URL 與 SUPABASE_KEY 環境變數必須設定")

supabase: Client = create_client(_url, _key)


def get_supabase() -> Client:
    """FastAPI Depends 用的 Supabase client 工廠函式"""
    return supabase
