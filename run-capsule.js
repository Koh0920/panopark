import { service } from "./server.js";
service(process.env.DB_PATH || "park.sqlite").listen(8080, "0.0.0.0");
