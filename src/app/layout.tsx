import type { Metadata } from "next";
import { Be_Vietnam_Pro, Newsreader } from "next/font/google";
import { SITE_CONFIG } from "@/data/cien-project-data";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin", "vietnamese"],
  weight: "variable",
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

const siteUrl = SITE_CONFIG.defaultSiteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "GIA AN — Mái Ấm Bình Yên | Thiết Kế Môi Trường Sống An Toàn Tại Nhà Cho Người Cao Tuổi",
  description:
    "Tư vấn đánh giá và lập Bản đồ an toàn theo phòng & Thứ tự ưu tiên P1–P2–P3 chuẩn Điều dưỡng cho người cao tuổi (Nhóm CIEN – Khoa Điều Dưỡng, ĐH Văn Lang). Giám sát chuyên môn 100%, giữ trọn thẩm mỹ mái ấm.",
  keywords: [
    "GIA AN",
    "Mái Ấm Bình Yên",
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
    siteName: "GIA AN — Mái Ấm Bình Yên (Nhóm CIEN • ĐH Văn Lang)",
    title:
      "GIA AN — Gìn giữ sự tự chủ tuổi già từ chính mái nhà quen thuộc",
    description:
      "69,6% ca té ngã ở người cao tuổi xảy ra ngay tại nhà. Khám phá Bản đồ an toàn theo phòng & Thứ tự ưu tiên P1–P2–P3 chuẩn Điều dưỡng.",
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
      "GIA AN — Mái Ấm Bình Yên | An Toàn Không Gian Sống Cho Người Cao Tuổi",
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
      className={`${beVietnamPro.variable} ${newsreader.variable}`}
    >
      <body className="min-h-screen bg-bg-canvas text-ink-primary antialiased selection:bg-brand-primary/15 selection:text-brand-primary">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
