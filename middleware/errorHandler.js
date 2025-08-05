const { ApiError } = require('../utils/errors');

/**
 * 全域錯誤處理中間件
 */
const errorHandler = (err, req, res, next) => {
  console.error('錯誤:', err);

  // 如果是自定義的API錯誤
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      error: err.message,
      status: err.statusCode,
      timestamp: new Date().toISOString()
    });
  }

  // 如果是驗證錯誤
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      error: '資料驗證失敗',
      details: err.message,
      status: 400,
      timestamp: new Date().toISOString()
    });
  }

  // 如果是語法錯誤
  if (err instanceof SyntaxError && err.status === 400) {
    return res.status(400).json({
      success: false,
      error: '無效的JSON格式',
      status: 400,
      timestamp: new Date().toISOString()
    });
  }

  // 預設伺服器錯誤
  const statusCode = err.statusCode || 500;
  const message = statusCode === 500 ? '內部伺服器錯誤' : err.message;

  res.status(statusCode).json({
    success: false,
    error: message,
    status: statusCode,
    timestamp: new Date().toISOString(),
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = errorHandler; 