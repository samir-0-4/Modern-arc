import http from "node:http";
import { spawn } from "node:child_process";

const WEBHOOK_PORT = 4199;
const NEXT_PORT = 3100;

const receivedPayloads = [];

const webhookServer = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/submissions") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(receivedPayloads));
    return;
  }

  if (req.method === "POST" && req.url === "/webhook") {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
    });
    req.on("end", () => {
      try {
        const parsed = JSON.parse(raw);
        if (parsed?.enquiry?.companyName === "__FORCE_DELIVERY_ERROR__") {
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ ok: false }));
          return;
        }
        receivedPayloads.push(parsed);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: true }));
      } catch {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: false }));
      }
    });
    return;
  }

  res.writeHead(404);
  res.end();
});

webhookServer.listen(WEBHOOK_PORT, "127.0.0.1", () => {
  const child = spawn(
    "npx",
    ["next", "dev", "--turbopack", "--port", String(NEXT_PORT), "--hostname", "127.0.0.1"],
    {
      stdio: "inherit",
      env: {
        ...process.env,
        NEXT_PUBLIC_PREVIEW_MODE: "true",
        NEXT_PUBLIC_CONTACT_PHONE: "+971 4 000 0000",
        NEXT_PUBLIC_WHATSAPP_NUMBER: "+971500000000",
        NEXT_PUBLIC_CONTACT_EMAIL: "enquiries@modern-arc.example",
        NEXT_PUBLIC_OFFICE_ADDRESS: "Industrial District Operations Office",
        NEXT_PUBLIC_OFFICE_LOCATION: "Test Environment",
        ENQUIRY_WEBHOOK_URL: `http://127.0.0.1:${WEBHOOK_PORT}/webhook`,
      },
    },
  );

  const shutdown = () => {
    child.kill("SIGTERM");
    webhookServer.close();
    process.exit(0);
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
  child.on("exit", (code) => {
    webhookServer.close();
    process.exit(code ?? 0);
  });
});
