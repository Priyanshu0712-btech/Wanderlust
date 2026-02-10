module.exports = (err, req) => {
  console.error(
    `[${new Date().toISOString()}]`,
    req.method,
    req.originalUrl,
    err.message
  );
};
