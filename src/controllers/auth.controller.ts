import { Hono } from "hono";
import { Customlogger } from "../utils/logger.ts";

export const auth = new Hono();

auth.get("/register", (c) => {
  Customlogger("Get Register", `requestId : ${c.get("requestId")}`);
  return c.json({
    status: "ok",
    requestId: c.get("requestId"),
  });
});
