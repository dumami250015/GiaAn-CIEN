import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

function run(cmd, inherit = true) {
  return execSync(cmd, {
    stdio: inherit ? "inherit" : "pipe",
    encoding: "utf8",
  });
}

function main() {
  console.log("1/5 Kiểm tra đăng nhập Vercel CLI (vercel@39.2.0)...");
  try {
    const user = run("npx --yes vercel@39.2.0 whoami", false).trim();
    console.log(`   ✓ Đã đăng nhập Vercel với tài khoản: ${user}`);
  } catch {
    console.log("   → Chưa đăng nhập Vercel. Mở luồng xác thực trình duyệt...");
    run("npx --yes vercel@39.2.0 login", true);
  }

  console.log("\n2/5 Deploy Production lần 1 để lấy Production Domain chính thức...");
  const deployOut = run("npx --yes vercel@39.2.0 deploy --prod --yes", false);
  const urls = deployOut.match(/https:\/\/[a-zA-Z0-9.-]+\.vercel\.app/g) || [];
  if (urls.length === 0) {
    throw new Error(`Không trích xuất được URL từ kết quả Vercel:\n${deployOut}`);
  }

  // Prefer shortest alias (production domain alias rather than deployment hash URL)
  const productionUrl = urls.sort((a, b) => a.length - b.length)[0];
  console.log(`   ✓ Đã khóa Production URL: ${productionUrl}`);

  console.log("\n3/5 Đồng bộ NEXT_PUBLIC_SITE_URL & tạo lại trọn bộ 3 Mã QR Website...");
  fs.writeFileSync(
    path.resolve(".env.production"),
    `NEXT_PUBLIC_SITE_URL=${productionUrl}\n`,
    "utf8"
  );

  execSync("node scripts/generate_website_qr.mjs", {
    stdio: "inherit",
    env: { ...process.env, NEXT_PUBLIC_SITE_URL: productionUrl },
  });
  run("node scripts/verify_qr_scannability.mjs", true);

  console.log("\n4/5 Build lại bản tĩnh đã nhúng URL thật & Bộ Mã QR chuẩn...");
  execSync("npm run build", {
    stdio: "inherit",
    env: { ...process.env, NEXT_PUBLIC_SITE_URL: productionUrl },
  });

  console.log("\n5/5 Đẩy bản hoàn thiện cuối cùng lên Vercel Production...");
  run("npx --yes vercel@39.2.0 deploy --prod --yes", true);

  console.log("\n====================================================");
  console.log(`🎉 HOÀN TẤT! Link truy cập chính thức: ${productionUrl}`);
  console.log(`📱 Trang trình chiếu QR hội trường:    ${productionUrl}/qr`);
  console.log("📂 Bộ file QR in ấn đã sẵn sàng tại:   public/qr/");
  console.log("====================================================");
}

main();
