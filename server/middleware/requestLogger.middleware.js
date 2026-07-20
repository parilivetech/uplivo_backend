const requestLogger = (req, res, next) => {
  try {
    const headerKeys = Object.keys(req.headers || {});
    const logPayload = {
      method: req.method,
      url: req.originalUrl || req.url,
      headers: headerKeys,
      body: req.body,
    };

    console.log("[API Request Logger]", JSON.stringify(logPayload, null, 2));
  } catch (error) {
    console.error("[API Request Logger] Failed to log request", error);
  }

  next();
};

module.exports = requestLogger;
