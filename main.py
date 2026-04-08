from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import transactions, accounts, statistics

app = FastAPI(
    title="Fiscal Sanctuary API",
    description="財務管理系統後端 API，整合 Supabase 資料庫",
    version="1.0.0",
)

# CORS：允許 React 前端（localhost:3000）存取
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 掛載路由
app.include_router(transactions.router)
app.include_router(accounts.router)
app.include_router(statistics.router)


@app.get("/", tags=["root"])
async def root():
    return {"message": "Welcome to Fiscal Sanctuary API 🏦", "docs": "/docs"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)
