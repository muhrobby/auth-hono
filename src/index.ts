import { serve } from "@hono/node-server";
import { app } from "./app.ts";
import "dotenv/config";

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

const PORT = Number(process.env.PORT) || 5000;

serve(
  {
    fetch: app.fetch,
    port: PORT,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  }
);
