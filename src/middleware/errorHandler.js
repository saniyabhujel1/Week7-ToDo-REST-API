// Central error middleware prevents raw stack traces from reaching API clients.
function errorHandler(error, req, res, next) {
  console.error(error.stack || error.message);

  // Malformed JSON from express.json() should be reported as a bad request.
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({ error: "Invalid JSON request body." });
  }

  const statusCode = error.statusCode || 500;
  const message = statusCode >= 500
    ? "Internal server error. Please try again later."
    : error.message;

  return res.status(statusCode).json({ error: message });
}

module.exports = errorHandler;