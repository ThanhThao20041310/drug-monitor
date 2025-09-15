// server/middleware/errorHandler.js
function errorHandler(err, req, res, next) {
  console.error("❌ Error caught by middleware:", err.stack);

  // Nếu request là API thì trả JSON
  if (req.originalUrl.startsWith('/api')) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: err.message
    });
  }

  // Nếu là trang web thì render ra trang error.ejs
  res.status(500).render('error', {
    message: "Something went wrong!",
    error: err.message
  });
}

module.exports = errorHandler;
