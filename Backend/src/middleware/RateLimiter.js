import rateLimit from "express-rate-limit";

const requestLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    max: 10,
    message: "Request terlalu banyak, mohon coba lagi nanti"
});

export default requestLimiter;