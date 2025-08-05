const axios = require('axios');
const { ApiError } = require('../utils/errors');

class WeatherService {
  constructor() {
    this.apiKey = process.env.OPENWEATHER_API_KEY;
    this.baseUrl = process.env.OPENWEATHER_BASE_URL || 'https://api.openweathermap.org/data/2.5';
    
    if (!this.apiKey) {
      throw new Error('OPENWEATHER_API_KEY 環境變數未設定');
    }
  }

  /**
   * 取得指定城市的天氣資訊
   */
  async getWeatherByCity(cityName) {
    try {
      // 中文城市名稱轉換為英文
      const englishCityName = this.getEnglishCityName(cityName);
      
      const response = await axios.get(`${this.baseUrl}/weather`, {
        params: {
          q: englishCityName,
          appid: this.apiKey,
          units: 'metric',
          lang: 'zh_tw'
        },
        timeout: 10000 // 10秒超時
      });

      return this.formatWeatherData(response.data);
    } catch (error) {
      if (error.response) {
        const { status, data } = error.response;
        
        switch (status) {
          case 404:
            throw new ApiError('找不到指定的城市', 404);
          case 401:
            throw new ApiError('API金鑰無效，請檢查您的OpenWeatherMap API金鑰', 401);
          case 429:
            throw new ApiError('API請求次數已達上限', 429);
          default:
            throw new ApiError(`天氣API錯誤: ${data.message || '未知錯誤'}`, status);
        }
      } else if (error.code === 'ECONNABORTED') {
        throw new ApiError('請求超時，請稍後再試', 408);
      } else {
        throw new ApiError('網路連線錯誤', 500);
      }
    }
  }

  /**
   * 中文城市名稱轉換為英文
   */
  getEnglishCityName(chineseCityName) {
    const cityMapping = {
      '台北': 'Taipei',
      '高雄': 'Kaohsiung',
      '台中': 'Taichung',
      '台南': 'Tainan',
      '桃園': 'Taoyuan',
      '新竹': 'Hsinchu',
      '基隆': 'Keelung',
      '嘉義': 'Chiayi',
      '花蓮': 'Hualien',
      '台東': 'Taitung'
    };
    
    return cityMapping[chineseCityName] || chineseCityName;
  }



  /**
   * 格式化天氣資料
   */
  formatWeatherData(rawData) {
    return {
      city: {
        name: rawData.name,
        country: rawData.sys.country,
        coordinates: {
          lat: rawData.coord.lat,
          lon: rawData.coord.lon
        }
      },
      weather: {
        main: rawData.weather[0].main,
        description: rawData.weather[0].description,
        icon: rawData.weather[0].icon
      },
      temperature: {
        current: Math.round(rawData.main.temp),
        feels_like: Math.round(rawData.main.feels_like),
        min: Math.round(rawData.main.temp_min),
        max: Math.round(rawData.main.temp_max)
      },
      humidity: rawData.main.humidity,
      pressure: rawData.main.pressure,
      wind: {
        speed: Math.round(rawData.wind.speed * 3.6), // 轉換為 km/h
        direction: rawData.wind.deg
      },
      visibility: rawData.visibility / 1000, // 轉換為 km
      clouds: rawData.clouds.all,
      sunrise: new Date(rawData.sys.sunrise * 1000).toISOString(),
      sunset: new Date(rawData.sys.sunset * 1000).toISOString(),
      timestamp: new Date(rawData.dt * 1000).toISOString()
    };
  }

  /**
   * 取得支援的城市列表
   */
  async getSupportedCities() {
    // 這裡可以擴展為從資料庫或檔案讀取
    return [
      { name: '台北', country: 'TW', displayName: '台北市' },
      { name: '高雄', country: 'TW', displayName: '高雄市' },
      { name: '台中', country: 'TW', displayName: '台中市' },
      { name: '台南', country: 'TW', displayName: '台南市' },
      { name: '桃園', country: 'TW', displayName: '桃園市' },
      { name: '新竹', country: 'TW', displayName: '新竹市' },
      { name: '基隆', country: 'TW', displayName: '基隆市' },
      { name: '嘉義', country: 'TW', displayName: '嘉義市' },
      { name: '花蓮', country: 'TW', displayName: '花蓮縣' },
      { name: '台東', country: 'TW', displayName: '台東縣' }
    ];
  }
}

module.exports = WeatherService; 