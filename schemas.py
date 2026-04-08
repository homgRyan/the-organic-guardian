from pydantic import BaseModel
from typing import List, Optional
from enum import Enum


class TransactionType(str, Enum):
    income = "income"
    expense = "expense"


class TransactionCreate(BaseModel):
    title: str
    amount: float
    date: str
    category: str
    type: TransactionType
    icon: str


class Transaction(TransactionCreate):
    id: str

    class Config:
        from_attributes = True


class Account(BaseModel):
    id: str
    name: str
    type: str
    balance: float
    icon: str


class DashboardSummary(BaseModel):
    remaining_budget: float
    total_budget: float
    monthly_income: float
    monthly_expense: float
    income_growth: float


class RankingItem(BaseModel):
    label: str
    amount: float
    percentage: str
    icon: str
    color: str
