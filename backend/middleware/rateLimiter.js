import { RateLimiterMemory } from "rate-limiter-flexible";

// All requests: 4 per second per IP
const rateLimiter = new RateLimiterMemory({ points: 4, duration: 1 });

// Newly added studios: 10 per hour per IP. Consumed in setStudio, so that
// selecting a studio that already exists doesn't count.
const newStudioRateLimiter = new RateLimiterMemory({ points: 10, duration: 60 * 60 });

const rateLimiterMiddleware = (req, res, next) => {
    rateLimiter.consume(req.ip)
      .then(() => {
        next();
      })
      .catch(() => {
        res.status(429).send('Too Many Requests');
      });
};

export {
    rateLimiterMiddleware,
    newStudioRateLimiter,
}
