import { RateLimiterMemory } from "rate-limiter-flexible";

const createRateLimiter = (opts) => {
    const rateLimiter = new RateLimiterMemory(opts);

    return (req, res, next) => {
        rateLimiter.consume(req.ip)
          .then(() => {
            next();
          })
          .catch(() => {
            res.status(429).send('Too Many Requests');
          });
    };
};

// All requests: 4 per second per IP
const rateLimiterMiddleware = createRateLimiter({ points: 4, duration: 1 });

// Adding studios: 10 per hour per IP
const addStudioRateLimiter = createRateLimiter({ points: 10, duration: 60 * 60 });

export {
    rateLimiterMiddleware,
    addStudioRateLimiter,
}
