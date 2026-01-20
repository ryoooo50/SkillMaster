"""
SkillMaster Backend API
FastAPIを使用した技能伝承支援システムのバックエンド
"""
from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from typing import Optional
import os

from data_generator import get_mock_data
from dtw_analyzer import analyze_waveforms
from feedback_generator import generate_feedback
from products import get_all_products, get_product_by_id, get_processes_for_product

app = FastAPI(
    title="SkillMaster API",
    description="製造業の技能伝承を支援するためのAPI",
    version="1.0.0"
)

# CORS設定（フロントエンドからのアクセスを許可）
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 静的ファイル（画像）の配信
from pathlib import Path
images_dir = Path(__file__).parent / "images"
if images_dir.exists():
    app.mount("/images", StaticFiles(directory=str(images_dir)), name="images")
    print(f"Static files mounted from: {images_dir}")


@app.get("/")
async def root():
    """ヘルスチェック用エンドポイント"""
    return {"status": "ok", "message": "SkillMaster API is running"}


@app.get("/api/products")
async def list_products():
    """製品一覧を取得"""
    return {"products": get_all_products()}


@app.get("/api/products/{product_id}")
async def get_product(product_id: str):
    """製品詳細を取得"""
    product = get_product_by_id(product_id)
    if product:
        return {"product": product}
    return {"error": "Product not found"}


@app.get("/api/products/{product_id}/processes")
async def list_processes(product_id: str):
    """製品の工程一覧を取得"""
    processes = get_processes_for_product(product_id)
    return {"processes": processes}


@app.get("/api/data")
async def get_data(
    skill_level: Optional[str] = Query(
        default="beginner",
        description="スキルレベル: beginner, intermediate, advanced"
    )
):
    """
    モックデータを生成して返すエンドポイント
    
    Returns:
        teacher_data: 熟練者のデータ
        user_data: 初心者のデータ
    """
    teacher_data, user_data = get_mock_data(skill_level)
    
    return {
        "teacher_data": teacher_data,
        "user_data": user_data
    }


@app.get("/api/analyze")
async def analyze(
    skill_level: Optional[str] = Query(
        default="beginner",
        description="スキルレベル: beginner, intermediate, advanced"
    ),
    product_id: Optional[str] = Query(
        default=None,
        description="製品ID"
    ),
    process_id: Optional[str] = Query(
        default=None,
        description="工程ID"
    )
):
    """
    データを生成し、DTW解析とフィードバック生成を行うエンドポイント
    
    Returns:
        teacher_data: 熟練者のデータ
        user_data: 初心者のデータ
        analysis: DTW解析結果
        feedback: フィードバック情報
    """
    # データ生成
    teacher_data, user_data = get_mock_data(skill_level)
    
    # DTW解析
    analysis = analyze_waveforms(teacher_data, user_data)
    
    # フィードバック生成
    feedback = generate_feedback(analysis)
    
    return {
        "teacher_data": teacher_data,
        "user_data": user_data,
        "analysis": analysis,
        "feedback": feedback,
        "product_id": product_id,
        "process_id": process_id
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

