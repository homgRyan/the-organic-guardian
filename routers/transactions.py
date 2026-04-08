from fastapi import APIRouter, HTTPException, Depends, Query
from typing import List, Optional
import schemas
from database import get_supabase

router = APIRouter(prefix="/api/transactions", tags=["transactions"])


@router.get("", response_model=List[schemas.Transaction])
async def get_transactions(
    limit: Optional[int] = Query(None, description="限制回傳筆數"),
    db=Depends(get_supabase)
):
    """取得交易清單，可用 ?limit=N 限制筆數（Dashboard 用 limit=4）"""
    query = db.table("transactions").select("*").order("date", desc=True)
    if limit:
        query = query.limit(limit)
    response = query.execute()
    return response.data


@router.post("", response_model=schemas.Transaction, status_code=201)
async def create_transaction(
    transaction: schemas.TransactionCreate,
    db=Depends(get_supabase)
):
    """新增一筆交易"""
    response = db.table("transactions").insert(transaction.dict()).execute()
    if not response.data:
        raise HTTPException(status_code=400, detail="新增交易失敗")
    return response.data[0]


@router.delete("/{transaction_id}", status_code=204)
async def delete_transaction(
    transaction_id: str,
    db=Depends(get_supabase)
):
    """刪除指定交易"""
    response = db.table("transactions").delete().eq("id", transaction_id).execute()
    if not response.data:
        raise HTTPException(status_code=404, detail="找不到該交易")
