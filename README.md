# SkillMaster - 技能伝承支援システム

製造業の熟練者(Teacher)と初心者(User)の動作データを比較し、DTW(動的時間伸縮法)分析によりフィードバックを提供するWebアプリケーション。

## 🎯 機能

- **製品・工程選択**: ネジ締め、研磨、はんだ付けなどの製造作業を選択
- **DTW分析**: 熟練者と初心者の動作波形を動的時間伸縮法で比較
- **リアルタイムフィードバック**: スコア、警告、改善アドバイスを表示
- **波形可視化**: EMG(筋活動)とGyro(手首回転)のグラフ表示

## 🛠 技術スタック

### Backend
- Python 3.10+
- FastAPI
- NumPy, Pandas
- FastDTW, SciPy

### Frontend
- React 18
- Vite
- Chakra UI
- Recharts
- Framer Motion

## 🚀 クイックスタート

### 1. リポジトリのクローン

```bash
git clone https://github.com/YOUR_USERNAME/SkillMaster.git
cd SkillMaster
```

### 2. バックエンドのセットアップ

```bash
cd backend

# 仮想環境の作成
python -m venv venv

# 仮想環境の有効化
source venv/bin/activate  # macOS/Linux
# または
venv\Scripts\activate     # Windows

# 依存ライブラリのインストール
pip install -r requirements.txt

# サーバーの起動
uvicorn main:app --reload --port 8000
```

### 3. フロントエンドのセットアップ

新しいターミナルを開いて:

```bash
cd frontend

# 依存パッケージのインストール
npm install

# 開発サーバーの起動
npm run dev
```

### 4. アクセス

ブラウザで http://localhost:5173 を開く

## 📁 プロジェクト構成

```
SkillMaster/
├── backend/
│   ├── main.py              # FastAPI エントリーポイント
│   ├── data_generator.py    # モックデータ生成
│   ├── dtw_analyzer.py      # DTW解析ロジック
│   ├── feedback_generator.py # フィードバック生成
│   ├── products.py          # 製品・工程データ
│   ├── images/              # 製品画像
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx          # メインアプリ (2パネルレイアウト)
│   │   ├── main.jsx
│   │   └── components/
│   │       ├── LeftPanel.jsx    # フィードバック表示
│   │       ├── RightPanel.jsx   # 製品・工程選択
│   │       ├── WaveformChart.jsx
│   │       ├── ScoreGauge.jsx
│   │       └── FeedbackPanel.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🔌 API エンドポイント

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | ヘルスチェック |
| `/api/products` | GET | 製品一覧 |
| `/api/products/{id}` | GET | 製品詳細 |
| `/api/products/{id}/processes` | GET | 工程一覧 |
| `/api/analyze` | GET | DTW分析実行 |

### パラメータ例

```
GET /api/analyze?skill_level=beginner&product_id=screw_tightening&process_id=tighten
```

## 📱 スクリーンショット

タブレット向け2画面レイアウト:
- **左パネル**: スコア、警告、アドバイス、波形グラフ
- **右パネル**: 製品選択、工程選択、製品画像

## 📄 ライセンス

MIT License
