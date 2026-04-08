from fastapi import APIRouter, Depends
from typing import List
import schemas
from database import get_supabase

router = APIRouter(prefix="/api/accounts", tags=["accounts"])


@router.get("", response_model=List[schemas.Account])
async def get_accounts(db=Depends(get_supabase)):
    """取得所有帳戶"""
    response = db.table("accounts").select("*").execute()
    return response.data
