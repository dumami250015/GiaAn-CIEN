import type { Metadata } from "next";
import { Be_Vietnam_Pro, Lora } from "next/font/google";
import { SITE_CONFIG } from "@/data/cien-project-data";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

const siteUrl = SITE_CONFIG.defaultSiteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "GIA AN — Mái Ấm Bình Yên | Tư Vấn Nhà Ở An Toàn Cho Người Cao Tuổi TP.HCM",
  description:
    "Dịch vụ tư vấn cải tạo nhà phố an toàn, phòng ngừa té ngã cho người cao tuổi 60+ tại TP.HCM (Nhóm CIEN — Khoa Điều Dưỡng, ĐH Văn Lang). Đăng ký thí điểm miễn phí 15 hộ gia đình.",
  keywords: [
    "GIA AN",
    "Mái Ấm Bình Yên",
    "Nhóm CIEN",
    "Khoa Điều Dưỡng Đại học Văn Lang",
    "phòng ngừa té ngã người cao tuổi",
    "cải tạo nhà an toàn cho người già",
    "bản đồ an toàn P1 P2 P3",
    "thí điểm miễn phí 15 hộ TP.HCM",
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
      "GIA AN — Giữ trọn sự tự chủ của cha mẹ ngay trong mái nhà quen thuộc",
    description:
      "69,6% ca té ngã tuổi già xảy ra ngay tại nhà. Đăng ký 1 trong 15 suất thí điểm nhận Bản đồ an toàn P1–P2–P3 hoàn toàn miễn phí tại TP.HCM.",
    images: [
      {
        url: "/og-gia-an-zalo-share.jpg",
        width: 1200,
        height: 630,
        alt: "GIA AN — Tư vấn không gian sống an toàn tại nhà cho người cao tuổi (Nhóm CIEN, Khoa Điều Dưỡng ĐH Văn Lang)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "GIA AN — Mái Ấm Bình Yên | Không Gian Sống An Toàn Cho Người Cao Tuổi",
    description:
      "Đăng ký thí điểm miễn phí 15 hộ tại TP.HCM — Bản đồ an toàn theo phòng P1–P2–P3 (Nhóm CIEN, Khoa Điều Dưỡng ĐH Văn Lang).",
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
    name: "GIA AN — Mái Ấm Bình Yên",
    description:
      "Dịch vụ tư vấn đánh giá và lập Bản đồ ưu tiên P1–P2–P3 cải thiện không gian sống an toàn tại nhà cho người cao tuổi tại TP.HCM, khởi xướng bởi Nhóm CIEN — Khoa Điều Dưỡng, Trường Đại học Văn Lang.",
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
    <html lang="vi" className={`${beVietnamPro.variable} ${lora.variable}`}>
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
