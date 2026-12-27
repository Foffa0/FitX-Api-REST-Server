const errorHandler = (err, req, res, next) => {
    // Prefer a status set by the controller, then one attached to the error (e.g. invalid JSON)
    const statusCode = res.statusCode >= 400 ? res.statusCode : (err.statusCode || err.status || 500);

    // A 5xx that no controller set on purpose (e.g. a database error) may carry internal details in its message
    const isUnexpected = res.statusCode < 400 && statusCode >= 500;

    if (isUnexpected) {
        console.error(err);
    }

    res.status(statusCode);

    res.json({
        message: isUnexpected ? 'Internal Server Error' : err.message,
        stack: process.env.NODE_ENV === 'development' ? err.stack : null
    });
}

export {
    errorHandler,
}