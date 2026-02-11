const requestLogger = (req, res, next) => {
  const start = Date.now();
  console.log(`${req.method} ${req.url}`);

  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(
      `${req.method} ${req.url} -> ${res.statusCode} (${duration}ms)`,
    );
  });
  // issue fixed here the next() was nt called , it hangs the request and response cycle.
  next();
};

module.exports = requestLogger;
