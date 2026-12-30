# Dar Desk — AI 諮詢服務工作台

**Live:** https://tboydar.github.io/dar-desk/

一個純前端（static、無後端）的諮詢服務工作台，圍繞三種服務設計：

| 服務 | 定價 | 說明 |
|---|---|---|
| 英文 Demo 衝刺 | **US$6 起** | 英文非同步文字溝通，先確認範圍與報價，交付 demo／PoC；不含部署與維運 |
| 中文技術對話 | **US$66／小時** | 語音／視訊，聊 AI、軟體架構、領導管理、職涯 |
| 自由聊 | **US$168／小時** | 開放式對話，任何主題，語音或視訊 |

## 功能

- **服務頁** — 定位（AI 應用與軟體架構、19+ 年、Staff／Tech Lead）、資歷速覽（RAG 與語音 AI、半導體 AI/ML 平台 SRE、以 CTO 身分省約 39% GCP 帳單）、明確的服務邊界
- **報價器** — Demo 加購項目試算／各服務時數試算，一鍵產生中英文提案文字（含範圍、金額、進行方式與邊界聲明），可複製或下載 `.md`
- **工作紀錄** — 紀錄每筆報價／委託（金額、時數、狀態），自動統計已收款、待收款、本月收入、累計時數，附近 6 個月收入長條圖
- **設定** — 三種服務價格、幣別、加購項目範本、聯絡連結全部可改
- **繁中／English 介面切換**、淺色／深色主題

## 隱私

**所有資料只存在你的瀏覽器（localStorage），沒有伺服器、沒有追蹤。**
換瀏覽器或清快取前，先用「工作紀錄 → 匯出 JSON」備份，再到新環境「匯入 JSON」。
（舊版 `muse-desk` 的 localStorage 資料會自動遷移，原 key 保留不刪。）

## 開發

純 HTML / CSS / JavaScript，零依賴、零建置：

```bash
# 本機預覽
python3 -m http.server 8000
# 開啟 http://localhost:8000
```

部署到 GitHub Pages：push 到 `main` 後，Pages 由 repo Settings → Pages（branch: `main`, `/`）提供。

## 授權

MIT
