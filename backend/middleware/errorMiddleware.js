const errorHandler = (err, req, res, next) => {
    // Prefer a status set by the controller, then one attached to the error (e.g. invalid JSON)
    const statusCode = res.statusCode >= 400 ? res.statusCode : (err.statusCode || err.status || 500);

    res.status(statusCode);

    res.json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack
    });
}

export {
    errorHandler,
}