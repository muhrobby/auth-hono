import { Hono } from "hono";
import { env } from "hono/adapter";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { requestId } from "hono/request-id";
import { auth } from "./controllers/auth.controller.ts";
import { Customlogger } from "./utils/logger.ts";

export const app = new Hono();

app.use(
  "*",
  cors({
    origin: process.env.CORS_ORIGIN || "http:localhost:3001",
    credentials: true,
  })
);

app.use(logger(Customlogger));
app.use("*", requestId());

app.route("/v1", auth);
