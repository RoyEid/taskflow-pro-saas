import ApiError from "../utils/ApiError.js";

// In-memory stores for rate limits
const messageStore = new Map();
const actionStore = new Map();

const ONE_DAY_MS = 24 * 60 * 60 * 1000;
const ONE_HOUR_MS = 60 * 60 * 1000;

const getDailyMessageLimit = () => {
    if (process.env.AI_DAILY_MESSAGE_LIMIT) {
        return parseInt(process.env.AI_DAILY_MESSAGE_LIMIT, 10) || 20;
    }
    return process.env.NODE_ENV === "development" ? 100 : 20;
};

const getHourlyActionLimit = () => {
    if (process.env.AI_HOURLY_ACTION_LIMIT) {
        return parseInt(process.env.AI_HOURLY_ACTION_LIMIT, 10) || 5;
    }
    return process.env.NODE_ENV === "development" ? 20 : 5;
};

export const assistantMessageRateLimiter = (req, res, next) => {
    if (!req.user || !req.user._id) {
        return next(new ApiError(401, "Not authorized, user missing"));
    }

    const userId = String(req.user._id);
    const now = Date.now();
    const limit = getDailyMessageLimit();

    let userRecord = messageStore.get(userId);

    if (!userRecord) {
        userRecord = { count: 0, windowStart: now };
        messageStore.set(userId, userRecord);
    }

    // Reset window if 24 hours have passed
    if (now - userRecord.windowStart > ONE_DAY_MS) {
        userRecord.count = 0;
        userRecord.windowStart = now;
    }

    if (userRecord.count >= limit) {
        const retryAfter = Math.ceil(((userRecord.windowStart + ONE_DAY_MS) - now) / 1000);
        console.warn(`Rate limit reached: User ${userId} requested AI assistant message (${userRecord.count}/${limit} limit)`);
        return res.status(429).json({
            success: false,
            message: "AI Assistant limit reached. Please try again later.",
            retryAfter,
        });
    }

    userRecord.count += 1;
    next();
};

export const confirmedActionRateLimiter = (req, res, next) => {
    if (!req.user || !req.user._id) {
        return next(new ApiError(401, "Not authorized, user missing"));
    }

    const userId = String(req.user._id);
    const now = Date.now();
    const limit = getHourlyActionLimit();

    let userRecord = actionStore.get(userId);

    if (!userRecord) {
        userRecord = { count: 0, windowStart: now };
        actionStore.set(userId, userRecord);
    }

    // Reset window if 1 hour has passed
    if (now - userRecord.windowStart > ONE_HOUR_MS) {
        userRecord.count = 0;
        userRecord.windowStart = now;
    }

    if (userRecord.count >= limit) {
        const retryAfter = Math.ceil(((userRecord.windowStart + ONE_HOUR_MS) - now) / 1000);
        console.warn(`Rate limit reached: User ${userId} attempted confirmed AI action (${userRecord.count}/${limit} limit)`);
        return res.status(429).json({
            success: false,
            message: "AI Assistant limit reached. Please try again later.",
            retryAfter,
        });
    }

    userRecord.count += 1;
    next();
};

const attemptStore = new Map();

const ATTEMPT_WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;

/*
 * Allows 10 attempts in 15 minutes for each path and email address.
 *
 * The email is the key and not the network address, because the backend runs
 * behind a proxy and would see the same address for every visitor.
 */
const createAttemptLimiter = ({ countSuccess }) => (req, res, next) => {
    const now = Date.now();
    const email = String(req.body?.email || "").trim().toLowerCase().slice(0, 254);
    const key = `${req.path}|${email || req.ip}`;

    let record = attemptStore.get(key);

    if (!record || now - record.windowStart > ATTEMPT_WINDOW_MS) {
        record = { count: 0, windowStart: now };
        attemptStore.set(key, record);
    }

    if (record.count >= MAX_ATTEMPTS) {
        const retryAfter = Math.ceil((record.windowStart + ATTEMPT_WINDOW_MS - now) / 1000);
        res.set("Retry-After", String(retryAfter));
        return res.status(429).json({
            success: false,
            message: "Too many attempts. Please try again in 15 minutes.",
            retryAfter,
        });
    }

    record.count += 1;

    if (!countSuccess) {
        res.on("finish", () => {
            if (res.statusCode < 400) attemptStore.delete(key);
        });
    }

    // Forget old records, so the store cannot grow without a limit.
    if (attemptStore.size > 5000) {
        for (const [storedKey, stored] of attemptStore) {
            if (now - stored.windowStart > ATTEMPT_WINDOW_MS) attemptStore.delete(storedKey);
        }
    }

    next();
};

// Wrong passwords and wrong codes. A correct one clears the counter.
export const signInLimiter = createAttemptLimiter({ countSuccess: false });

// Requests that send an email with a new code.
export const emailCodeLimiter = createAttemptLimiter({ countSuccess: true });
