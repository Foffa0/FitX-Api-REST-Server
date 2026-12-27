import { createHash, timingSafeEqual } from 'node:crypto';

const hash = (value) => createHash('sha256').update(value).digest();

// Rejects requests without the right X-API-Key header
const requireApiKey = (expectedKey) => {
    if (!expectedKey) {
        throw new Error('API key is not configured');
    }
    const expected = hash(expectedKey);

    return (req, res, next) => {
        // Compare hashes, because timingSafeEqual needs inputs of equal length
        if (!timingSafeEqual(hash(req.get('X-API-Key') ?? ''), expected)) {
            res.status(401);
            throw new Error('Invalid or missing API key');
        }
        next();
    };
};

export {
    requireApiKey,
}
