const { ApiError } = require('../utils/errors');

/**
 * 驗證城市名稱
 */
const validateCityName = (req, res, next) => {
  const { cityName } = req.params;
  
  if (!cityName) {
    return next(new ApiError('城市名稱不能為空', 400));
  }
  
  if (typeof cityName !== 'string') {
    return next(new ApiError('城市名稱必須是字串', 400));
  }
  
  if (cityName.trim().length === 0) {
    return next(new ApiError('城市名稱不能為空白', 400));
  }
  
  if (cityName.length > 50) {
    return next(new ApiError('城市名稱過長', 400));
  }
  
  // 清理城市名稱
  req.params.cityName = cityName.trim();
  
  next();
};

module.exports = {
  validateCityName
}; 