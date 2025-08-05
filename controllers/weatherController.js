const WeatherService = require('../services/weatherService');
const { ApiError } = require('../utils/errors');

class WeatherController {
  constructor() {
    this.weatherService = new WeatherService();
    
    // 綁定方法到實例
    this.getWeatherByCity = this.getWeatherByCity.bind(this);
    this.getSupportedCities = this.getSupportedCities.bind(this);
  }

  /**
   * 取得指定城市的天氣資訊
   */
  async getWeatherByCity(req, res, next) {
    try {
      const { cityName } = req.params;
      const weatherData = await this.weatherService.getWeatherByCity(cityName);
      
      res.json({
        success: true,
        data: weatherData,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * 取得支援的城市列表
   */
  async getSupportedCities(req, res, next) {
    try {
      const cities = await this.weatherService.getSupportedCities();
      
      res.json({
        success: true,
        data: cities,
        count: cities.length,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new WeatherController(); 