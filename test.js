const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

async function testAPI() {
  console.log('🧪 開始測試天氣API...\n');

  try {
    // 測試1: 取得支援的城市列表
    console.log('📋 測試1: 取得支援的城市列表');
    const citiesResponse = await axios.get(`${BASE_URL}/api/weather`);
    console.log('✅ 成功:', citiesResponse.data.success);
    console.log('📊 城市數量:', citiesResponse.data.count);
    console.log('🏙️ 前3個城市:', citiesResponse.data.data.slice(0, 3).map(c => c.name));
    console.log('');

    // 測試2: 測試錯誤處理 - 無效的城市
    console.log('❌ 測試2: 測試錯誤處理 - 無效的城市');
    try {
      await axios.get(`${BASE_URL}/api/weather/不存在的城市`);
    } catch (error) {
      console.log('✅ 正確處理錯誤:', error.response.data.error);
      console.log('📊 狀態碼:', error.response.data.status);
    }
    console.log('');

    // 測試3: 測試API金鑰錯誤處理
    console.log('🔑 測試3: 測試API金鑰錯誤處理');
    try {
      await axios.get(`${BASE_URL}/api/weather/台北`);
    } catch (error) {
      console.log('✅ 正確處理API金鑰錯誤:', error.response.data.error);
      console.log('📊 狀態碼:', error.response.data.status);
    }
    console.log('');

    // 測試4: 測試首頁載入
    console.log('🏠 測試4: 測試首頁載入');
    const homeResponse = await axios.get(`${BASE_URL}/`);
    console.log('✅ 首頁載入成功');
    console.log('📄 內容類型:', homeResponse.headers['content-type']);
    console.log('📏 內容長度:', homeResponse.data.length, '字元');
    console.log('');

    console.log('🎉 所有測試完成！');
    console.log('\n📝 注意事項:');
    console.log('- 要取得真實天氣資料，請設定有效的OpenWeatherMap API金鑰');
    console.log('- 在.env檔案中設定: OPENWEATHER_API_KEY=your_api_key_here');
    console.log('- 然後重新啟動伺服器');

  } catch (error) {
    console.error('❌ 測試失敗:', error.message);
  }
}

// 執行測試
testAPI(); 