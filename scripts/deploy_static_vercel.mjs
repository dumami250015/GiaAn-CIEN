// Deploy GIA AN website lên Vercel dưới dạng static site (build cục bộ -> upload thư mục out/).
// Lý do: build trên server Vercel lỗi tải Google Fonts, còn `vercel build` trên Windows lỗi symlink EPERM.
// Cách dùng: npm run deploy:live
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const SITE_URL = "https://gia-an-cien.vercel.app";
const env = { ...process.env, NEXT_PUBLIC_SITE_URL: SITE_URL, PYTHONIOENCODING: "utf-8" };
const run = (cmd, cwd = process.cwd()) => execSync(cmd, { stdio: "inherit", env, cwd });

console.log("1/4 Tạo & kiểm tra bộ mã QR Website...");
run("node scripts/generate_website_qr.mjs");
run("node scripts/verify_qr_scannability.mjs");

console.log("\n2/4 Build bản tĩnh (out/)...");
run("npx next build");

console.log("\n3/4 Chuẩn bị cấu hình deploy tĩnh trong out/...");
const outDir = path.resolve("out");
const cfg = JSON.parse(fs.readFileSync("vercel.json", "utf8"));
Object.assign(cfg, { framework: null, buildCommand: "", installCommand: "", outputDirectory: "." });
fs.writeFileSync(path.join(outDir, "vercel.json"), JSON.stringify(cfg, null, 2));
fs.mkdirSync(path.join(outDir, ".vercel"), { recursive: true });
fs.copyFileSync(path.resolve(".vercel/project.json"), path.join(outDir, ".vercel/project.json"));

console.log("\n4/4 Deploy Production lên Vercel...");
run("npx --yes vercel@latest deploy --prod --yes", outDir);

console.log(`\n🎉 HOÀN TẤT! Website: ${SITE_URL}  |  Trang QR: ${SITE_URL}/qr`);
