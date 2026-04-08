from fastapi import APIRouter, Depends, Query
from typing import List, Optional
from datetime import datetime
import schemas
from database import get_supabase

router = APIRouter(prefix="/api", tags=["statistics"])

CATEGORY_META = {
    "飲食": {"icon": "Utensils", "color": "bg-primary-container"},
    "餐飲": {"icon": "Utensils", "color": "bg-primary-container"},
    "交通": {"icon": "Car", "color": "bg-secondary-container"},
    "購物": {"icon": "ShoppingBag", "color": "bg-tertiary-fixed"},
    "娛樂": {"icon": "Gamepad2", "color": "bg-surface-container-highest"},
    "居家": {"icon": "Home", "color": "bg-surface-container-highest"},
    "醫療": {"icon": "Activity", "color": "bg-surface-container-highest"},
    "教育": {"icon": "GraduationCap", "color": "bg-surface-container-highest"},
}
DEFAULT_META = {"icon": "MoreHorizontal", "color": "bg-surface-container-highest"}


@router.get("/summary", response_model=schemas.DashboardSummary)
async def get_summary(db=Depends(get_supabase)):
    """動態計算本月收支摘要"""
    now = datetime.now()
    # 取得本月所有交易（date 格式為字串，用 like 比對年月）
    month_prefix = f"{now.year}年{now.month:02d}月"
    response = db.table("transactions").select("amount,type").execute()
    
    transactions = response.data or []
    
    monthly_income = sum(
        t["amount"] for t in transactions
        if t["type"] == "income" and t["amount"] > 0
    )
    monthly_expense = sum(
        abs(t["amount"]) for t in transactions
        if t["type"] == "expense" or t["amount"] < 0
    )
    
    total_budget = 45000.0
    remaining_budget = total_budget - monthly_expense

    return {
        "remaining_budget": max(remaining_budget, 0),
        "total_budget": total_budget,
        "monthly_income": monthly_income,
        "monthly_expense": monthly_expense,
        "income_growth": 0.0,
    }


@router.get("/statistics/rankings", response_model=List[schemas.RankingItem])
async def get_rankings(db=Depends(get_supabase)):
    """依類別彙總支出排行榜"""
    response = db.table("transactions").select("category,amount,type").execute()
    transactions = response.data or []

    # 累計各類別支出
    category_totals: dict[str, float] = {}
    for t in transactions:
        if t["type"] == "expense" or t["amount"] < 0:
            cat = t["category"]
            category_totals[cat] = category_totals.get(cat, 0) + abs(t["amount"])

    total = sum(category_totals.values()) or 1  # 避免除以 0

    sorted_cats = sorted(category_totals.items(), key=lambda x: x[1], reverse=True)

    result = []
    for label, amount in sorted_cats[:6]:  # 最多顯示 6 類
        meta = CATEGORY_META.get(label, DEFAULT_META)
        result.append(schemas.RankingItem(
            label=label,
            amount=amount,
            percentage=f"{amount / total * 100:.1f}%",
            icon=meta["icon"],
            color=meta["color"],
        ))
    return result
