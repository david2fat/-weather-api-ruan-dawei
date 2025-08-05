# 天氣查詢API系統

一個完整的天氣查詢API系統，整合OpenWeatherMap服務，提供RESTful API和現代化的網頁介面。

## 功能特色

- 🌤️ **即時天氣資訊**: 整合OpenWeatherMap API
- 🏙️ **城市選擇介面**: 現代化的網頁UI
- 🔒 **安全設計**: API金鑰管理、速率限制
- 🛡️ **錯誤處理**: 完整的錯誤處理機制
- 📱 **響應式設計**: 支援手機和桌面設備
- 📚 **完整文件**: 詳細的API文件

## 快速開始

### 1. 安裝依賴
```bash
npm install
```

### 2. 環境設定
```bash
# 複製環境變數範例
cp env.example .env

# 編輯 .env 檔案，填入您的OpenWeatherMap API金鑰
OPENWEATHER_API_KEY=your_api_key_here
```

### 3. 啟動服務
```bash
# 開發模式（自動重啟）
npm run dev

# 生產模式
npm start
```

### 4. 開啟瀏覽器
訪問 `http://localhost:3000` 查看網頁介面

## API使用

### 取得城市天氣
```bash
curl -X GET "http://localhost:3000/api/weather/台北"
```

### 取得支援城市列表
```bash
curl -X GET "http://localhost:3000/api/weather"
```

## 專案結構

```
weather-api/
├── server.js              # 主伺服器
├── package.json           # 專案設定
├── env.example           # 環境變數範例
├── API_DOCUMENTATION.md  # API文件
├── README.md             # 專案說明
├── routes/               # 路由
│   └── weather.js
├── controllers/          # 控制器
│   └── weatherController.js
├── services/            # 服務層
│   └── weatherService.js
├── middleware/          # 中間件
│   ├── validation.js
│   └── errorHandler.js
├── utils/              # 工具類別
│   └── errors.js
└── public/             # 靜態檔案
    └── city-selector.html
```

## 技術架構

### 後端
- **Node.js**: 執行環境
- **Express**: Web框架
- **Axios**: HTTP客戶端
- **Helmet**: 安全標頭
- **Rate Limit**: 速率限制

### 前端
- **HTML5**: 語義化標籤
- **CSS3**: 現代化樣式
- **JavaScript**: 互動功能
- **LocalStorage**: 本地儲存

## 安全特性

- ✅ API金鑰環境變數管理
- ✅ 速率限制防止濫用
- ✅ 安全標頭設定
- ✅ 輸入驗證
- ✅ 錯誤處理

## 錯誤處理

系統提供完整的錯誤處理機制：

- **400**: 請求格式錯誤
- **401**: API金鑰無效
- **404**: 城市不存在
- **408**: 請求超時
- **429**: 請求過於頻繁
- **500**: 伺服器錯誤

## 開發指南

### 新增城市
編輯 `services/weatherService.js` 中的 `getSupportedCities()` 方法

### 自定義錯誤處理
編輯 `middleware/errorHandler.js`

### 修改API回應格式
編輯 `controllers/weatherController.js`

## 測試

### 單元測試
```bash
npm test
```

### API測試
```bash
# 測試台北天氣
curl -X GET "http://localhost:3000/api/weather/台北"

# 測試錯誤處理
curl -X GET "http://localhost:3000/api/weather/不存在的城市"
```

## 部署

### 環境變數
確保生產環境設定：
```env
NODE_ENV=production
OPENWEATHER_API_KEY=your_production_api_key
PORT=3000
```

### 安全建議
1. 使用HTTPS
2. 設定適當的CORS政策
3. 監控API使用量
4. 定期更新依賴套件

## 貢獻

歡迎提交Issue和Pull Request！

## 授權

MIT License

## 支援

如有問題，請查看：
- [API文件](API_DOCUMENTATION.md)
- [OpenWeatherMap文件](https://openweathermap.org/api)
- [Express文件](https://expressjs.com/) 