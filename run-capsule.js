import { service } from "./server.js";
service(process.env.DB_PATH || "park.sqlite").listen(
  Number(
    process.env.ATO_ENDPOINT_BACKEND_HTTP_PORT ||
      process.env.PORT ||
      8080,
  ),
  process.env.HOST || "0.0.0.0",
);
