"""
製品・工程データモジュール
製造作業の製品と工程を定義
"""
from typing import List, Dict

PRODUCTS = [
    {
        "id": "screw_tightening",
        "name": "ネジ締め",
        "description": "電子部品のネジ締め作業",
        "image": "/images/screw.png",
        "processes": [
            {"id": "prep", "name": "準備", "description": "工具とパーツの確認"},
            {"id": "position", "name": "位置決め", "description": "ネジの位置合わせ"},
            {"id": "tighten", "name": "締め付け", "description": "適切なトルクで締め付け"},
            {"id": "check", "name": "確認", "description": "締め付け状態の確認"},
        ]
    },
    {
        "id": "polishing",
        "name": "研磨",
        "description": "金属表面の研磨作業",
        "image": "/images/polish.png",
        "processes": [
            {"id": "prep", "name": "準備", "description": "研磨材の選択"},
            {"id": "rough", "name": "粗研磨", "description": "大きな傷の除去"},
            {"id": "fine", "name": "仕上げ", "description": "鏡面仕上げ"},
            {"id": "inspect", "name": "検査", "description": "表面品質の確認"},
        ]
    },
    {
        "id": "soldering",
        "name": "はんだ付け",
        "description": "電子基板のはんだ付け作業",
        "image": "/images/solder.png",
        "processes": [
            {"id": "heat", "name": "予熱", "description": "こて先の温度確認"},
            {"id": "apply", "name": "はんだ付け", "description": "はんだの供給と接合"},
            {"id": "cool", "name": "冷却", "description": "自然冷却を待つ"},
            {"id": "verify", "name": "外観検査", "description": "接合状態の確認"},
        ]
    }
]


def get_all_products() -> List[Dict]:
    """全製品リストを取得"""
    return PRODUCTS


def get_product_by_id(product_id: str) -> Dict | None:
    """IDで製品を取得"""
    for product in PRODUCTS:
        if product["id"] == product_id:
            return product
    return None


def get_processes_for_product(product_id: str) -> List[Dict]:
    """製品の工程リストを取得"""
    product = get_product_by_id(product_id)
    if product:
        return product["processes"]
    return []
