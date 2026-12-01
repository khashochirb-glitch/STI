import "dotenv/config";
import express from "express";
import { createClient } from "@supabase/supabase-js";

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok", supabaseConfigured: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) });
});

app.post("/api/test-drive", async (request, response) => {
  const { name, email, phone } = request.body ?? {};

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof phone !== "string" ||
    !name.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !phone.trim() ||
    name.length > 100 ||
    email.length > 254 ||
    phone.length > 30
  ) {
    response.status(400).json({ error: "Нэр, зөв и-мэйл болон утасны дугаараа шалгана уу." });
    return;
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) {
    response.status(503).json({ error: "Хүсэлт бүртгэх үйлчилгээ түр тохируулагдаагүй байна." });
    return;
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { error } = await supabase.from("test_drive_requests").insert({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
  });

  if (error) {
    console.error("Could not save test-drive request:", error.message);
    response.status(500).json({ error: "Хүсэлтийг хадгалахад алдаа гарлаа. Дахин оролдоно уу." });
    return;
  }

  response.status(201).json({ ok: true });
});

app.listen(port, () => {
  console.log(`AURORA API listening on http://localhost:${port}`);
});
