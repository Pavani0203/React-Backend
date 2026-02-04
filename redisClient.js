// redisClient.js
import { createClient } from "redis";

// Replace with your actual Redis URL
const REDIS_URL = "redis://127.0.0.1:6379"; // or "redis://:password@hostname:6379"

const redisClient = createClient({
  url: REDIS_URL,
});

redisClient.on("error", (err) => console.error("Redis Error:", err));
redisClient.on("connect", () => console.log("Redis connected"));

(async () => {
  await redisClient.connect();
})();

export default redisClient;
