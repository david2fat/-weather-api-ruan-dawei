const express = require('express');
const weatherController = require('../controllers/weatherController');
const { validateCityName } = require('../middleware/validation');

const router = express.Router();

/**
 * @route GET /api/weather/:cityName
 * @desc 取得指定城市的天氣資訊
 * @access Public
 */
router.get('/:cityName', validateCityName, weatherController.getWeatherByCity);

/**
 * @route GET /api/weather
 * @desc 取得所有支援的城市列表
 * @access Public
 */
router.get('/', weatherController.getSupportedCities);

module.exports = router; 