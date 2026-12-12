// Respond consistently when a client requests an API path that does not exist.
function notFound(req, res) {
  res.status(404).json({
    error: "Route not found.",
    path: req.originalUrl
  });
}

module.exports = notFound;