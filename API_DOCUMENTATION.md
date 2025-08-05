# 天氣API 文件

## 概述

這是一個基於Node.js + Express的天氣查詢API，整合OpenWeatherMap服務提供即時天氣資訊。

## 基礎資訊

- **基礎URL**: `http://localhost:3000`
- **API版本**: v1
- **內容類型**: `application/json`
- **字符編碼**: UTF-8

## 安全設定

### API金鑰管理
- 使用環境變數 `OPENWEATHER_API_KEY` 儲存OpenWeatherMap API金鑰
- 金鑰不會在回應中暴露
- 支援 `.env` 檔案進行本地開發

### 速率限制
- 每個IP每15分鐘最多100次請求
- 超過限制時回傳429狀態碼

## API端點

### 1. 取得城市天氣資訊

**端點**: `GET /api/weather/:cityName`

**描述**: 取得指定城市的即時天氣資訊

**參數**:
- `cityName` (path, required): 城市名稱

**請求範例**:
```bash
curl -X GET "http://localhost:3000/api/weather/台北"
```

**成功回應** (200):
```json
{
  "success": true,
  "data": {
    "city": {
      "name": "台北",
      "country": "TW",
      "coordinates": {
        "lat": 25.033,
        "lon": 121.5654
      }
    },
    "weather": {
      "main": "Clear",
      "description": "晴天",
      "icon": "01d"
    },
    "temperature": {
      "current": 25,
      "feels_like": 26,
      "min": 22,
      "max": 28
    },
    "humidity": 65,
    "pressure": 1013,
    "wind": {
      "speed": 12,
      "direction": 180
    },
    "visibility": 10,
    "clouds": 20,
    "sunrise": "2024-01-01T06:30:00.000Z",
    "sunset": "2024-01-01T17:30:00.000Z",
    "timestamp": "2024-01-01T12:00:00.000Z"
  },
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

### 2. 取得支援的城市列表

**端點**: `GET /api/weather`

**描述**: 取得所有支援查詢的城市列表

**請求範例**:
```bash
curl -X GET "http://localhost:3000/api/weather"
```

**成功回應** (200):
```json
{
  "success": true,
  "data": [
    {
      "name": "台北",
      "country": "TW",
      "displayName": "台北市"
    },
    {
      "name": "高雄",
      "country": "TW",
      "displayName": "高雄市"
    }
  ],
  "count": 10,
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## 錯誤處理

### 錯誤回應格式
```json
{
  "success": false,
  "error": "錯誤訊息",
  "status": 400,
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

### 常見錯誤狀態碼

| 狀態碼 | 說明 | 可能原因 |
|--------|------|----------|
| 400 | 請求錯誤 | 城市名稱為空、格式錯誤 |
| 401 | 未授權 | API金鑰無效 |
| 404 | 找不到資源 | 城市不存在 |
| 408 | 請求超時 | 網路連線問題 |
| 429 | 請求過於頻繁 | 超過速率限制 |
| 500 | 伺服器錯誤 | 內部錯誤、API服務異常 |

### 錯誤回應範例

**城市不存在** (404):
```json
{
  "success": false,
  "error": "找不到指定的城市",
  "status": 404,
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

**API金鑰無效** (401):
```json
{
  "success": false,
  "error": "API金鑰無效",
  "status": 401,
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

**請求過於頻繁** (429):
```json
{
  "success": false,
  "error": "請求過於頻繁，請稍後再試",
  "status": 429,
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## 資料格式說明

### 天氣資料結構

| 欄位 | 類型 | 說明 |
|------|------|------|
| city.name | string | 城市名稱 |
| city.country | string | 國家代碼 |
| city.coordinates.lat | number | 緯度 |
| city.coordinates.lon | number | 經度 |
| weather.main | string | 主要天氣狀況 |
| weather.description | string | 天氣描述 |
| weather.icon | string | 天氣圖示代碼 |
| temperature.current | number | 當前溫度 (°C) |
| temperature.feels_like | number | 體感溫度 (°C) |
| temperature.min | number | 最低溫度 (°C) |
| temperature.max | number | 最高溫度 (°C) |
| humidity | number | 濕度 (%) |
| pressure | number | 氣壓 (hPa) |
| wind.speed | number | 風速 (km/h) |
| wind.direction | number | 風向 (度) |
| visibility | number | 能見度 (km) |
| clouds | number | 雲量 (%) |
| sunrise | string | 日出時間 (ISO 8601) |
| sunset | string | 日落時間 (ISO 8601) |
| timestamp | string | 資料時間戳 (ISO 8601) |

## 安裝與設定

### 1. 安裝依賴
```bash
npm install
```

### 2. 環境設定
複製 `env.example` 為 `.env` 並填入您的設定：
```bash
cp env.example .env
```

編輯 `.env` 檔案：
```env
OPENWEATHER_API_KEY=your_openweather_api_key_here
PORT=3000
NODE_ENV=development
```

### 3. 啟動服務
```bash
# 開發模式
npm run dev

# 生產模式
npm start
```

## 測試

### 使用curl測試
```bash
# 測試台北天氣
curl -X GET "http://localhost:3000/api/weather/台北"

# 測試支援的城市列表
curl -X GET "http://localhost:3000/api/weather"

# 測試錯誤處理
curl -X GET "http://localhost:3000/api/weather/不存在的城市"
```

### 使用瀏覽器測試
開啟 `http://localhost:3000` 查看網頁介面

## 架構說明

### 目錄結構
```
weather-api/
├── server.js              # 主伺服器檔案
├── package.json           # 專案設定
├── env.example           # 環境變數範例
├── routes/
│   └── weather.js        # 天氣路由
├── controllers/
│   └── weatherController.js # 控制器
├── services/
│   └── weatherService.js # 服務層
├── middleware/
│   ├── validation.js     # 驗證中間件
│   └── errorHandler.js   # 錯誤處理
├── utils/
│   └── errors.js         # 錯誤類別
└── public/
    └── city-selector.html # 前端介面
```

### 設計原則
1. **分層架構**: 路由 → 控制器 → 服務 → 外部API
2. **錯誤處理**: 統一的錯誤處理機制
3. **安全性**: API金鑰管理、速率限制
4. **可維護性**: 模組化設計、清楚的文件

## 注意事項

1. **API金鑰**: 請確保您有有效的OpenWeatherMap API金鑰
2. **速率限制**: 注意OpenWeatherMap的API使用限制
3. **錯誤處理**: 所有錯誤都會回傳統一的格式
4. **安全性**: 生產環境請設定適當的安全標頭

## 支援

如有問題，請檢查：
1. 環境變數設定是否正確
2. 網路連線是否正常
3. API金鑰是否有效
4. 伺服器日誌中的錯誤訊息 