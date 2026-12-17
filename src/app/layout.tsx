import type { Metadata } from "next";
import { Be_Vietnam_Pro, Lora } from "next/font/google";
import { SITE_CONFIG } from "@/data/cien-project-data";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

const siteUrl = SITE_CONFIG.defaultSiteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "GIA AN — Giải Pháp Thiết Kế Môi Trường Sống An Toàn Tại Nhà Cho Người Cao Tuổi | Nhóm CIEN (ĐH Văn Lang)",
  description:
    "Biến nỗi lo té ngã thành Bản đồ an toàn theo phòng & Thứ tự ưu tiên P1–P2–P3 chuẩn Điều dưỡng. Giám sát chuyên môn 100%, chi phí minh bạch từ 99.000đ. Đăng ký thí điểm miễn phí tại TP.HCM.",
  keywords: [
    "GIA AN",
    "Nhóm CIEN",
    "Khoa Điều Dưỡng Đại học Văn Lang",
    "phòng ngừa té ngã người cao tuổi",
    "thiết kế nhà an toàn cho người già",
    "bản đồ an toàn P1 P2 P3",
    "CDC STEADI Việt Nam",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: siteUrl,
    siteName: "Dự án GIA AN — Nhóm CIEN (ĐH Văn Lang)",
    title:
      "GIA AN — Gìn giữ sự tự chủ tuổi già từ chính mái nhà | Nhóm CIEN (ĐH Văn Lang)",
    description:
      "69,6% ca té ngã ở người cao tuổi xảy ra ngay tại nhà. Khám phá Bản đồ an toàn theo phòng & Hệ thống ưu tiên P1–P2–P3 chuẩn Điều dưỡng từ 99.000đ.",
    images: [
      {
        url: "/og-gia-an-zalo-share.jpg",
        width: 1200,
        height: 630,
        alt: "GIA AN — Giải Pháp Thiết Kế Môi Trường Sống An Toàn Tại Nhà Cho Người Cao Tuổi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "GIA AN — Giải Pháp Thiết Kế Môi Trường Sống An Toàn Tại Nhà Cho Người Cao Tuổi",
    description:
      "Bản đồ an toàn theo phòng & Thứ tự ưu tiên P1–P2–P3 chuẩn Điều dưỡng — Nhóm CIEN (Khoa Điều Dưỡng, ĐH Văn Lang).",
    images: ["/og-gia-an-zalo-share.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Project",
    name: "GIA AN — Giải Pháp Thiết Kế Môi Trường Sống An Toàn Tại Nhà Cho Người Cao Tuổi",
    description:
      "Dịch vụ tư vấn đánh giá và lập bản đồ ưu tiên P1–P2–P3 cải thiện môi trường sống an toàn tại nhà cho người cao tuổi dưới sự giám sát 100% của cố vấn Điều dưỡng.",
    url: siteUrl,
    location: {
      "@type": "Place",
      name: "TP. Hồ Chí Minh, Việt Nam",
    },
    parentOrganization: {
      "@type": "CollegeOrUniversity",
      name: "Trường Đại học Văn Lang - Khoa Điều Dưỡng",
    },
  };

  return (
    <html
      lang="vi"
      data-text-scale="normal"
      className={`${beVietnamPro.variable} ${lora.variable}`}
    >
      <body className="min-h-screen bg-bg-canvas text-ink-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
