# KẾ HOẠCH PHÁT TRIỂN WEBSITE TRUYỀN THÔNG DỰ ÁN GIA AN (NHÓM CIEN)

> **Dự án:** **GIA AN** — Giải Pháp Thiết Kế Môi Trường Sống An Toàn Tại Nhà Cho Người Cao Tuổi  
> **Đơn vị thực hiện:** **Nhóm CIEN** — Khoa Điều Dưỡng, Trường Đại học Văn Lang (TP. Hồ Chí Minh, ngày 19/12/2026)  
> **Tài liệu nguồn:** `Nhom CIEN du an  final.pdf` (32 slides thuyết trình dự án)  
> **Mục đích tài liệu:** Bản thiết kế kiến trúc kỹ thuật, hệ thống nhận diện thị giác (Design System), biên tập nội dung mở rộng (100% dữ liệu từ 32 slides được diễn giải sâu sắc cho độc giả web), đặc tả hiệu ứng tương tác (Motion & UX) và lộ trình lập trình chi tiết từ A–Z cho Developer.

---

## MỤC LỤC

1. [Tổng Quan Dự Án & Chiến Lược Truyền Thông Website](#1-tổng-quan-dự-án--chiến-lược-truyền-thông-website)
2. [Kiến Trúc Công Nghệ Đề Xuất (Modern Tech Stack)](#2-kiến-trúc-công-nghệ-đề-xuất-modern-tech-stack)
3. [Hệ Thống Thiết Kế & Ngôn Ngữ Thị Giác ("Warm Clinical Sanctuary")](#3-hệ-thống-thiết-kế--ngôn-ngữ-thị-giác-warm-clinical-sanctuary)
4. [Chiến Lược Hình Ảnh: Trích Xuất Tài Nguyên Gốc & Tạo Ảnh AI Mới](#4-chiến-lược-hình-ảnh-trích-xuất-tài-nguyên-gốc--tạo-ảnh-ai-mới)
5. [Ma Trận Đối Chiếu 100% Nội Dung: 32 Slides → 12 Sections Website](#5-ma-trận-đối-chiếu-100-nội-dung-32-slides--12-sections-website)
6. [Đặc Tả Chi Tiết 12 Sections: Bố Cục, Nội Dung Mở Rộng & Component](#6-đặc-tả-chi-tiết-12-sections-bố-cục-nội-dung-mở-rộng--component)
7. [Hệ Thống Hiệu Ứng, Chuyển Động & Micro-Interactions](#7-hệ-thống-hiệu-ứng-chuyển-động--micro-interactions)
8. [Kiến Trúc Dữ Liệu TypeScript & Tổ Chức Thư Mục Mã Nguồn](#8-kiến-trúc-dữ-liệu-typescript--tổ-chức-thư-mục-mã-nguồn)
9. [Chiến Lược Hosting, Link Truy Cập Cụ Thể & Hệ Thống Tạo Mã QR Truy Cập Website](#9-chiến-lược-hosting-link-truy-cập-cụ-thể--hệ-thống-tạo-mã-qr-truy-cập-website)
10. [Lộ Trình Triển Khai Kỹ Thuật (7 Pha) & Checklist Nghiệm Thu](#10-lộ-trình-triển-khai-kỹ-thuật-7-pha--checklist-nghiệm-thu)

---

## 1. TỔNG QUAN DỰ ÁN & CHIẾN LƯỢC TRUYỀN THÔNG WEBSITE

### 1.1. Bản sắc cốt lõi của dự án GIA AN (Nhóm CIEN)
**GIA AN** (*Gia*: Gia đình, mái nhà; *An*: An toàn, bình an, an tâm) là dự án khởi nghiệp xã hội & chăm sóc sức khỏe dự phòng do **Nhóm CIEN** (sinh viên **Khoa Điều Dưỡng – Trường Đại học Văn Lang**) khởi xướng dưới sự giám sát chuyên môn 100% của cố vấn Điều dưỡng.

Khác với các dịch vụ bán thiết bị hay chăm sóc sau tai nạn, GIA AN giải quyết bài toán tận gốc: **phòng ngừa té ngã cho người cao tuổi (≥60 tuổi) ngay từ không gian sống quen thuộc**, biến nỗi bối rối *"không biết bắt đầu sửa từ đâu"* của các gia đình thành **Bản đồ an toàn theo từng phòng** và **Danh sách hành động theo thứ tự ưu tiên P1–P2–P3** cá thể hóa theo điều kiện từng hộ.

> **Tinh thần chủ đạo xuyên suốt toàn trang web (Slide 31):**  
> *“Chúng tôi không bán nỗi sợ té ngã — chúng tôi trao lại sự tự chủ cho tuổi già và sự bình an cho cả gia đình.”*  
> *Nhà an toàn – Gia đình an tâm • Khởi đầu từ trái tim người Điều dưỡng.*

### 1.2. Tại sao cần tái cấu trúc từ Slide thuyết trình sang Website truyền thông?
Slide thuyết trình (`32 trang`) được thiết kế để nhóm trình bày trực tiếp trước hội đồng trong thời gian ngắn nên câu chữ cô đọng dạng gạch đầu dòng. Khi người dùng truy cập một mình vào Website (không có người thuyết trình đứng cạnh), trang web phải giải quyết **3 bài toán nâng cấp**:

1. **Chuyển hóa từ "Gạch đầu dòng tóm tắt" sang "Kể chuyện có chiều sâu & Dễ hiểu" (Editorial Storytelling):**
   - Giải thích rõ *vì sao* nhà tắm, cầu thang nhà phố lại nguy hiểm; *P1–P2–P3 cụ thể trông như thế nào*; *3 câu hỏi sàng lọc CDC STEADI được ứng dụng trong phạm vi nào*; *vì sao dịch vụ tư vấn Điều dưỡng độc lập giúp gia đình tiết kiệm và khách quan hơn tự mua đồ rời rạc*.
2. **Nâng cấp toàn diện thẩm mỹ thị giác:**
   - Slide gốc sử dụng template PowerPoint đa sắc (hồng neon, tím đậm, cam gắt, xanh dương, xanh lá xuất hiện cùng lúc) và một số icon bitmap độ phân giải thấp (`20×20px`), dễ tạo cảm giác rời rạc khi đưa lên web.
   - Website sẽ tái thiết kế theo phong cách **"Warm Clinical Sanctuary" (Tổ Ấm An Lành × Chuẩn Mực Điều Dưỡng)**: ấm áp, nhân văn, sang trọng, sạch sẽ, độ tương phản cao, tạo niềm tin y đức ngay từ 3 giây đầu tiên.
3. **Phục vụ đồng thời 3 nhóm đối tượng độc giả trên một luồng trải nghiệm mạch lạc:**

| Nhóm độc giả mục tiêu | Nhu cầu chính trên Website | Khu vực & Tính năng trọng tâm phục vụ |
| :--- | :--- | :--- |
| **1. Gia đình có người cao tuổi**<br>*(Con cháu tìm hiểu 68,8% qua Zalo/MXH; Người chi trả 66,7%; Người cao tuổi ≥60 tuổi cùng chọn)* | Hiểu nguy cơ trong nhà mình, xem thử báo cáo mẫu có dễ áp dụng không, kiểm tra giá minh bạch, quét QR hoặc đăng ký thí điểm miễn phí. | Hero nhân văn, Mô hình tương tác 4 khu vực nhà phố, Bản xem trước Hồ sơ P1–P2–P3 mẫu, Mã QR khảo sát 3 phút, Bảng giá 99k/199k/299k, Chế độ chữ lớn `A+` cho Ông Bà. |
| **2. Nhà đầu tư, Quỹ ươm tạo & Hội đồng học thuật** | Đánh giá tính cấp thiết thị trường, cơ sở khoa học, tính khả thi pháp lý, lợi thế cạnh tranh, hiệu quả đơn vị (Unit Economics) và dự phóng 3 năm. | Bằng chứng khoa học (IJERPH 2021, Cochrane 2023), Dữ liệu khảo sát $N=16$, Ma trận Đại dương xanh, Khung pháp lý 2023, Dashboard Tài chính & Lộ trình 6 tháng / 3 năm. |
| **3. Cố vấn Điều dưỡng & Đối tác chiến lược**<br>*(Cửa hàng thiết bị, Đội thi công, CLB Người cao tuổi, Viện dưỡng lão)* | Hiểu ranh giới chuyên môn, nguyên tắc minh bạch hoa hồng (5–10% công khai 100%) và cơ hội hợp tác phân phối B2C/B2B. | Quy chế giám sát chuyên môn 100%, Chiến lược biến đối thủ gián tiếp thành đối tác phân phối, Lộ trình B2B, Form kết nối đồng hành. |

---

## 2. KIẾN TRÚC CÔNG NGHỆ ĐỀ XUẤT (MODERN TECH STACK)

Để trang web đạt tốc độ tải tức thì (< 1.0s LCP), chuẩn SEO tối đa khi chia sẻ qua **Zalo / Facebook** (kênh tìm kiếm chính của 68,8% khách hàng mục tiêu), hiệu ứng mượt 60fps và mã nguồn sạch sẽ, dễ mở rộng thêm trang biểu mẫu đánh giá trực tuyến về sau, sử dụng bộ Tech Stack hiện đại và tối ưu nhất:

### 2.1. Bảng lựa chọn công nghệ

| Tầng công nghệ | Lựa chọn tối ưu | Phiên bản kiểm chứng thực tế | Lý do kỹ thuật & Lưu ý tương thích quan trọng |
| :--- | :--- | :--- | :--- |
| **Core Framework** | **Next.js (App Router, Static Export)** | `15.5.31` (`output: "export"`) | Bản vá bảo mật ổn định mới nhất của nhánh 15 (vá lỗi `CVE-2025-66478`), tương thích đồng thời từ `Node.js >= 18.18.0` đến `Node 20/22+`; xuất gói tĩnh `out/` tải tức thì và không phụ thuộc runtime máy chủ. |
| **UI Library & Language** | **React + TypeScript** | React `19.0.0`, TS `^5.7.3` (`strict: true`) | Type-safe 100% cho toàn bộ số liệu khảo sát, bảng tài chính và cấu trúc nội dung; tránh sai sót số liệu y khoa/tài chính. |
| **Styling Engine** | **Tailwind CSS v4** | `4.0.9` + `@tailwindcss/postcss@4.0.9` | Quản lý Design Tokens CSS-first qua `@theme`. **Lưu ý thực chiến trên Windows / Node 18.18:** Ghim chính xác `4.0.9` và khai báo `@tailwindcss/oxide-win32-x64-msvc: 4.0.9` trong `optionalDependencies` (tránh lên `4.3+` đòi `Node >= 20`, đồng thời giữ `optionalDependencies` để máy chủ Linux của Vercel bỏ qua gói win32 an toàn). |
| **Accessible UI Primitives** | **Radix UI Primitives** *(chuẩn shadcn/ui)* | `@radix-ui/react-dialog`, `tabs`, `accordion`, `tooltip` | Đảm bảo hộp thoại Modal QR, chuyển Tab và đóng/mở bằng bàn phím (`Esc`, Focus Trap) đạt chuẩn trợ năng ARIA/WCAG 2.2. |
| **Animation & Scrollytelling** | **Motion** *(Framer Motion)* | `^12.4.7` (`motion/react`) | Hỗ trợ `layoutId` chuyển phòng mượt mà, `whileInView` (`amount: 0.05`) không bị mờ thẻ khi cuộn nhanh, tự động giảm chuyển động khi bật `useReducedMotion()` hoặc chế độ chữ lớn `A+`. |
| **Data Visualization** | **Recharts + Custom Animated SVG** | `^2.15.1` (tương thích chính thức React 19) | Vẽ mượt mà 5 biểu đồ dữ liệu của dự án (Donut `69,6%`, Thanh ngang khảo sát $N=16$, Cột kép WTP `199k & 299k`, Phân bổ ngân sách `3.000.000đ`, Dự phóng tài chính 3 năm `+26,16 tr`). |
| **Iconography** | **Lucide React** | `^0.475.0` | Thay thế triệt để các icon bitmap vỡ nét (`20×20px`) trong slide gốc bằng hệ vector sắc nét đồng nhất. |
| **Form & Validation** | **React Hook Form + Zod** | RHF `^7.54.2`, Zod `^3.24.2` | Xử lý biểu mẫu kép "Gia đình đăng ký thí điểm 15 hộ" & "Nhà đầu tư / Cố vấn / Đối tác" kèm checkbox đồng thuận Nghị định 13/2023/NĐ-CP. |
| **QR Generation & Verification** | **`qrcode` + `qrcode.react` + `jsqr` + `jpeg-js`** | `qrcode ^1.5.4`, `qrcode.react ^4.2.0`, `jsqr ^1.4.0` | Giải mã URL gốc từ ảnh QR Slide 14 (`https://q.me-qr.com/du5a4bju`), xuất bộ 3 ấn phẩm QR truy cập Website (`SVG`, `PNG 2048px`, `Thẻ QR 1200×1500`) và tự động quét kiểm định lại bằng `jsQR`. |
| **Hosting & CLI Deployment** | **Vercel Production Edge** *(Dự phòng: Cloudflare Pages)* | `vercel@39.2.0` CLI (`Node >= 16`) | Host miễn phí `0đ`, HTTPS tự động. **Lưu ý CLI:** Sử dụng `npx vercel@39.2.0 --prod` nếu máy local chạy Node 18 (vì `vercel@69+` yêu cầu `Node >= 22`). |

### 2.2. Sơ đồ kiến trúc luồng trang (Page Architecture Flow)

```mermaid
flowchart TD
    Visitor["Khách truy cập (Zalo / QR Tờ rơi / Nhà đầu tư / Hội đồng)"] --> Nav["Smart Sticky Header (Logo GIA AN × VLU + Chế độ Chữ lớn A/A+ + CTA Quét QR)"]
    Nav --> S1["01. Hero & Ý nghĩa Dự án (Slides 1, 2, 31)"]
    S1 --> S2["02. Bằng chứng Khoa học & Thực trạng Đô thị (Slides 4, 5, 6)"]
    S2 --> S3["03. Mô hình Nhà phố Tương tác: 4 Khu vực Nguy cơ (Slide 7)"]
    S3 --> S4["04. Nỗi đau, Rào cản Khảo sát N=16 & 3 Vai trò Khách hàng (Slides 8, 9, 10)"]
    S4 --> S5["05. Giải pháp GIA AN: Quy trình 4 Bước & Mã QR Thông minh (Slides 11, 12, 13, 14)"]
    S5 --> S6["06. Hồ sơ Bàn giao Mẫu: Bản đồ An toàn & Ưu tiên P1–P2–P3 (Slides 13, 15)"]
    S6 --> S7["07. Định vị Đại dương xanh & Chiến lược Đối tác (Slides 16, 17)"]
    S7 --> S8["08. Giám sát Chuyên môn Điều dưỡng 100% & Khung Pháp lý (Slides 18, 19)"]
    S8 --> S9["09. 3 Gói Dịch vụ (99k/199k/299k) & Dữ liệu Sẵn sàng Chi trả (Slides 20, 21, 22)"]
    S9 --> S10["10. Kế hoạch Thí điểm 15 Hộ TP.HCM, Lộ trình 6 Tháng & 3 Giai đoạn (Slides 3, 24, 25, 26)"]
    S10 --> S11["11. Bức tranh Tài chính, Hòa vốn 39 Đơn & Mời Nhà đầu tư Đồng hành (Slides 23, 27, 28, 30)"]
    S11 --> S12["12. Đội ngũ CIEN, Quản trị Chất lượng & Tuyên ngôn Kết nối (Slides 29, 31, 32)"]
    S12 --> Footer["Footer Học thuật & Pháp lý (VLU Khoa Điều Dưỡng + Disclaimer Y khoa & NĐ 13/2023)"]
```

---

## 3. HỆ THỐNG THIẾT KẾ & NGÔN NGỮ THỊ GIÁC ("WARM CLINICAL SANCTUARY")

### 3.1. Triết lý thẩm mỹ: Tổ Ấm Ấm Áp × Chuẩn Mực Điều Dưỡng
- **Không dùng nền trắng lạnh bệnh viện (`#FFFFFF` toàn trang) hay nền tím xanh công nghệ lạnh lẽo:** Sử dụng nền **Kem Ngà Ấm (Warm Alabaster `#FAF8F5`)** gợi cảm giác nắng sớm hiền hòa trong ngôi nhà Việt.
- **Không lạm dụng cầu vồng 6–7 màu neon cùng lúc như slide PowerPoint:** Chắt lọc thành cặp màu chủ đạo **Xanh Ngọc Điều Dưỡng (Deep Nursing Teal)** đại diện cho y đức, sự an tâm, chuẩn mực khoa học và **Cam Đất Tổ Ấm (Warm Hearth Terracotta)** đại diện cho tình thân gia đình, mái ngói Việt Nam (đồng thời giao thoa tinh tế với sắc Đỏ Văn Lang ở phần huy hiệu trường).
- **Hệ màu phân tầng P1–P2–P3 rõ ràng, có ngữ nghĩa:** Chỉ dành riêng bộ 3 màu Đỏ San Hô (`P1`), Vàng Hổ Phách (`P2`), Xanh Lá Sage (`P3`) cho hệ thống ưu tiên cải thiện không gian để người xem nhận diện tức thì.

### 3.2. Bảng mã màu chuẩn (Color Tokens — Tailwind CSS v4 `@theme`)

```css
@theme {
  /* 1. Surfaces & Backgrounds (Nền ấm dịu mắt cho cả người cao tuổi) */
  --color-bg-canvas: #FAF8F5;        /* Nền chính toàn trang - Kem ngà ấm */
  --color-bg-subtle: #F2ECE4;        /* Nền xen kẽ các section - Cát mịn */
  --color-bg-card: #FFFFFF;          /* Nền thẻ nội dung nổi */
  --color-bg-dark: #132A2E;          /* Nền section nhấn mạnh (Tuyên ngôn / Investor CTA) */

  /* 2. Brand Colors (Màu thương hiệu GIA AN × CIEN) */
  --color-brand-primary: #0F6E66;    /* Deep Nursing Teal - Chủ đạo chuyên môn Điều dưỡng */
  --color-brand-primary-hover: #0B544E;
  --color-brand-primary-soft: #E6F4F2;
  --color-brand-accent: #C85A32;     /* Warm Hearth Terracotta - Hơi ấm mái nhà & CTA phụ */
  --color-brand-accent-soft: #FDF0EA;
  --color-vlu-crimson: #A61C3C;      /* Sắc đỏ học thuật Trường ĐH Văn Lang (dùng cho Badge học thuật) */

  /* 3. Priority System P1 - P2 - P3 (Chỉ dùng cho Bản đồ an toàn & Mức ưu tiên) */
  --color-p1-fg: #C53030;            /* P1: Ưu tiên xử lý sớm - Đỏ san hô trầm (không chói) */
  --color-p1-bg: #FFF0F0;
  --color-p1-border: #F8B4B4;

  --color-p2-fg: #B76E12;            /* P2: Cần cải thiện tiếp theo - Hổ phách ấm */
  --color-p2-bg: #FEF7EC;
  --color-p2-border: #F6D59E;

  --color-p3-fg: #18795B;            /* P3: Lên kế hoạch tối ưu - Xanh ngọc lá */
  --color-p3-bg: #ECF8F4;
  --color-p3-border: #A4DFCE;

  /* 4. Typography & Borders (Độ tương phản chuẩn WCAG AAA/AA+) */
  --color-ink-primary: #18222F;      /* Chữ tiêu đề & nội dung chính (Contrast > 13:1 trên nền sáng) */
  --color-ink-secondary: #435060;    /* Chữ diễn giải chi tiết (Contrast > 7.5:1) */
  --color-ink-muted: #687588;        /* Chú thích nguồn khoa học, footnote (Contrast > 4.6:1) */
  --color-border-warm: #E6DFD5;      /* Viền thẻ thanh mảnh, tinh tế */
}
```

### 3.3. Hệ thống Typography (Tối ưu tuyệt đối dấu Tiếng Việt & Người lớn tuổi)
1. **Font Tiêu đề cảm xúc & Trích dẫn nhân văn (`--font-serif`):** **`Lora`** (Google Fonts, subset `vietnamese`, weights `500, 600, 700`, italic `500`).
   - *Lý do:* Dấu tiếng Việt (`ự`, `ử`, `ẫ`, `ệ`) của `Lora` cực kỳ thanh thoát, mang hơi thở tạp chí nhân văn cao cấp, dùng cho tên thông điệp, lời trích dẫn và tiêu đề lớn.
2. **Font Giao diện, Tiêu đề mục & Nội dung chính (`--font-sans`):** **`Be Vietnam Pro`** (Google Fonts, subset `vietnamese`, weights `400, 500, 600, 700`).
   - *Lý do:* Được thiết kế chuyên biệt cho cấu trúc âm tiết và dấu thanh tiếng Việt; mặt chữ mở rộng, cực kỳ dễ đọc trên cả màn hình điện thoại nhỏ lẫn mắt người lớn tuổi.
3. **Quy chuẩn hiển thị số liệu (`tabular-nums`):** Bắt buộc bật `font-variant-numeric: tabular-nums` cho mọi con số thống kê (`69,6%`, `199.000đ`, `+26,16 tr`, `3.000.000đ`) để các cột số và hiệu ứng đếm số thẳng hàng tuyệt đối.
4. **Tính năng UX đột phá đúng tinh thần dự án — Nút "Chế độ chữ lớn cho Ông Bà (`A` / `A+`)":**
   - Đặt trên thanh Header cố định. Khi bật `A+`, thuộc tính `html[data-text-scale="senior"]` tăng `font-size` gốc từ `16px` lên `18.5px` và tăng `line-height` lên `1.75`, giúp người cao tuổi (≥60 tuổi — nhóm "Người hưởng lợi" ở Slide 10) tự đọc kế hoạch cải thiện ngôi nhà cùng con cháu một cách thoải mái nhất.

### 3.4. Quy chuẩn Bố cục, Bo góc & Độ nổi (Spatial System)
- **Container tối đa:** `max-w-7xl` (`1280px`), padding ngang `px-4 sm:px-6 lg:px-8`.
- **Nhịp thở giữa các Section:** `py-20 lg:py-28` tạo không gian thoáng đãng, sang trọng, không nhồi nhét.
- **Thẻ nội dung (Card):** `rounded-2xl` (`16px`) hoặc `rounded-3xl` (`24px`), viền `1px solid var(--color-border-warm)`, bóng đổ ấm nhẹ `0 12px 32px -12px rgba(24, 34, 47, 0.06)`.

---

## 4. CHIẾN LƯỢC HÌNH ẢNH: TRÍCH XUẤT TÀI NGUYÊN GỐC & TẠO ẢNH AI MỚI

Website kết hợp **tài nguyên định danh thật 100% từ file PDF gốc** (để giữ tính xác thực học thuật và mã QR thật của nhóm) với **bộ ảnh/minh họa tạo mới đồng bộ ánh sáng & kiến trúc Việt Nam** (thay thế hoàn toàn các ảnh ghép nhỏ hoặc vỡ nét trong slide).

### 4.1. Tài nguyên gốc bắt buộc trích xuất từ `Nhom CIEN du an  final.pdf`
Developer chạy script Python dưới đây (sử dụng `PyMuPDF / fitz`) một lần duy nhất ở bước khởi tạo để trích xuất nguyên bản 3 tài nguyên gốc chất lượng cao từ PDF vào `public/images/original/`:

| Mã XREF trong PDF | Trang Slide | Kích thước gốc | Tên file đích chuẩn hóa | Lưu ý kỹ thuật & Mục đích sử dụng trên Web |
| :---: | :---: | :---: | :--- | :--- |
| `xref = 7` | Slide 1 | `759 × 146 px` | `public/images/original/vlu-nursing-logo.png` | Logo chính thức **Trường Đại học Văn Lang \| Khoa Điều Dưỡng**. **Lưu ý quan trọng:** Trong PDF gốc, ảnh này đi kèm kênh mặt nạ `smask` riêng; bắt buộc ghép kênh alpha sang `RGBA PNG` để nền trong suốt hoàn toàn (nếu chỉ `extract_image` thô sẽ bị nền hộp đen). |
| `xref = 5` | Slide 1 | `1671 × 941 px` | `public/images/original/vlu-nursing-campus.jpg` | Ảnh tòa nhà Khoa Điều Dưỡng ĐH Văn Lang (chuẩn hóa đuôi `.jpg` từ stream `DCTDecode`) dùng cho thẻ bảo chứng nguồn gốc học thuật tại Section 08. |
| `xref = 265` | Slide 14 | `361 × 361 px` | `public/images/original/cien-survey-qr.jpg` | **Mã QR biểu mẫu khảo sát thực tế của nhóm CIEN** — giải mã bằng `jsQR` ra URL đích chính xác là **`https://q.me-qr.com/du5a4bju`** (gắn vào cả nút bấm trực tiếp trên giao diện Mobile). |

<details>
<summary><strong>Script Python trích xuất chuẩn có xử lý kênh trong suốt Alpha `smask` (`scripts/extract_pdf_assets.py`)</strong></summary>

```python
import os
import io
import fitz  # PyMuPDF
from PIL import Image

PDF_PATH = "Nhom CIEN du an  final.pdf"
OUT_DIR = os.path.join("public", "images", "original")
os.makedirs(OUT_DIR, exist_ok=True)

ASSETS = [
    (7, "vlu-nursing-logo.png", "PNG", {}),
    (5, "vlu-nursing-campus.jpg", "JPEG", {"quality": 92}),
    (265, "cien-survey-qr.jpg", "JPEG", {"quality": 95}),
]

def extract_with_alpha(doc, xref):
    img_dict = doc.extract_image(xref)
    smask = img_dict.get("smask", 0)
    if smask and smask > 0:
        pix0 = fitz.Pixmap(img_dict["image"])
        mask = fitz.Pixmap(doc.extract_image(smask)["image"])
        pix = fitz.Pixmap(pix0, mask)
        return Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGBA")
    return Image.open(io.BytesIO(img_dict["image"]))

def main():
    doc = fitz.open(PDF_PATH)
    for xref, filename, fmt, save_kwargs in ASSETS:
        pil_img = extract_with_alpha(doc, xref)
        if fmt == "JPEG":
            pil_img = pil_img.convert("RGB")
        out_path = os.path.join(OUT_DIR, filename)
        pil_img.save(out_path, format=fmt, **save_kwargs)
        print(f"Extracted & saved: {out_path} ({pil_img.width}x{pil_img.height}, mode={pil_img.mode})")

if __name__ == "__main__":
    main()
```
</details>

### 4.2. Bộ 10 hình ảnh & Minh họa tạo mới (7 nhóm chủ đề chuẩn bối cảnh Nhà Việt + Ảnh Zalo OpenGraph)
Tất cả ảnh mới mang **tông màu nắng ấm tự nhiên, kiến trúc nhà phố Việt Nam (TP.HCM) và gương mặt gia đình / điều dưỡng Việt Nam chân thực**, xuất định dạng `.webp` tối ưu dung lượng trong `public/images/editorial/` (tổng cộng **10 file `.webp`** + 1 ảnh thẻ chia sẻ Zalo `public/og-gia-an-zalo-share.jpg` `1200×630px`):

1. **`hero-vietnamese-home-safety.webp` (Tỷ lệ `16:10`, dùng cho Section 01 Hero):**
   - *Prompt gợi ý:* `"Editorial lifestyle photography inside a warm, sunlit modern Vietnamese townhouse in Ho Chi Minh City. A cheerful 72-year-old Vietnamese grandmother walking confidently and independently in a bright hallway with a sleek, tasteful wooden-and-matte-teal safety handrail on the wall, while her 35-year-old Vietnamese daughter smiles warmly nearby holding a cup of tea. Natural morning sunlight, soft linen and warm wood interior, Kinfolk magazine aesthetic, calm, dignified, uplifting mood, 35mm lens, high resolution."`
2. **`urban-daytime-elderly-alone.webp` (Tỷ lệ `4:3`, dùng cho Section 02 Thực trạng đô thị - Slide 6):**
   - *Prompt gợi ý:* `"Documentary-style warm editorial photo of a 75-year-old Vietnamese grandfather at home during daytime in a typical Vietnamese multi-story tube house (nhà phố) with a visible indoor staircase in the background, pouring water at a dining table bathed in soft afternoon window light. Authentic Vietnamese home details, empathetic, serene, realistic photography."`
3. **`vietnamese-house-4zones-cutaway.webp` (Tỷ lệ `16:10`, dùng cho Section 03 & 06 Mô hình 4 khu vực nhà phố Việt Nam):**
   - *Prompt gợi ý:* `"Clean architectural 2.5D isometric cutaway illustration of a cozy 2-story Vietnamese urban home showing 4 distinct rooms clearly: (1) Bathroom & WC on ground/upper floor, (2) Indoor staircase connecting floors, (3) Kitchen & hallway, (4) Warm bedroom. Soft warm ivory background (#FAF8F5), deep teal (#0F6E66) and warm terracotta (#C85A32) accents, minimalist editorial vector-3D hybrid style, clear room geometry suitable for placing interactive UI pins."`
4. **`zone-cards-4-pack` (`zone-bathroom.webp`, `zone-stairs.webp`, `zone-kitchen-hallway.webp`, `zone-bedroom.webp` - Tỷ lệ `4:3`, dùng cho thẻ chi tiết 4 khu vực Slide 7 & 15):**
   - *Prompt chung:* Ảnh nội thất nhà Việt sạch đẹp minh họa trạng thái **đã cải thiện an toàn tinh tế**: (1) Nhà tắm khô ráo có thảm chống trượt & tay vịn inox mờ thanh lịch cạnh bồn cầu/vòi sen; (2) Cầu thang gỗ/đá có dải đèn LED hắt sáng bậc thang và tay vịn chắc chắn; (3) Lối đi bếp gọn gàng không dây điện vướng, thảm cố định phẳng; (4) Phòng ngủ ấm cúng có đèn ngủ cảm ứng chân giường ánh sáng vàng dịu và kệ đầu giường vừa tầm tay.
5. **`nursing-supervision-consultation.webp` (Tỷ lệ `4:3`, dùng cho Section 08 Chuyên môn Điều dưỡng - Slide 18):**
   - *Prompt gợi ý:* `"Warm authentic portrait of a senior Vietnamese female nursing advisor and a young Vietnamese nursing student in neat professional clinical attire reviewing a printed home safety floorplan checklist together in a bright modern university faculty room. Trustworthy, compassionate, academic excellence, natural lighting."`
6. **`hcmc-neighborhood-pilot.webp` (Tỷ lệ `16:9`, dùng cho Section 10 Thí điểm 15 hộ TP.HCM - Slide 25):**
   - *Prompt gợi ý:* `"Golden hour aerial-street perspective of a peaceful residential neighborhood in Ho Chi Minh City featuring charming Vietnamese townhouses with green balcony plants, warm evening lights turning on inside homes, and the subtle HCMC skyline in the soft distance. Hopeful, community-focused atmosphere."`
7. **`manifesto-generations-hands.webp` (Tỷ lệ `4:3`, dùng cho Section 12 Thông điệp kết - Slide 31):**
   - *Prompt gợi ý:* `"Close-up emotional editorial photograph of a young Vietnamese adult hand gently holding the wrinkled, warm hand of an elderly Vietnamese grandparent inside a sunlit home. Soft golden rim light, shallow depth of field, symbolizing dignity, autonomy, and family peace of mind."`

---

## 5. MA TRẬN ĐỐI CHIẾU 100% NỘI DUNG: 32 SLIDES → 12 SECTIONS WEBSITE

Bảng dưới đây cam kết **100% nội dung từ tất cả 32 slides** đều có vị trí hiển thị trang trọng, hợp lý theo mạch tư duy người đọc web (không bỏ sót bất kỳ con số, biểu đồ, chú thích hay lưu ý pháp lý nào):

| Slide # | Tiêu đề gốc trong Slide PDF | Section tương ứng trên Website | Hình thức nâng cấp & Trình bày trên Web |
| :---: | :--- | :--- | :--- |
| **Slide 01** | Trang bìa: *GIA AN – Giải pháp thiết kế môi trường sống an toàn tại nhà cho NCT* (Nhóm CIEN, Khoa Điều Dưỡng ĐH Văn Lang, 19/12/2026) | **Header + Section 01 (Hero) + Section 12 + Footer** | Huy hiệu học thuật VLU Khoa Điều Dưỡng, Headline lớn giàu cảm xúc, metadata thời gian & địa điểm rõ ràng. |
| **Slide 02** | Ý nghĩa của dự án: *Gìn giữ sự tự chủ tuổi già từ chính mái nhà* (3 giá trị cốt lõi) | **Section 01 (Hero & Value Pillars)** | 3 Thẻ giá trị cốt lõi ngay dưới Hero với diễn giải sâu cho cả người cao tuổi, gia đình và xã hội. |
| **Slide 03** | Mục tiêu của dự án: *Lộ trình 3 giai đoạn từ kiểm chứng đến dẫn đầu* (Ngắn hạn 6T, Trung hạn 1–2N, Dài hạn 3N+) | **Section 10 (Lộ trình Thực thi & Tăng trưởng)** | Đặt liền mạch ngay sau lộ trình 6 tháng thí điểm để kết nối từ *6 tháng đầu* → *1–2 năm B2C* → *3 năm+ B2B*. |
| **Slide 04** | Phần 01: *Bối cảnh thị trường & Nỗi đau khách hàng* | **Section 02 (Eyebrow & Mở đầu Chương 1)** | Chuyển thành dải tiêu đề chương (Chapter Intro) dẫn dắt tự nhiên vào bằng chứng khoa học. |
| **Slide 05** | Bằng chứng khoa học tại Việt Nam: *69,6% • 23,7% (128/539) • 51,6% • -26%* (Ha V.A.T. 2021; Cochrane 2023) | **Section 02 (Bento Khoa học & Đô thị)** | Vòng biểu đồ Donut tương tác `69,6%` + 3 thẻ chỉ số đếm động + thẻ trích dẫn y văn chuẩn mực. |
| **Slide 06** | Thực trạng sinh hoạt tại đô thị: *50,0% (8/16 hộ) • 43,8% (7/16 hộ)* + Phân bổ 3 nhóm tuổi đều 33,3% | **Section 02 (Khối Thực trạng Đô thị)** | Ghép đôi cùng bằng chứng khoa học để nối từ *thống kê quốc gia* tới *đặc thù nhà phố đô thị TP.HCM*. |
| **Slide 07** | Nhận diện nguy cơ thực tế: *4 khu vực nguy cơ cao nhất* (75% Nhà tắm, 50% Cầu thang, 37,5% Bếp/Lối đi, 12,5% Phòng ngủ) | **Section 03 (Interactive 4-Zone Home Explorer)** | Mô hình mặt cắt ngôi nhà tương tác 4 điểm nóng + thẻ phân tích nguyên nhân sâu & giải pháp P1–P3 đi kèm. |
| **Slide 08** | Khảo sát nhu cầu ban đầu ($N=16$, một số câu $n=15$): *81,3% • 80,0% • 75,0% • 62,5% • 37,5%* | **Section 04 (Nỗi đau, Rào cản & Khách hàng)** | Biểu đồ thanh ngang chuyển động mượt kèm giải thích ý nghĩa từng tỷ lệ và chú thích cỡ mẫu minh bạch. |
| **Slide 09** | Rào cản thực tế từ khảo sát: *Gia đình đã tự làm* vs *Vì sao chưa cải thiện thêm?* + Cơ hội thị trường | **Section 04 (Khối Đối chiếu Nỗ lực vs Rào cản)** | Thiết kế 2 cột đối xứng trực quan + Banner nổi bật kết luận "Cơ hội thị trường". |
| **Slide 10** | Khách hàng mục tiêu: *Tách rõ 3 vai trò* (Người hưởng lợi ≥60t • Người tìm hiểu 68,8% • Người chi trả 66,7%) tại TP.HCM | **Section 04 (Khối Tam giác Quyết định Gia đình)** | 3 Thẻ chân dung kết nối thành vòng tròn đồng thuận gia đình + badge thị trường khởi đầu TP.HCM. |
| **Slide 11** | Phần 02: *Giải pháp chuyên môn, Đối thủ & Pháp lý* | **Section 05 (Eyebrow & Mở đầu Chương 2)** | Dải mở đầu Chương 2: Từ nỗi đau rời rạc đến giải pháp chuẩn hóa Điều dưỡng. |
| **Slide 12** | Định vị giải pháp: *“Biến câu hỏi ‘không biết bắt đầu từ đâu’ thành bản kế hoạch an toàn rõ ràng...”* + 3 trụ cột | **Section 05 (Tuyên ngôn Giải pháp)** | Khối Quote trung tâm cỡ lớn + 3 huy hiệu cam kết (*Đúng điểm nguy cơ • Đúng thứ tự P1–P3 • Theo dõi 7–14 ngày*). |
| **Slide 13** | Cách thức vận hành: *Quy trình 4 bước tinh gọn, dễ nhân rộng* + 4 hạng mục đầu ra bàn giao | **Section 05 (Quy trình 4 bước) & Section 06 (Đầu ra)** | Timeline ngang/dọc 4 bước tương tác + kết nối trực tiếp xuống bản xem thử 4 đầu ra bàn giao. |
| **Slide 14** | Công cụ tiếp cận tinh gọn: *Số hóa khảo sát & đánh giá qua mã QR thông minh* (3 ưu điểm + Mã QR thật) | **Section 05 (Trạm Trải nghiệm QR Thông minh)** | Khung thẻ QR tương tác dùng ảnh QR thật trích xuất từ Slide 14 + hướng dẫn 3 lợi ích rõ ràng. |
| **Slide 15** | Sản phẩm bàn giao cốt lõi: *Bản đồ an toàn & Hệ thống ưu tiên P1–P2–P3* + Lưu ý không phải phân loại cấp cứu y khoa | **Section 06 (Interactive Deliverable Preview)** | Giao diện mô phỏng trực quan tờ "Hồ sơ An toàn GIA AN" theo từng phòng + tháp P1–P2–P3 + Alert lưu ý y khoa. |
| **Slide 16** | Phân tích đối thủ cạnh tranh: *Định vị đại dương xanh giữa 4 nhóm đối thủ hiện có* (Bảng 4×4) | **Section 07 (Định vị Đại dương xanh)** | Bảng so sánh hiện đại (Desktop Table / Mobile Cards) làm nổi bật cột "Lợi thế vượt trội của GIA AN". |
| **Slide 17** | Phân tích chuyên sâu đối thủ: *Đối thủ gián tiếp • Đối thủ thay thế • Khoảng trống nắm giữ* + Chiến lược biến đối thủ thành đối tác | **Section 07 (Phân tích Chuyên sâu & Co-opetition)** | 3 Thẻ chiến lược phân tầng + Banner điểm nhấn "Chiến lược hợp tác đối tác phân phối". |
| **Slide 18** | Chuyên môn & An toàn Điều dưỡng: *Giám sát chuyên môn 100% – Ranh giới rõ ràng* (CDC STEADI, cố vấn duyệt, dấu hiệu chuyển khám) | **Section 08 (Bảo chứng Chuyên môn & Pháp lý)** | Thẻ Quy trình An toàn Lâm sàng kèm hộp cảnh báo đỏ (Red Flags) thể hiện đạo đức nghề Điều dưỡng. |
| **Slide 19** | Khung pháp lý & Quản trị rủi ro: *Luật KBCB 2023 • Nghị định 13/2023/NĐ-CP • Pháp nhân & Hợp đồng minh bạch* | **Section 08 (Khối 3 Trụ cột Pháp lý)** | Đặt cạnh khối Chuyên môn tạo thành "Lá chắn Niềm tin Kép: Chuẩn Điều dưỡng & Đúng Pháp luật". |
| **Slide 20** | Phần 03: *Mô hình kinh doanh, Thí điểm & Tài chính* | **Section 09 (Eyebrow & Mở đầu Chương 3)** | Dải mở đầu Chương 3: Minh bạch chi phí cho gia đình & Bền vững tài chính cho nhà đầu tư. |
| **Slide 21** | Sản phẩm & Chính sách giá: *3 gói dịch vụ linh hoạt* (99.000đ • 199.000đ Chủ lực • 299.000đ Thử nghiệm + điều kiện pháp lý) | **Section 09 (3 Gói Dịch vụ Minh bạch)** | 3 Thẻ Pricing chuẩn mực, tôn vinh gói `199.000đ` chủ lực và gắn nhãn trạng thái rõ ràng cho gói `299.000đ`. |
| **Slide 22** | Dữ liệu mức sẵn sàng chi trả ($N=16$): *199k và 299k được chọn nhiều nhất* + *46,7% (7/15) muốn trải nghiệm miễn phí* | **Section 09 (Biểu đồ Nghiên cứu Định giá WTP)** | Biểu đồ cột kép Recharts ngay dưới bảng giá giúp chứng minh mức giá 99k–199k–299k có cơ sở thực nghiệm vững chắc. |
| **Slide 23** | Mô hình tăng trưởng doanh thu: *Mở rộng từ B2C trực tiếp sang B2B & Đối tác* (3 giai đoạn doanh thu) | **Section 11 (Mô hình Doanh thu & Tài chính)** | Sơ đồ bậc thang tăng trưởng 3 nguồn thu (Phí B2C → Hoa hồng 5–10% công khai → Hợp đồng B2B định kỳ). |
| **Slide 24** | Tiếp cận khách hàng & Truyền thông: *4 kênh tiếp cận gần gũi & Phễu chuyển đổi 4 bước* | **Section 10 (Chiến lược Tiếp cận & Phễu Chuyển đổi)** | 4 Thẻ kênh tiếp cận + Đồ họa Phễu chuyển đổi 4 bước đặt trong phần Triển khai thực tế. |
| **Slide 25** | Kế hoạch thí điểm thực tế: *Thí điểm 15 hộ tại TP.HCM* (Miễn phí, 1–2 phường, 100% đồng thuận, tiêu chí ≥60t, gọi lại 7–14 ngày) | **Section 10 (Tâm điểm Chương trình Thí điểm 15 Hộ)** | Khối Feature Card nổi bật kèm CTA mời các hộ gia đình tại TP.HCM đăng ký tham gia 15 suất thí điểm miễn phí. |
| **Slide 26** | Lộ trình thực thi & Chỉ số đo lường: *6 tháng kiểm chứng toàn diện (T1–T6)* & *3 KPI (≥80%, ≥80%, ≥60%)* | **Section 10 (Timeline T1–T6 & 3 Đồng hồ KPI)** | Stepper tương tác 6 tháng + 3 vòng tiến độ (Radial Gauges) hiển thị tiêu chuẩn nghiệm thu khắt khe. |
| **Slide 27** | Ngân sách khởi tạo & Hiệu quả đơn vị: *Dự toán thí điểm 3.000.000đ • Kịch bản 50 đơn (6,95 tr/th) • Hòa vốn ~39 đơn/th* | **Section 11 (Unit Economics & Ngân sách Tinh gọn)** | Biểu đồ phân bổ 4 khoản mục của 3 triệu đồng + 2 thẻ phân tích toán học Điểm hòa vốn & Kịch bản 50 đơn. |
| **Slide 28** | Dự phóng tài chính 3 năm (2 gói trực tuyến): *Năm 1, Năm 2, Năm 3 (+26,16 tr dương lũy kế)* + Biên độ chưa tính & giả định | **Section 11 (Biểu đồ Dự phóng Tài chính 3 Năm)** | Biểu đồ cột nhóm tương tác có Tooltip chi tiết từng năm + Hộp ghi chú đầy đủ các biên độ tăng trưởng mở rộng. |
| **Slide 29** | Đội ngũ & Quản trị chất lượng: *4 thành viên nhóm CIEN* + *3 cam kết kiểm soát chất lượng* | **Section 12 (Đội ngũ CIEN & Cam kết Chất lượng)** | 4 Thẻ hồ sơ vai trò rõ ràng của Thanh Mụi, Mỹ Duyên, Bảo Châu, Hải Vân + 3 huy hiệu kiểm soát quy trình. |
| **Slide 30** | Tổng kết & Lời mời đồng hành: *3 điểm cốt lõi thuyết phục nhà đầu tư* + *Mời Quỹ ươm tạo, Cố vấn Điều dưỡng, Đối tác thiết bị* | **Section 11 (Cuối phần Tài chính: Hồ sơ Gọi Đồng hành)** | Khối tổng kết sắc bén 3 luận điểm đầu tư + Nút mở Form kết nối dành riêng cho 3 nhóm đối tác đồng hành. |
| **Slide 31** | Thông điệp của dự án: *“Chúng tôi không bán nỗi sợ té ngã...”* + Tagline *“Nhà an toàn – Gia đình an tâm...”* | **Section 01 (Tinh thần mở đầu) & Section 12 (Manifesto Kết)** | Đặt làm điểm chạm cảm xúc cao trào khép lại hành trình đọc trước khi chuyển đổi hành động. |
| **Slide 32** | *TRÂN TRỌNG CẢM ƠN!* | **Section 12 (Lời tri ân cuối trang & Modal Xác nhận)** | Chuyển hóa thành lời tri ân ấm áp của tập thể sinh viên Điều dưỡng Văn Lang gửi tới Quý gia đình, Thầy Cô & Nhà đầu tư. |

---

## 6. ĐẶC TẢ CHI TIẾT 12 SECTIONS: BỐ CỤC, NỘI DUNG MỞ RỘNG & COMPONENT

> **Nguyên tắc biên tập nội dung trên Web:**  
> Mọi con số thống kê, tỷ lệ phần trăm, cỡ mẫu ($n=539$, $N=16$, $n=15$), nguồn y văn, điều khoản luật pháp và con số tài chính từ slide gốc được **giữ chính xác tuyệt đối 100%**. Phần văn bản đi kèm được **mở rộng chiều sâu giải thích** để bất kỳ ai — từ người con bận rộn, ông bà lớn tuổi đến nhà đầu tư khó tính — đọc vào đều hiểu trọn vẹn bối cảnh và giá trị của dự án mà không cần người thuyết trình giải thích thêm.

---

### KHỐI ĐIỀU HƯỚNG: SMART STICKY HEADER (`<Navbar />`)
- **Bố cục UI:** Thanh cố định trên cùng (`sticky top-0 z-40`), hiệu ứng kính mờ ấm (`bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#E6DFD5]`).
  - **Trái (`shrink-0` bắt buộc):** Cụm thương hiệu **GIA AN** (font `Lora` bold, màu `#0F6E66`) kèm huy hiệu `CIEN` và dòng phụ `Khoa Điều Dưỡng • ĐH Văn Lang` (`whitespace-nowrap` để không bao giờ bị ép co đè lên menu ở màn hình `1280px`).
  - **Giữa (Desktop Navigation `xl:flex` — 6 điểm neo gọn trên 1 dòng duy nhất):** `Thực trạng` (`#thuc-trang`) • `4 Khu vực` (`#nguy-co`) • `Giải pháp P1–P3` (`#giai-phap`) • `Bảng giá` (`#bang-gia`) • `Tài chính` (`#tai-chinh`) • `Đội ngũ` (`#doi-ngu`).
  - **Phải (Utility & CTA — chống tràn ngang `375px` khi bật `A+`):**
    1. Nút trợ năng **`A / A+`**: Trên màn hình nhỏ `< 640px` hiển thị nhãn gọn `A+` (đổi nền `#0F6E66` khi kích hoạt); từ `sm:` trở lên hiển thị `A / A+` hoặc `A+ Đang bật` — đảm bảo không gây tràn ngang trên điện thoại `375px` khi cỡ chữ gốc tăng lên `18.5px`.
    2. Nút tiện ích **`Mã QR Web`** (chỉ hiện icon QR gọn trên mobile, hiện chữ `Mã QR Web` từ `sm:` — mở Modal phóng lớn **Mã QR truy cập trực tiếp trang web**).
    3. Nút viền nhẹ: **`Đăng ký Thí điểm`** (cuộn mượt tới Form đăng ký `#dang-ky-dong-hanh` và chọn sẵn Tab Gia đình).
    4. Nút chính (`bg-[#0F6E66] text-white`): **`Khảo sát Nhà Ngay`** (mở nhanh `<QrSurveyModal />` kèm nút điền trực tiếp trên điện thoại).

---

### SECTION 01: HERO & Ý NGHĨA DỰ ÁN (`<HeroSection />`)
- **Nguồn dữ liệu:** Slide 01, Slide 02, tinh thần cốt lõi Slide 31.
- **Bố cục UI (2 cột bất đối xứng `7:5` trên Desktop, xếp chồng trên Mobile):**
  - **Cột trái (Story & Action):**
    - **Huy hiệu học thuật (Academic Pill):** Logo trích xuất `vlu-nursing-logo.png` + dòng chữ: `Khoa Điều Dưỡng – Trường Đại học Văn Lang • Nhóm thực hiện: CIEN • TP.HCM, 19/12/2026`.
    - **Tiêu đề chính (H1 — `Lora`, `44px–60px`):**  
      **GIA AN — Gìn giữ sự tự chủ tuổi già ngay từ chính mái nhà quen thuộc.**
    - **Tiêu đề phụ & Diễn giải mở rộng:**  
      *Giải pháp thiết kế và tư vấn cải thiện môi trường sống an toàn tại nhà cho người cao tuổi (≥60 tuổi) chuẩn Điều dưỡng. Chúng tôi biến nỗi lo té ngã mơ hồ của gia đình thành bản đồ hành động rõ ràng theo từng căn phòng — để ông bà tự tin sống độc lập mỗi ngày, và con cháu trọn vẹn an tâm.*
    - **Cụm 2 CTA chính:**
      - CTA 1 (Primary): **`Khám phá Quy trình & Quét QR (3 phút)`**
      - CTA 2 (Secondary): **`Xem Hồ sơ Dự án & Thí điểm 15 Hộ`**
    - **Dải cam kết nhanh (Micro-trust strip):** `✓ Giám sát chuyên môn Điều dưỡng 100%` • `✓ Trung lập, minh bạch giá từ 99.000đ` • `✓ Bảo mật theo Nghị định 13/2023/NĐ-CP`.
  - **Cột phải (Visual Frame):**
    - Ảnh chủ đạo `hero-vietnamese-home-safety.webp` đặt trong khung bo góc lớn `rounded-3xl`, kèm **2 thẻ nổi (Floating Glass Cards)** tinh tế:
      - Thẻ nổi góc dưới trái: `69,6% ca té ngã ở người cao tuổi xảy ra ngay tại nhà` *(BV Lão khoa TW, 2021)*.
      - Thẻ nổi góc trên phải: `Hệ thống ưu tiên P1 – P2 – P3 • Theo dõi sát sau 7–14 ngày`.
- **Dải 3 Trụ cột Ý nghĩa Dự án nằm ngay chân Hero (Mở rộng từ Slide 02):**
  1. **Giá trị nhân văn — Tôn trọng quyền tự chủ tuổi già:** Giúp người cao tuổi tự tin bước đi, tự thực hiện các sinh hoạt thường nhật trong chính ngôi nhà gắn bó cả đời mà không mặc cảm phụ thuộc vào con cháu.
  2. **Giảm gánh nặng y tế — Phòng ngừa chủ động từ gốc:** Ngăn chặn tai nạn té ngã trước khi xảy ra, giúp gia đình tránh những ca chấn thương nặng (gãy cổ xương đùi, chấn thương đầu) cùng chi phí nhập viện và phục hồi kéo dài.
  3. **An tâm cho người thân — Điểm tựa cho con cháu đi làm:** Cung cấp một lộ trình bảo vệ có thứ tự ưu tiên rõ ràng, được cố vấn Điều dưỡng kiểm duyệt, giúp con cháu bận rộn vẫn chăm sóc cha mẹ khoa học và hiệu quả.

---

### SECTION 02: BẰNG CHỨNG KHOA HỌC & THỰC TRẠNG ĐÔ THỊ VIỆT NAM (`<EvidenceAndUrbanReality />`)
- **Nguồn dữ liệu:** Slide 04 (Phần 01), Slide 05, Slide 06.
- **Bố cục UI:** Bento Grid 2 tầng hiện đại trên nền cát mịn `#F2ECE4`.
- **Nội dung chi tiết & Mở rộng cho Web:**
  - **Nhãn chương (Chapter Eyebrow):** `PHẦN 01 • BỐI CẢNH THỊ TRƯỜNG & NỖI ĐAU KHÁCH HÀNG`
  - **Tiêu đề Section (H2):** **Ngôi nhà tưởng chừng an toàn nhất lại là nơi tiềm ẩn phần lớn ca té ngã ở người cao tuổi**
  - **Đoạn dẫn mở rộng:** *Bằng chứng y khoa tại Việt Nam kết hợp cùng khảo sát thực địa tại đô thị của nhóm CIEN cho thấy một nghịch lý đáng suy ngẫm: phần lớn tai nạn té ngã không diễn ra ngoài đường phố đông đúc, mà xảy ra ngay trên nền gạch quen thuộc trong nhà — đặc biệt vào khung giờ ban ngày khi con cháu đi làm vắng.*
  - **Tầng 1 — Bento 4 Chỉ số Khoa học (Slide 05):**
    - **Thẻ tiêu điểm lớn (kèm biểu đồ Donut SVG động):** **`69,6%`** — **Xảy ra ngay trong chính ngôi nhà:** Gần 7 trên 10 trường hợp té ngã ở người cao tuổi Việt Nam diễn ra trong không gian sinh hoạt gia đình hằng ngày.
    - **Thẻ chỉ số 2:** **`23,7%`** — **Tần suất té ngã hằng năm:** Cứ khoảng 4 người cao tuổi thì có gần 1 người từng bị té ngã trong vòng 12 tháng qua *(ghi nhận trên 128/539 người tham gia nghiên cứu)*.
    - **Thẻ chỉ số 3:** **`51,6%`** — **Bắt nguồn từ sàn nhà trơn trượt:** Hơn một nửa số ca có nguyên nhân trực tiếp từ yếu tố bề mặt sàn ướt, trơn hoặc thiếu ma sát — những yếu tố hoàn toàn có thể can thiệp trước.
    - **Thẻ chỉ số 4 (Màu Xanh Ngọc nhấn mạnh tính hiệu quả):** **`-26%`** — **Hiệu quả phòng ngừa đã được chứng minh:** Giảm tới 26% số lần té ngã khi môi trường sống tại nhà được đánh giá và cải thiện đúng cách.
    - **Hộp trích dẫn học thuật chuẩn mực (Citation Box):**  
      *Nguồn tham chiếu khoa học: (1) Nghiên cứu của Ha V.A.T. và cộng sự tại Bệnh viện Lão khoa Trung ương (cỡ mẫu $n = 539$, đăng trên tạp chí quốc tế IJERPH, 2021); (2) Tổng quan hệ thống Cochrane (Clemson và cộng sự, 2023) — cơ sở y học thực chứng làm nền tảng cho hướng tiếp cận cải thiện môi trường sống của GIA AN.*
  - **Tầng 2 — Khối Thực trạng Sinh hoạt tại Đô thị Việt Nam (Slide 06):**
    - Kết hợp ảnh `urban-daytime-elderly-alone.webp` với 2 thẻ thống kê thực tế từ khảo sát ban đầu của nhóm:
      - **`50,0%` (8/16 hộ):** **Người cao tuổi tự sinh hoạt ban ngày** — Ở một mình hoặc chỉ có hai ông bà tự chăm sóc nhau suốt giờ hành chính khi con cháu đi làm, đi học. Nếu xảy ra trượt ngã, việc phát hiện và hỗ trợ kịp thời gặp nhiều trở ngại.
      - **`43,8%` (7/16 hộ):** **Đặc thù kiến trúc nhà phố nhiều tầng** — Sống trong các căn nhà ống, nhà phố đô thị có cầu thang cao, độ dốc lớn, bậc thang thiếu sáng hoặc nhà vệ sinh khép kín ẩm ướt.
      - **Ghi chú phương pháp khảo sát rõ ràng:** *Mẫu khảo sát thăm dò ban đầu được phân bổ đồng đều ở cả 3 nhóm độ tuổi lão khoa: **60–69 tuổi (33,3%)**, **70–79 tuổi (33,3%)** và **≥80 tuổi (33,3%)**, phản ánh đa dạng mức độ vận động của người cao tuổi tại đô thị.*

---

### SECTION 03: MÔ HÌNH TƯƠNG TÁC — 4 KHU VỰC NGUY CƠ CAO NHẤT TRONG NGÔI NHÀ (`<InteractiveHomeRiskZones />`)
- **Nguồn dữ liệu:** Slide 07 (kết nối gợi mở sang giải pháp P1–P3 ở Slide 15).
- **Bố cục UI (Interactive Split View):**
  - Bên trái: Hình mặt cắt ngôi nhà phố 2 tầng `vietnamese-house-4zones-cutaway.webp` gắn **4 nút Hotspot phát sáng nhịp nhàng** đã căn chỉnh tọa độ phần trăm chính xác trên từng phòng: `01 Nhà tắm & WC (x: 31%, y: 66%)`, `02 Cầu thang (x: 50%, y: 54%)`, `03 Bếp & Lối đi (x: 68%, y: 65%)`, `04 Phòng ngủ (x: 37%, y: 34%)`.
  - Bên phải: Thẻ phân tích chuyên sâu đồng bộ tức thì khi người dùng bấm vào từng phòng trên sơ đồ nhà (hoặc thanh 4 Tab phía trên), hiển thị thanh mức độ lo ngại, ảnh nội thất phòng đã cải thiện an toàn (`zone-*.webp`), phân tích cơ chế té ngã góc nhìn Điều dưỡng và gợi ý can thiệp mẫu `P1–P3`.
- **Nội dung chi tiết 4 Khu vực (Mở rộng sâu từ Slide 07):**

| Thứ tự & Khu vực | Tỷ lệ gia đình lo ngại | Tóm tắt gốc (Slide 07) | Nội dung diễn giải chi tiết trên Web (Góc nhìn Điều dưỡng Lão khoa) |
| :--- | :---: | :--- | :--- |
| **01. Nhà tắm & WC** | **`75,0%` lo ngại**<br>*(Điểm nóng số 1)* | Sàn trơn ướt, thiếu tay vịn. | Khu vực ẩm ướt thường xuyên, xà phòng làm giảm ma sát đột ngột. Khi người cao tuổi đứng lên/ngồi xuống bồn cầu hoặc bước qua gờ tắm mà không có tay vịn chịu lực cố định, nguy cơ hạ huyết áp tư thế kết hợp sàn trơn rất dễ dẫn đến té ngã chấn thương vùng hông và đầu. |
| **02. Cầu thang** | **`50,0%` lo ngại**<br>*(Điểm nóng số 2)* | Bậc khuất sáng, thiếu điểm bám. | Kiến trúc nhà phố Việt Nam thường có cầu thang hẹp, thiếu ánh sáng ở nhịp chuyển tầng và mép bậc đồng màu khó phân biệt chiều sâu thị giác đối với mắt người già. Chỉ một nhịp hụt chân khi thiếu tay vịn liên tục hai đầu có thể gây hậu quả nghiêm trọng. |
| **03. Bếp & Lối đi** | **`37,5%` lo ngại**<br>*(Điểm nóng số 3)* | Dây điện, thảm dễ xô lệch. | Thói quen trải thảm chùi chân vải mỏng không có đế cao su chống trượt, dây điện quạt/ấm nước vắt ngang lối đi hoặc sàn bếp vương dầu mỡ khiến bàn chân người cao tuổi (vốn giảm độ nhấc cao khi bước) dễ vấp ngã. |
| **04. Phòng ngủ** | **`12,5%` lo ngại**<br>*(Điểm nóng âm thầm)* | Thiếu đèn đêm, đồ xa tầm với. | Ít được gia đình để ý nhất nhưng lại tiềm ẩn rủi ro ban đêm: người cao tuổi thường thức dậy đi vệ sinh 1–3 lần/đêm trong trạng thái ngái ngủ, mắt chưa kịp thích nghi bóng tối. Công tắc đèn ở xa giường hoặc phải với cao/cúi sâu lấy kính, thuốc, nước uống dễ gây mất thăng bằng. |

---

### SECTION 04: NỖI ĐAU, RÀO CẢN THỰC TẾ & 3 VAI TRÒ KHÁCH HÀNG MỤC TIÊU (`<CustomerInsightsSection />`)
- **Nguồn dữ liệu:** Slide 08, Slide 09, Slide 10.
- **Bố cục UI:** Gồm 3 khối nối tiếp mạch logic: **(A) Biểu đồ khảo sát nhu cầu cấp thiết** → **(B) Bảng đối chiếu Nỗ lực tự làm vs Rào cản bỏ dở** → **(C) Mô hình 3 vai trò quyết định trong gia đình Việt**.
- **Nội dung chi tiết & Mở rộng:**
  - **Khối A — Khảo sát nhu cầu ban đầu ($N = 16$): Nhu cầu cấp thiết nhưng thiếu người dẫn đường (Slide 08):**
    - Biểu đồ 5 thanh tiến độ ngang (Animated Horizontal Bars):
      1. **`81,3%`** — **Muốn được gợi ý thiết bị an toàn kèm mức giá minh bạch:** Gia đình sợ mua nhầm thiết bị kém chất lượng hoặc bị đội giá thi công.
      2. **`80,0%`** — **Người cao tuổi trong nhà đi lại không vững hoặc mang tâm lý sợ ngã:** Nỗi sợ ngã khiến ông bà ngại vận động, dẫn tới yếu cơ nhanh hơn (vòng xoắn suy giảm vận động).
      3. **`75,0%`** — **Gia đình có người cao tuổi đã từng bị té ngã:** Con số cảnh báo thực tế rằng phần lớn gia đình chỉ bắt đầu lo lắng sau khi đã có ít nhất một sự cố xảy ra.
      4. **`62,5%`** — **Mong muốn có giải pháp mua / thi công trọn gói ngang giá thị trường:** Tiết kiệm thời gian tìm kiếm lẻ tẻ từng món đồ cho con cháu bận rộn.
      5. **`37,5%`** — **Chưa thể cải thiện nhà cửa chỉ vì "không biết nên sửa gì trước":** Bối rối trước quá nhiều lời khuyên chung chung trên mạng.
    - *Chú thích minh bạch dưới biểu đồ:* `Dữ liệu từ mẫu khảo sát thăm dò ban đầu của nhóm CIEN (n = 16 hộ gia đình; một số câu hỏi chuyên biệt n = 15), sử dụng để xác định trọng tâm sản phẩm cho giai đoạn thí điểm.`
  - **Khối B — Rào cản thực tế: Gia đình đã cố gắng nhưng thiếu quy trình ưu tiên (Slide 09):**
    - Thiết kế 2 thẻ lớn song song:
      - **Cột Trái (Sắc Xanh Ngọc) — Những việc gia đình đã tự cố gắng làm:**
        - Dọn vật cản, bó gọn dây điện: **`50,0%`**
        - Tự mua và lắp tay vịn hỗ trợ: **`43,8%`**
        - Lắp thêm đèn ngủ / đèn cảm ứng: **`43,8%`**
        - Chưa thực hiện bất kỳ biện pháp nào: **`25,0%`**
      - **Cột Phải (Sắc Đỏ San Hô nhẹ) — Vì sao việc cải tạo vẫn dừng lại dở dang?**
        - Không biết nên ưu tiên sửa hạng mục nào trước: **`37,5%`** *(Rào cản lớn nhất)*
        - Cảm thấy chưa thực sự cấp thiết ngay lúc này: **`18,8%`**
        - Người cao tuổi chưa đồng ý (ngại đục đẽo, sợ phiền tốn kém cho con): **`18,8%`**
        - Các lý do khách quan khác (thời gian, ngân sách): **`12,5%`**
    - **Hộp Kết luận Cơ hội Thị trường (Highlight Callout):**  
      *💡 **Cơ hội thị trường của GIA AN:** Các gia đình không thiếu tình thương hay thiện chí — họ thiếu một người có chuyên môn giúp **chuyển những mối lo rời rạc thành một danh sách hành động có thứ tự ưu tiên rõ ràng, thuyết phục được cả ông bà lẫn con cháu**.*
  - **Khối C — Khách hàng mục tiêu: Tách rõ 3 vai trò trong một quyết định gia đình (Slide 10):**
    - Khác với sản phẩm tiêu dùng thông thường, dịch vụ chăm sóc không gian sống cho người cao tuổi tại Việt Nam có sự tách biệt giữa người dùng, người tìm và người trả tiền. Website GIA AN được thiết kế để thấu hiểu cả 3:
      1. **Vai trò 1 — Người hưởng lợi (`≥ 60 tuổi`):** Người cao tuổi đang sinh hoạt trực tiếp tại nhà. GIA AN tôn trọng tiếng nói của ông bà, giúp ông bà **cùng tham gia chọn giải pháp phù hợp** để không cảm thấy ngôi nhà bị biến thành bệnh viện.
      2. **Vai trò 2 — Người chủ động tìm hiểu (`68,8%`):** Con cháu trưởng thành thường xuyên tìm kiếm các dịch vụ chăm sóc sức khỏe uy tín cho cha mẹ qua **Zalo và mạng xã hội**.
      3. **Vai trò 3 — Người phê duyệt chi trả (`66,7%`):** Người thân nắm ngân sách gia đình — sẵn sàng chi trả ngay khi thấy **quy trình bài bản có cố vấn Điều dưỡng và bảng giá minh bạch từ đầu**.
    - *Banner định vị địa bàn:* **Thị trường khởi đầu:** Các hộ gia đình tại **TP. Hồ Chí Minh** có người cao tuổi (≥60 tuổi) đang sinh hoạt hằng ngày tại nhà.

---

### SECTION 05: GIẢI PHÁP GIA AN — QUY TRÌNH 4 BƯỚC TINH GỌN & MÃ QR THÔNG MINH (`<SolutionWorkflowAndQR />`)
- **Nguồn dữ liệu:** Slide 11 (Phần 02), Slide 12, Slide 13, Slide 14.
- **Bố cục UI:**
  - Phần trên: Khối tuyên ngôn định vị giải pháp trên nền Xanh Ngọc Trầm (`#132A2E`) sang trọng với 3 huy hiệu giá trị.
  - Phần giữa: Sơ đồ quy trình 4 bước nối liền bằng đường dẫn SVG chạy sáng theo cuộn trang.
  - Phần dưới: **Trạm Trải nghiệm Số hóa QR Thông minh** đặt ảnh QR thật `cien-survey-qr.jpg` bên cạnh 3 lợi ích vận hành.
- **Nội dung chi tiết & Mở rộng:**
  - **Nhãn chương:** `PHẦN 02 • GIẢI PHÁP CHUYÊN MÔN, ĐỐI THỦ & PHÁP LÝ`
  - **Tuyên ngôn định vị giải pháp (Slide 12):**  
    > **“Biến câu hỏi ‘không biết bắt đầu từ đâu’ thành bản kế hoạch an toàn rõ ràng theo điều kiện từng gia đình.”**
    - 3 Trụ cột cam kết thực thi: **`01. Đúng điểm nguy cơ`** • **`02. Đúng thứ tự ưu tiên P1–P3`** • **`03. Theo dõi đồng hành 7–14 ngày`**.
  - **Quy trình vận hành 4 bước tinh gọn, dễ nhân rộng (Slide 13):**
    - **Bước 01 — Đánh giá 4 khu vực trọng yếu:** Con cháu hoặc người thân quét mã QR, điền biểu mẫu khảo sát trực quan theo từng không gian (Nhà tắm & WC, Cầu thang, Bếp & Lối đi, Phòng ngủ) và đính kèm hình ảnh thực tế tại nhà nếu cần.
    - **Bước 02 — Xác định thứ tự ưu tiên chuyên môn:** Hồ sơ được chuẩn hóa và trình **Cố vấn chuyên môn Điều dưỡng rà soát, phê duyệt**, phân loại chính xác từng rủi ro vào 3 nhóm ưu tiên **P1 – P2 – P3**.
    - **Bước 03 — Đề xuất thiết bị trung lập theo ngân sách:** Gợi ý danh mục giải pháp khắc phục và thiết bị hỗ trợ kèm khoảng giá tham khảo minh bạch, phù hợp đúng khả năng tài chính và cấu trúc nhà của từng hộ.
    - **Bước 04 — Theo dõi chuyển đổi sau 7–14 ngày:** Đội ngũ chủ động gọi lại sau 1–2 tuần để ghi nhận mức độ hoàn thành cải thiện, giải đáp vướng mắc phát sinh và khích lệ gia đình hoàn tất ít nhất các hạng mục cấp thiết nhất.
  - **Công cụ tiếp cận tinh gọn: Số hóa khảo sát qua Mã QR Thông minh (Slide 14):**
    - Hiển thị khung thẻ QR trang nhã chứa mã QR thật từ Slide 14 (`Quét mã QR bằng Zalo hoặc Camera điện thoại để trải nghiệm biểu mẫu khảo sát thực tế`).
    - 3 Ưu thế vượt trội của công cụ QR:
      1. **Đăng ký nhanh gọn trong 3 phút:** Con cháu dễ dàng quét mã từ tờ rơi cộng đồng, brochure hoặc tin nhắn Zalo để bắt đầu ngay mà không cần cài đặt ứng dụng phức tạp.
      2. **Ghi nhận trực quan theo từng căn phòng:** Câu hỏi được thiết kế dễ hiểu cho người không chuyên, hỗ trợ tải ảnh chụp góc cầu thang, nhà tắm thực tế để cố vấn đánh giá sát nhất.
      3. **Tối ưu chi phí để nhân rộng cộng đồng:** Chuẩn hóa khâu thu thập dữ liệu đầu vào giúp phục vụ đồng thời nhiều hộ gia đình với chi phí vận hành cực thấp, giữ mức phí dịch vụ chỉ từ `99.000đ`.

---

### SECTION 06: SẢN PHẨM BÀN GIAO CỐT LÕI — BẢN ĐỒ AN TOÀN & HỆ THỐNG ƯU TIÊN P1–P2–P3 (`<DeliverablePreviewSection />`)
- **Nguồn dữ liệu:** Phần đầu ra bàn giao của Slide 13 + Toàn bộ Slide 15.
- **Điểm nhấn UX sáng tạo trên Web:** Thay vì chỉ vẽ 3 hình thang tĩnh như trên slide, thiết kế một **"Interactive Sample Report Card" (Bản mô phỏng Hồ sơ Bàn giao GIA AN mẫu)** để khách hàng hình dung ngay tờ kết quả mình sẽ cầm trên tay gồm đủ **4 thành phần bàn giao (Slide 13)**:
  1. **Bản đồ an toàn theo phòng** (Gắn ghim vị trí rủi ro trực quan trên sơ đồ nhà).
  2. **Danh sách việc cần làm phân tầng P1 – P2 – P3** (Rõ việc gấp, việc làm sau).
  3. **Cột phân công Người phụ trách trong gia đình** (Ai mua thảm, ai gọi thợ lắp tay vịn).
  4. **Lịch hẹn kiểm tra & gọi lại sau 7–14 ngày**.
- **Chi tiết Hệ thống Ưu tiên P1 – P2 – P3 (Slide 15):**
  - **🔴 P1 • Ưu tiên xử lý sớm (Can thiệp ngay vào điểm nguy cơ trực tiếp cao nhất):**
    - *Ví dụ thực tế:* Xử lý ngay bề mặt sàn nhà tắm trơn ướt bằng thảm/băng dán chống trượt chuyên dụng; bổ sung tay vịn chịu lực chắc chắn cạnh bồn cầu và khu vực tắm đứng.
    - *Mục tiêu:* Cắt đứt ngay các yếu tố gây trượt ngã chấn thương nặng có tỷ lệ xuất hiện cao nhất (`75%` lo ngại tại WC & `51,6%` nguyên nhân từ sàn trơn).
  - **🟠 P2 • Cần cải thiện tiếp theo (Loại bỏ bẫy vấp ngã & thiếu sáng giao thông nội bộ):**
    - *Ví dụ thực tế:* Lắp đèn cảm ứng tự sáng ban đêm dọc hành lang và chân cầu thang; nẹp cố định hoặc dọn gọn toàn bộ dây điện, thảm vải xô lệch trên lối đi và khu bếp.
    - *Mục tiêu:* Đảm bảo lộ trình di chuyển ban ngày lẫn ban đêm thông suốt, đủ tầm nhìn.
  - **🟢 P3 • Lên kế hoạch tối ưu (Hoàn thiện tiện nghi hỗ trợ sự tự chủ lâu dài):**
    - *Ví dụ thực tế:* Sắp xếp lại các vật dụng thiết yếu (kính lão, bình nước ấm, điện thoại, hộp thuốc) nằm gọn trong tầm với vừa tay tại đầu giường phòng ngủ mà không cần cúi sâu hay với cao.
    - *Mục tiêu:* Nâng cao sự thoải mái, độc lập và tự tin trong sinh hoạt hằng ngày của ông bà.
- **Hộp Lưu ý Chuyên môn & Pháp lý Bắt buộc (Important Medical Disclaimer Box — Slide 15):**
  > **Lưu ý quan trọng:** Hệ thống **P1 – P2 – P3** của GIA AN là **thứ tự ưu tiên cải thiện môi trường sống vật lý tại nhà**, hoàn toàn **không phải phân loại cấp cứu y khoa (medical triage)** và không dùng để đánh giá tình trạng bệnh lý cấp tính.

---

### SECTION 07: ĐỊNH VỊ ĐẠI DƯƠNG XANH & CHIẾN LƯỢC BIẾN ĐỐI THỦ THÀNH ĐỐI TÁC (`<CompetitiveBlueOceanSection />`)
- **Nguồn dữ liệu:** Slide 16, Slide 17.
- **Bố cục UI:**
  - Phần 1: Bảng ma trận so sánh 4 nhóm giải pháp hiện có với cột thứ 4 (**Lợi thế khác biệt của GIA AN**) được tô nền Xanh Ngọc nhạt nổi bật (`bg-[#E6F4F2] border-[#0F6E66]/30`). Trên Mobile tự động chuyển thành 4 thẻ trượt/xếp chồng dễ đọc.
  - Phần 2: 3 Thẻ phân tích gốc rễ ("Vì sao thị trường hiện tại chưa giải quyết tận gốc?") + Thanh chiến lược hợp tác chuỗi giá trị (Co-opetition Banner).
- **Nội dung Bảng So sánh Đại dương xanh (Slide 16):**

| Nhóm giải pháp hiện có trên thị trường | Điểm mạnh ghi nhận | Điểm yếu / Khoảng trống bỏ ngỏ | Lợi thế Đại dương xanh của GIA AN |
| :--- | :--- | :--- | :--- |
| **1. Bảng kiểm miễn phí trên mạng**<br>*(VD: Tài liệu CDC STEADI gốc)* | Cơ sở khoa học chuẩn mực, hoàn toàn miễn phí. | Nội dung chung chung, dài; gia đình vẫn phải tự đoán nên sửa việc gì trước trong căn nhà mình. | **Cá thể hóa cho từng hộ gia đình Việt, sắp xếp sẵn thứ tự hành động P1–P3 dễ làm ngay.** |
| **2. Dịch vụ chăm sóc viên tại nhà** | Có người túc trực hỗ trợ sinh hoạt hằng ngày cho người già. | Chi phí duy trì rất cao (hàng triệu đến chục triệu/tháng); không can thiệp cải tạo gốc rễ không gian nhà. | **Phòng ngừa tận gốc từ chính không gian sống với chi phí chỉ một lần rất nhỏ.** |
| **3. Cửa hàng thiết bị & Thợ thi công** | Sẵn nguồn hàng thiết bị, hỗ trợ lắp đặt vật lý nhanh. | Thiên về mục tiêu bán được nhiều hàng; thiếu kiến thức lão khoa và tư vấn y khoa phòng ngừa. | **Tư vấn Điều dưỡng khách quan, độc lập, không ép mua hàng, công khai minh bạch giá.** |
| **4. Thiết bị IoT / Đồng hồ cảnh báo ngã** | Phát tín hiệu báo động cho người thân khi sự cố xảy ra. | Chi phí thiết bị đắt đỏ, khó dùng với người già; **chỉ báo động sau khi ông bà đã bị ngã**. | **Chi phí siêu dễ tiếp cận chỉ từ `99.000đ`, chủ động ngăn ngừa cú ngã ngay từ đầu.** |

- **Phân tích chuyên sâu 3 góc độ & Chiến lược Hợp tác (Slide 17):**
  1. **Đối thủ gián tiếp (Cửa hàng thiết bị & Thợ thi công):** Tồn tại *xung đột lợi ích bán hàng* (khuyên lắp càng nhiều càng có lời) và thiếu tư duy đánh giá lão khoa toàn diện.
  2. **Đối thủ thay thế (Chăm sóc viên & Thiết bị IoT):** Đòi hỏi *chi phí duy trì hàng triệu đồng mỗi tháng* nhưng chỉ xử lý phần ngọn, vẫn để nguyên mặt sàn trơn trượt và bậc thang thiếu sáng.
  3. **Khoảng trống độc tôn GIA AN nắm giữ (Tư vấn Điều dưỡng Độc lập):** Mức giá phổ cập (`99.000đ – 199.000đ`), cá thể hóa lộ trình `P1–P3` và giữ vị thế **trung lập 100% với nhà bán thiết bị**.
  - **🤝 Chiến lược Co-opetition thông minh:** *Thay vì đối đầu, GIA AN biến các cửa hàng thiết bị an toàn và đội thợ thi công từ "đối thủ gián tiếp" trở thành **"đối tác phân phối & lắp đặt chuẩn hóa"** — GIA AN lo khâu đánh giá chuyên môn khách quan, đối tác cung cấp thiết bị đúng chuẩn với giá minh bạch cho gia đình.*

---

### SECTION 08: BẢO CHỨNG CHUYÊN MÔN ĐIỀU DƯỠNG 100% & KHUNG PHÁP LÝ CHẶT CHẼ (`<ClinicalAndLegalGovernance />`)
- **Nguồn dữ liệu:** Slide 18, Slide 19.
- **Bố cục UI:** Thiết kế dạng **"Dual Trust Shield" (2 Cột Bảo Chứng Song Hành: Trái là An toàn Chuyên môn Điều dưỡng, Phải là Tuân thủ Pháp luật Việt Nam)**. Đây là section cực kỳ quan trọng để thuyết phục giảng viên Y Điều dưỡng, Quỹ ươm tạo và tạo sự an tâm tuyệt đối cho người trả tiền.
- **Cột 1 — Chuyên môn & An toàn Điều dưỡng: Giám sát 100% – Ranh giới rõ ràng (Slide 18):**
  - **1. Phạm vi thực hiện chuẩn hóa của sinh viên Điều dưỡng:** Sinh viên chỉ thực hiện quan sát, ghi nhận thực trạng môi trường tại 4 khu vực sinh hoạt và thu thập thông tin qua **3 câu hỏi sàng lọc nguy cơ té ngã chuẩn CDC STEADI** *(1. Ông/bà có từng bị ngã trong năm qua không? 2. Ông/bà có cảm thấy đứng/đi không vững không? 3. Ông/bà có lo sợ bị té ngã không?)*.
  - **2. Bắt buộc 100% giám sát bởi Cố vấn chuyên môn:** Không một báo cáo nào được gửi trực tiếp từ sinh viên tới gia đình khi chưa qua kiểm tra. **Mọi hồ sơ và bản đồ P1–P3 đều phải được Cố vấn chuyên môn Điều dưỡng rà soát và phê duyệt trước khi bàn giao.**
  - **3. Ranh giới y khoa đỏ — Tuyệt đối không thay thế khám chữa bệnh (Red-Flag Protocol):** Nếu qua sàng lọc ghi nhận các dấu hiệu cảnh báo y khoa nguy hiểm như **chấn thương vùng đầu, cơn ngất xỉu, biểu hiện yếu liệt tay chân hoặc té ngã lặp lại nhiều lần**, nhóm dừng tư vấn môi trường đơn thuần và **hướng dẫn gia đình chuyển khám chuyên khoa y tế ngay lập tức**.
- **Cột 2 — Khung pháp lý & Quản trị rủi ro ngay từ ngày đầu (Slide 19):**
  - **1. Tuân thủ Luật Khám bệnh, chữa bệnh năm 2023:** Định vị rõ bản chất dịch vụ là **tư vấn an toàn môi trường sống và phòng ngừa rủi ro sinh hoạt tại nhà**; tuyệt đối không thực hiện hành vi khám bệnh, chẩn đoán y khoa, kê đơn hay điều trị lâm sàng trái phép.
  - **2. Tuân thủ Nghị định 13/2023/NĐ-CP về Bảo vệ dữ liệu cá nhân:** **100% hộ gia đình tham gia** (kể cả thí điểm miễn phí) đều ký/xác nhận **văn bản đồng thuận (Informed Consent)** trước khi khảo sát; hình ảnh không gian nhà ở và thông tin người cao tuổi được phân quyền, mã hóa và bảo mật nghiêm ngặt.
  - **3. Pháp nhân rõ ràng & Hợp đồng đối tác minh bạch:** Cam kết hoàn tất thủ tục **đăng ký kinh doanh hợp pháp trước khi triển khai thu phí thương mại**; mọi khoản hoa hồng liên kết đối tác thiết bị (`5–10%`) đều được **công khai minh bạch 100%** với khách hàng để giữ trọn tính khách quan.

---

### SECTION 09: 3 GÓI DỊCH VỤ LINH HOẠT & DỮ LIỆU MỨC SẴN SÀNG CHI TRẢ (`<PricingAndWtpSection />`)
- **Nguồn dữ liệu:** Slide 20 (Phần 03), Slide 21, Slide 22.
- **Bố cục UI:**
  - Phần trên: 3 Thẻ Gói Dịch Vụ đặt ngang (Gói giữa `199.000đ` được nâng cao nhẹ `scale-105`, viền Xanh Ngọc `#0F6E66`, gắn huy hiệu **"Gói Chủ Lực • Khuyên dùng cho gia đình"**).
  - Phần dưới: Hộp mở rộng / Card trực quan **"Vì sao chúng tôi định giá 99k – 199k – 299k? Dữ liệu khảo sát mức sẵn sàng chi trả thực tế ($N=16$)"** tích hợp biểu đồ cột kép từ Slide 22.
- **Chi tiết 3 Gói Dịch Vụ (Slide 21):**

| Tên gói & Định vị | Mức giá niêm yết | Quyền lợi & Hạng mục bàn giao chi tiết | Trạng thái triển khai & CTA |
| :--- | :---: | :--- | :--- |
| **GÓI CƠ BẢN**<br>*Tự đánh giá nhanh* | **`99.000đ`**<br>*/ lần đánh giá* | • Quét mã QR, điền biểu mẫu khảo sát trực tuyến trong 3 phút.<br>• Nhận báo cáo nhận diện các điểm nguy cơ cơ bản trong 4 khu vực.<br>• Gia đình chủ động tự xem hướng dẫn và tự sắp xếp cải thiện. | Sẵn sàng cho mô hình số hóa trực tuyến.<br>**CTA:** *Tìm hiểu gói Cơ bản* |
| **GÓI CÁ NHÂN HÓA ⭐**<br>*Gói Chủ lực của dự án* | **`199.000đ`**<br>*/ hồ sơ trọn gói* | • **Rà soát hồ sơ cá thể hóa dưới sự giám sát 100% của Cố vấn chuyên môn.**<br>• **Bàn giao Bản đồ an toàn theo phòng & Danh sách ưu tiên P1 – P2 – P3** kèm gợi ý thiết bị đúng ngân sách.<br>• **Gọi điện đồng hành, theo dõi tiến độ cải thiện sau 7–14 ngày.** | **Trọng tâm thương mại hóa B2C** (Tối ưu nhất giữa chi phí và hiệu quả bảo vệ).<br>**CTA:** *Chọn gói Cá nhân hóa* |
| **GÓI THĂM NHÀ**<br>*Gói Thử nghiệm chuyên sâu* | **`299.000đ`**<br>*/ buổi 60 phút* | • Đội ngũ đến **khảo sát trực tiếp tại nhà trong 60 phút** trên cả 4 khu vực.<br>• Tư vấn trực quan tại chỗ cùng gia đình & bàn giao bộ báo cáo P1–P3 hoàn chỉnh.<br>• Đặt cọc 30% khi đặt lịch *(theo quy trình GĐ1 - Slide 23)*. | **Nhãn minh bạch:** *Mức giá dựa trên 50% khảo sát lựa chọn; chỉ chính thức thương mại hóa sau khi hoàn tất đầy đủ điều kiện nhân sự chuyên môn và pháp lý.* |

- **Biểu đồ Dữ liệu Mức sẵn sàng chi trả — Willingness to Pay ($N = 16$, Slide 22):**
  - Biểu đồ cột nhóm (Grouped Bar Chart) so sánh 2 dòng dịch vụ trên 5 mốc giá:
    - **Dòng 1 — Gói QR + Rà soát báo cáo trực tuyến (Màu Xanh Ngọc `#0F6E66`):**
      - Miễn phí: **`31,3%`**
      - `99.000đ`: **`31,3%`**
      - **`199.000đ`: `37,5%`** *(Mức giá có tỷ lệ lựa chọn cao nhất cho gói trực tuyến)*
      - `299.000đ`: `0%` | `399–499k`: `0%`
    - **Dòng 2 — Dịch vụ thăm nhà trực tiếp 60 phút (Màu Cam Đất `#C85A32`):**
      - Miễn phí: `0%`
      - `99.000đ`: **`37,5%`**
      - `199.000đ`: `0%`
      - **`299.000đ`: `50,0%`** *(Một nửa số hộ khảo sát đồng thuận mức giá 299k cho buổi thăm nhà 60 phút)*
      - `399.000đ – 499.000đ`: **`12,5%`**
  - **Insight quan trọng cho giai đoạn Thí điểm (Callout từ Slide 22):**  
    **`46,7%` (`7/15` người trả lời)** bày tỏ mong muốn được **trải nghiệm miễn phí trước** để kiểm chứng chất lượng — đây chính là tệp khách hàng tiên phong sẵn sàng tham gia ngay vào **Chương trình Thí điểm 15 hộ gia đình tại TP.HCM**!

---

### SECTION 10: KẾ HOẠCH THÍ ĐIỂM 15 HỘ TP.HCM, CHIẾN LƯỢC TIẾP CẬN & LỘ TRÌNH PHÁT TRIỂN (`<PilotAndRoadmapSection />`)
- **Nguồn dữ liệu:** Slide 25, Slide 26, Slide 24, và Slide 03.
- **Bố cục UI:** Tổ chức thành 3 lớp thông tin từ gần đến xa: **(1) Tiêu điểm Thí điểm 15 Hộ TP.HCM** → **(2) Lộ trình 6 tháng T1–T6 & 3 Đồng hồ KPI + 4 Kênh tiếp cận** → **(3) Tầm nhìn 3 giai đoạn lớn (6 tháng → 1–2 năm → 3 năm+)**.
- **Nội dung chi tiết & Mở rộng:**
  - **1. Kế hoạch Thí điểm Thực tế tại TP.HCM (Slide 25):**
    - Khung ảnh `hcmc-neighborhood-pilot.webp` kết hợp 3 huy hiệu định lượng nổi bật:
      - **`15 Hộ gia đình`** *(100% Miễn phí & Tự nguyện tham gia)*
      - **`1 – 2 Phường trọng điểm`** *(Địa bàn TP. Hồ Chí Minh)*
      - **`100% Văn bản đồng thuận`** *(Tuân thủ chuẩn đạo đức & bảo mật dữ liệu)*
    - 3 Nguyên tắc triển khai thực địa:
      - **Tiêu chí tuyển chọn hộ:** Hộ gia đình đang sinh sống tại TP.HCM có ít nhất 01 người cao tuổi (**≥ 60 tuổi**) đang sinh hoạt hằng ngày tại nhà.
      - **Lý do chọn địa bàn gần trường tại TP.HCM:** Giúp đội ngũ sinh viên Điều dưỡng Văn Lang và cố vấn chủ động tiếp cận nhanh, tiết kiệm chi phí đi lại và dễ dàng bám sát hỗ trợ thực tế.
      - **Quy trình đo lường kết quả thật:** Bàn giao báo cáo mẫu P1–P3 hoàn chỉnh và gọi điện/kiểm tra lại sau **7–14 ngày** để đo tỷ lệ hộ thực sự bắt tay vào sửa chữa cải thiện ngôi nhà.
  - **2. Lộ trình thực thi 6 tháng kiểm chứng toàn diện & 3 Chỉ số KPI nghiệm thu (Slide 26):**
    - **Timeline 6 tháng (`T1` → `T6`):**
      - **`Tháng 1 (T1)` — Chuẩn hóa nền tảng:** Rà soát bảng kiểm chuyên môn cùng cố vấn Điều dưỡng & thiết lập quy trình biểu mẫu bảo mật dữ liệu.
      - **`Tháng 2 (T2)` — Đóng gói công cụ số:** Hoàn thiện hệ thống mã QR thông minh, biểu mẫu trực tuyến theo 4 khu vực và thiết kế mẫu báo cáo P1–P3 trực quan.
      - **`Tháng 3 (T3)` — Triển khai thực địa:** Tuyển chọn và tiến hành đánh giá thí điểm miễn phí cho đủ **15 hộ gia đình tại TP.HCM**.
      - **`Tháng 4 (T4)` — Đo lường & Tối ưu:** Gọi lại sau 7–14 ngày thu thập phản hồi thực tế, đo tỷ lệ cải thiện và tinh chỉnh các điểm nghẽn trải nghiệm.
      - **`Tháng 5 (T5)` — Kiểm chứng thương mại:** Thử nghiệm mức giá thực tế (`99k / 199k`), kiểm chứng quy trình thanh toán và hoàn thiện thủ tục pháp lý trước thu phí.
      - **`Tháng 6 (T6)` — Tổng kết & Mở rộng:** Đánh giá toàn diện bộ KPI 6 tháng, báo cáo hội đồng/nhà đầu tư và ra quyết định nhân rộng quy mô thương mại.
    - **3 Đồng hồ KPI Đo lường Thành công Giai đoạn Thí điểm (3 Radial Progress Gauges):**
      1. **`≥ 80%`** — Tỷ lệ hộ gia đình hoàn thành trọn vẹn biểu mẫu đánh giá QR mà không bỏ cuộc giữa chừng *(chứng minh công cụ dễ dùng)*.
      2. **`≥ 80%`** — Tỷ lệ gia đình hiểu rõ ý nghĩa và biết việc cần làm theo 3 mức ưu tiên **P1 – P2 – P3** sau khi đọc báo cáo *(chứng minh sản phẩm bàn giao dễ hiểu)*.
      3. **`≥ 60%`** — Tỷ lệ hộ gia đình **thực hiện thành công ít nhất ≥ 01 hạng mục cải thiện thực tế** trong vòng **14 ngày** *(chứng minh tác động phòng ngừa té ngã thật sự)*.
  - **3. Chiến lược Tiếp cận Khách hàng & Phễu Chuyển đổi 4 Bước (Slide 24):**
    - **4 Kênh tiếp cận gần gũi, chi phí thấp:**
      1. *Kênh trực tiếp:* Qua người thân, bạn bè, mạng lưới sinh viên Điều dưỡng và những người đang chăm sóc người cao tuổi.
      2. *Kênh cộng đồng:* Phối hợp cùng các Câu lạc bộ Người cao tuổi, Hội Phụ nữ, Tổ dân phố tại các phường địa phương.
      3. *Kênh số hóa:* Truyền thông giáo dục sức khỏe trên Zalo, mạng xã hội kết hợp tờ rơi, brochure gắn sẵn mã QR thông minh.
      4. *Kênh đối tác:* Đặt điểm chạm QR tại các cửa hàng thiết bị y tế/an toàn và đội ngũ thợ cải tạo sửa chữa nhà ở.
    - **Phễu chuyển đổi 4 bước đo lường chặt chẽ:**  
      `Bước 1: Tiếp cận đa kênh` ➔ `Bước 2: Quét & Đăng ký QR` ➔ `Bước 3: Hoàn thành đánh giá 4 khu vực` ➔ `Bước 4: Thực hiện ≥ 1 cải thiện an toàn tại nhà`.
  - **4. Tầm nhìn Chiến lược 3 Giai đoạn từ Kiểm chứng đến Dẫn đầu (Slide 03):**
    - **Giai đoạn 1 — Ngắn hạn (`6 Tháng`): Kiểm chứng thực tế**
      - Thí điểm thành công 15 hộ gia đình tại TP.HCM.
      - Chuẩn hóa bộ bảng kiểm đánh giá nhà Việt cùng đội ngũ cố vấn Điều dưỡng.
      - Đạt cột mốc vàng: `≥ 60%` hộ gia đình cải thiện không gian sống sau 14 ngày.
    - **Giai đoạn 2 — Trung hạn (`1 – 2 Năm`): Thương mại hóa B2C**
      - Vượt điểm hòa vốn vận hành với mục tiêu thương mại **`40+ đơn/tháng`** *(điểm hòa vốn lý thuyết ~39 đơn)*.
      - Chính thức mở rộng thương mại gói **Thăm nhà trực tiếp (`299.000đ`)** khi đáp ứng đủ nhân sự và điều kiện pháp lý.
      - Kết nối mạng lưới đối tác cung ứng thiết bị an toàn & thi công lắp đặt chuẩn hóa.
    - **Giai đoạn 3 — Dài hạn (`3 Năm+`): Hệ sinh thái B2B**
      - Đạt quy mô ổn định **`75+ đơn/tháng`**, tài chính **dương lũy kế bền vững**.
      - Mở rộng hợp tác B2B đánh giá định kỳ cùng các viện dưỡng lão, phòng khám lão khoa và cơ sở y tế.
      - Chuẩn hóa quy trình để nhân rộng mô hình GIA AN ra các đô thị lớn trên toàn quốc.

---

### SECTION 11: BỨC TRANH TÀI CHÍNH, HIỆU QUẢ ĐƠN VỊ & HỒ SƠ MỜI ĐỒNG HÀNH (`<FinancialsAndInvestorSection />`)
- **Nguồn dữ liệu:** Slide 23, Slide 27, Slide 28, Slide 30.
- **Bố cục UI:** Thiết kế chuẩn **"Executive Startup Financial Dashboard"** rõ ràng, minh bạch từng con số và giả định tài chính — cực kỳ thuyết phục trước Ban giám khảo khởi nghiệp, Quỹ ươm tạo đại học và Nhà đầu tư xã hội.
- **Nội dung chi tiết & Mở rộng:**
  - **Khối 1 — Mô hình Tăng trưởng Doanh thu 3 Tầng (Slide 23):**
    1. **Tầng 1 • Phí dịch vụ tư vấn B2C cốt lõi:** Thu phí trực tuyến qua mã QR thanh toán cho gói `99.000đ` và gói chủ lực `199.000đ`; đối với gói thăm nhà `299.000đ` áp dụng cơ chế đặt cọc trước **`30%`** để tối ưu lịch trình nhân sự.
    2. **Tầng 2 • Hoa hồng liên kết thiết bị & thi công (`5% – 10%`):** Nhận phí giới thiệu từ các cửa hàng thiết bị an toàn và đội thi công đạt chuẩn; **cam kết công khai 100% mức hoa hồng** trên báo cáo để gia đình hoàn toàn tin tưởng vào tính trung lập.
    3. **Tầng 3 • Hợp đồng B2B định kỳ:** Cung cấp gói đánh giá, kiểm toán an toàn không gian định kỳ và đào tạo phòng ngừa té ngã cho các cơ sở chăm sóc người cao tuổi, viện dưỡng lão tư nhân.
  - **Khối 2 — Ngân sách Khởi tạo Siêu Tinh Gọn (`3.000.000đ`) & Hiệu quả Đơn vị (Slide 27):**
    - **Cột trái — Biểu đồ phân bổ Dự toán Thí điểm 15 Hộ (`Tổng ngân sách: 3.000.000đ` — chỉ 200.000đ/hộ thí điểm):**
      - Rà soát chuyên môn & hỗ trợ nhân sự thực hiện (**`42,5%`**): **`1.275.000đ`**
      - Chi phí xăng xe, đi lại khảo sát/thăm 15 hộ (**`25,0%`**): **`750.000đ`**
      - Thiết kế, in ấn tờ rơi, brochure và ấn phẩm gắn mã QR (**`16,7%`**): **`500.000đ`**
      - Quỹ dự phòng vận hành phát sinh (**`15,8%`**): **`475.000đ`**
    - **Cột phải — 2 Thẻ Phân tích Điểm Hòa Vốn & Unit Economics:**
      - **Kịch bản chuẩn 50 đơn / tháng (`~1,7 đơn/ngày`):** Cơ cấu gồm **30 gói Cơ bản (`99k`) + 20 gói Chủ lực (`199k`)** mang lại doanh thu **`6,95 triệu đồng / tháng`** *(2.970.000đ + 3.980.000đ = 6.950.000đ)*.
      - **Điểm hòa vốn lý thuyết cực thấp: `~39 đơn / tháng`:** Với mức định phí vận hành tinh gọn giả định **`3,0 triệu đồng / tháng`**, dự án chỉ cần đạt khoảng 39 đơn trực tuyến mỗi tháng để tự nuôi sống bộ máy, và tạo ra **thặng dư vận hành `+0,9 triệu/tháng`** ngay tại mốc 50 đơn.
  - **Khối 3 — Dự phóng Tài chính 3 Năm thận trọng & minh bạch (Chỉ tính riêng 2 gói trực tuyến 99k & 199k — Slide 28):**
    - Biểu đồ cột kết hợp (Recharts Grouped Bar Chart) kèm bảng tóm tắt rõ ràng:

| Chỉ tiêu tài chính (Đơn vị: Triệu VNĐ) | Năm 1 *(Quy mô 20 đơn/tháng)* | Năm 2 *(Quy mô 50 đơn/tháng)* | Năm 3 *(Quy mô 75 đơn/tháng)* | Tổng kết sau 3 năm |
| :--- | :---: | :---: | :---: | :---: |
| **Doanh thu năm** | **`35,76 tr`** | **`83,40 tr`** | **`125,10 tr`** | `244,26 tr` |
| **Đầu tư năm đầu / Thặng dư vận hành** | **`-18,84 tr`**<br>*(Gồm 3,0 tr vốn thí điểm pilot)* | **`+10,80 tr`**<br>*(Vượt điểm hòa vốn)* | **`+34,20 tr`**<br>*(Tăng trưởng ổn định)* | **Dương lũy kế: `+26,16 tr`** |

    - **2 Ghi chú tài chính bắt buộc hiển thị nguyên vẹn (Slide 28):**
      - *📈 **Biên độ tăng trưởng lớn chưa cộng vào dự phóng (Upside Potential):** Toàn bộ bảng dự phóng thận trọng trên mới chỉ tính doanh thu từ 2 gói trực tuyến (`99k` & `199k`) — **chưa tính thêm** nguồn thu từ Gói thăm nhà `299.000đ`, hoa hồng đối tác thiết bị `5–10%` và các hợp đồng B2B.*
      - *ℹ️ **Giả định mô hình:** Kịch bản tính với định phí vận hành giả định `3 triệu đồng/tháng`; số liệu thặng dư là thặng dư vận hành trước thuế, chưa trừ lương toàn thời gian của nhóm sáng lập, phí cố vấn mở rộng và chi phí pháp lý phát sinh khi nâng cấp pháp nhân.*
  - **Khối 4 — Tổng kết 3 Điểm cốt lõi thuyết phục Nhà đầu tư & Lời mời Đồng hành (Slide 30):**
    1. **Thị trường thật & Nhu cầu cấp thiết:** `69,6%` ca té ngã diễn ra ngay tại nhà; `81,3%` gia đình mong mỏi có hướng dẫn thiết bị và giá minh bạch.
    2. **Khác biệt bền vững chuẩn Điều dưỡng:** Giám sát chuyên môn `100%`, hệ thống hóa lộ trình `P1–P3` độc lập, tuân thủ chặt chẽ Luật KBCB 2023 & Nghị định 13/2023/NĐ-CP.
    3. **Rủi ro tài chính thấp, cực dễ nhân rộng:** Vốn mồi thí điểm 15 hộ chỉ `3.000.000đ`; điểm hòa vốn chỉ `~39 đơn/tháng` nhờ công cụ số hóa QR.
    - **Dải CTA Mời Đồng Hành Chiến Lược:** Nút mở Form kết nối trực tiếp dành riêng cho 3 nhóm:  
      **`[1] Quỹ ươm tạo Khởi nghiệp`** • **`[2] Cố vấn Chuyên môn Điều dưỡng`** • **`[3] Đối tác Thiết bị An toàn & Thi công`**.

---

### SECTION 12: ĐỘI NGŨ THỰC HIỆN CIEN, QUẢN TRỊ CHẤT LƯỢNG & THÔNG ĐIỆP TRÁI TIM (`<TeamAndManifestoSection />`)
- **Nguồn dữ liệu:** Slide 29, Slide 31, Slide 32, thông tin trường/khoa từ Slide 01.
- **Bố cục UI:**
  - Phần 1: **Đội ngũ Nhóm CIEN & 3 Chốt chặn Quản trị Chất lượng** ("Phân công rõ người – rõ việc – rõ bước kiểm soát").
  - Phần 2: **Khối Tuyên ngôn Cảm xúc Khép lại Hành trình (Emotional Manifesto Banner)** kết hợp ảnh `manifesto-generations-hands.webp` và hệ thống Tab Form Hành động Kép (Dành cho Gia đình / Dành cho Đối tác & Nhà đầu tư).
- **Chi tiết Đội ngũ Nhóm CIEN — Khoa Điều Dưỡng, Trường Đại học Văn Lang (Slide 29):**

| Mã vị trí & Chức năng | Họ và Tên thành viên | Trách nhiệm cốt lõi trong vận hành dự án |
| :--- | :--- | :--- |
| **`01 • ĐIỀU PHỐI`** | **Nguyễn Ngọc Thanh Mụi** | Quản lý tổng thể tiến độ dự án, điều phối nguồn lực thí điểm và xây dựng quan hệ đối tác. |
| **`02 • CHUYÊN MÔN`** | **Lê Mỹ Duyên** | Xây dựng, chuẩn hóa bộ câu hỏi sàng lọc và bảng kiểm đánh giá 4 khu vực cùng Cố vấn Điều dưỡng. |
| **`03 • TRUYỀN THÔNG`** | **Phạm Ngọc Bảo Châu** | Triển khai khảo sát thực tế, vận hành kênh truyền thông giáo dục sức khỏe và kết nối cộng đồng địa phương. |
| **`04 • CÔNG NGHỆ`** | **Trần Thị Hải Vân** | Thiết kế hệ thống mã QR thông minh, quản trị biểu mẫu số hóa và bảo mật luồng dữ liệu khách hàng. |

- **3 Cam kết Quản trị Chất lượng Bất di bất dịch (Slide 29):**
  1. **`✓ 100% có văn bản đồng thuận trước khảo sát`**
  2. **`✓ Cố vấn chuyên môn duyệt mọi báo cáo trước khi gửi`**
  3. **`✓ Bảo mật tuyệt đối thông tin & hình ảnh khách hàng`**

- **Tuyên ngôn Kết nối Cảm xúc & Lời tri ân (Slide 31 & Slide 32):**
  > **“Chúng tôi không bán nỗi sợ té ngã — chúng tôi trao lại sự tự chủ cho tuổi già và sự bình an cho cả gia đình.”**  
  > *Một thay đổi nhỏ trong ngôi nhà hôm nay có thể giữ trọn một nụ cười, một bước chân vững vàng cho ông bà, cha mẹ ngày mai.*  
  > **Nhà an toàn – Gia đình an tâm • Khởi đầu từ trái tim người Điều dưỡng.**
  - Dòng tri ân trang trọng cuối Section (Slide 32): *“Nhóm CIEN trân trọng cảm ơn Quý Thầy Cô Khoa Điều Dưỡng – Trường Đại học Văn Lang, Quý Cố vấn, Nhà đầu tư và các Gia đình đã lắng nghe và đồng hành cùng GIA AN!”*

---

### FOOTER HỌC THUẬT & PHÁP LÝ (`<Footer />`)
- Logo **Trường Đại học Văn Lang | Khoa Điều Dưỡng** (`vlu-nursing-logo.png`) + Tên dự án **GIA AN — Nhóm thực hiện: CIEN** (`TP. Hồ Chí Minh, ngày 19 tháng 12 năm 2026`).
- Cụm **2 Mã QR tiện ích đặt tách biệt, ghi chú rõ ràng**: (1) **Mã QR Chia sẻ Trang Web** (`gia-an-website-qr.svg` + link tới `/qr` để tải bộ QR in ấn) và (2) **Mã QR Biểu mẫu Khảo sát** (`cien-survey-qr.jpg` kèm nút mở form trực tiếp).
- **Tuyên bố miễn trừ trách nhiệm y khoa & Bảo mật dữ liệu (Legal & Medical Footer Notice):**
  - *GIA AN là dịch vụ tư vấn đánh giá và sắp xếp ưu tiên cải thiện môi trường sống an toàn tại nhà (P1–P2–P3), tuân thủ Luật Khám bệnh, chữa bệnh 2023; không thay thế hoạt động khám, chẩn đoán hay điều trị y khoa.*
  - *Mọi dữ liệu khảo sát được thu thập trên cơ sở đồng thuận tự nguyện và bảo vệ nghiêm ngặt theo Nghị định 13/2023/NĐ-CP.*

---

## 7. HỆ THỐNG HIỆU ỨNG, CHUYỂN ĐỘNG & MICRO-INTERACTIONS

Chủ đề của dự án là **an toàn cho người cao tuổi và sự bình an của gia đình**, do đó mọi hiệu ứng giao diện phải tuân thủ triết lý **"Calm, Reassuring & Purposeful Motion" (Chuyển động êm ái, có chủ đích, không giật cục, không gây hoa mắt chóng mặt)**:

### 7.1. Thông số chuyển động chuẩn (Motion Tokens)
- **Easing Curve tiêu chuẩn:** `[0.22, 1, 0.36, 1]` (Custom cubic-bezier mượt tự nhiên như nhịp thở nhẹ, không bật nảy quá đà).
- **Thời lượng (Duration):**
  - Micro-interactions (hover thẻ, chuyển tab, đóng/mở tooltip): `180ms – 260ms`.
  - Section Reveal khi cuộn trang (`whileInView`): `500ms – 650ms`, dịch chuyển dọc rất nhẹ `y: 18px -> 0px` kèm `opacity: 0 -> 1` (`viewport={{ once: true, amount: 0.18 }}`).
  - Stagger danh sách thẻ (4 khu vực, 4 bước quy trình, 4 thành viên CIEN): `staggerChildren: 0.08`.

### 7.2. 6 Hiệu ứng tương tác điểm nhấn nâng tầm trải nghiệm
1. **Interactive House Hotspot & Room Sync (Section 03):**
   - Trên mô hình mặt cắt ngôi nhà phố 2 tầng, 4 điểm pin (`01 WC`, `02 Cầu thang`, `03 Bếp & Lối đi`, `04 Phòng ngủ`) có vòng lan tỏa mềm (`animate-ping` cực chậm `3s`, độ mờ `0.25`).
   - Khi hover hoặc click vào một điểm trên ngôi nhà, thẻ phân tích bên phải chuyển mượt sang phòng tương ứng với `layoutId="active-zone-indicator"` của thư viện `Motion`, đồng thời thanh tỷ lệ lo ngại (`75%`, `50%`, `37,5%`, `12,5%`) chạy đầy mượt mà.
2. **Interactive Sample Report Switcher — "Trước & Sau khi có Bản đồ P1–P2–P3" (Section 06):**
   - Cho phép người dùng bấm chuyển tab giữa **4 đầu ra bàn giao** (*[1] Bản đồ theo phòng* • *[2] Checklist P1–P2–P3* • *[3] Người phụ trách* • *[4] Lịch gọi lại 7–14 ngày*). Người xem có thể tick thử vào một mục `P1: Lắp tay vịn bồn cầu` để thấy thanh mức độ an toàn của căn phòng tăng lên trực quan!
3. **Animated Data Counters & Scroll-Triggered Charts (Sections 02, 04, 09, 10, 11):**
   - Các con số đinh (`69,6%`, `23,7%`, `51,6%`, `-26%`, `81,3%`, `3.000.000đ`, `+26,16 tr`) sử dụng hook đếm số mượt trong `1.1s` ngay lần đầu lọt vào khung nhìn, giữ cố định bề rộng bằng `tabular-nums` để không rung lắc bố cục.
   - Các vòng biểu đồ KPI (`≥80%`, `≥80%`, `≥60%`) vẽ nét tròn bằng thuộc tính SVG `pathLength` từ `0` đến giá trị mục tiêu.
4. **SVG Connected Journey Line (Sections 05 & 10):**
   - Đường kẻ nối giữa 4 bước vận hành (`01 -> 02 -> 03 -> 04`) và lộ trình 6 tháng (`T1 -> T6`) sáng dần màu Xanh Ngọc `#0F6E66` theo tiến độ cuộn hoặc bước đang chọn.
5. **Dual Smart QR Modals — Trình chiếu QR Website & Mở QR Khảo sát (Toàn trang):**
   - Nút **`Mã QR Web`** mở `<WebsiteQrShareModal />` hiển thị mã QR truy cập trực tiếp trang web cỡ lớn để cả hội trường quét từ xa, kèm nút sao chép link & tải file `PNG 2048px` / `SVG`.
   - Nút **`Khảo sát Nhà Ngay`** mở Trạm QR khảo sát (`cien-survey-qr.jpg`) hoặc dẫn thẳng tới biểu mẫu trực tuyến cho người dùng đang truy cập bằng điện thoại.
6. **Elder-Friendly Accessibility Guard (`prefers-reduced-motion` & `A+` Mode):**
   - Sử dụng `useReducedMotion()` của `Motion`: Nếu thiết bị của người dùng bật giảm chuyển động hoặc người dùng kích hoạt chế độ **`A+` (Chữ lớn cho Ông Bà)**, toàn bộ hiệu ứng trượt `y` được tự động rút về `opacity` thuần túy nhẹ nhàng, đảm bảo an toàn thị giác tuyệt đối cho người cao tuổi tiền đình yếu.

---

## 8. KIẾN TRÚC DỮ LIỆU TYPESCRIPT & TỔ CHỨC THƯ MỤC MÃ NGUỒN

### 8.1. Cấu trúc thư mục chuẩn (Clean Modular Architecture)

```text
f:\KHOI\CIEN\                                 # Thư mục gốc dự án (Workspace Root)
├── Nhom CIEN du an  final.pdf                # Tài liệu 32 slides thuyết trình gốc của nhóm CIEN
├── plan.md                                   # Bản kế hoạch kiến trúc & đặc tả kỹ thuật toàn diện này
├── public/
│   ├── images/
│   │   ├── original/                         # Tài nguyên trích xuất nguyên bản từ PDF
│   │   │   ├── vlu-nursing-logo.png          # Logo ĐH Văn Lang | Khoa Điều Dưỡng (xref=7, RGBA trong suốt)
│   │   │   ├── vlu-nursing-campus.jpg        # Tòa nhà Khoa Điều Dưỡng VLU (xref=5)
│   │   │   └── cien-survey-qr.jpg            # Mã QR biểu mẫu khảo sát thực tế từ Slide 14 (xref=265)
│   │   └── editorial/                        # Trọn bộ 10 ảnh/minh họa nhà phố & gia đình Việt (.webp)
│   │       ├── hero-vietnamese-home-safety.webp
│   │       ├── urban-daytime-elderly-alone.webp
│   │       ├── vietnamese-house-4zones-cutaway.webp
│   │       ├── nursing-supervision-consultation.webp
│   │       ├── hcmc-neighborhood-pilot.webp
│   │       ├── manifesto-generations-hands.webp
│   │       ├── zone-bathroom.webp
│   │       ├── zone-stairs.webp
│   │       ├── zone-kitchen-hallway.webp
│   │       └── zone-bedroom.webp
│   ├── qr/                                   # Bộ Mã QR Truy cập Trực tiếp Website (sinh tự động & kiểm chứng quét)
│   │   ├── gia-an-website-qr.svg             # File Vector in ấn Standee / phóng màn chiếu LED không vỡ nét
│   │   ├── gia-an-website-qr-2048.png        # File PNG 2048x2048 độ phân giải cao chèn Slide / Zalo
│   │   ├── gia-an-website-qr-card.png        # Thẻ QR hoàn chỉnh 1200x1500 có khung thương hiệu GIA AN & URL chữ
│   │   └── qr-meta.json                      # Metadata đồng bộ URL đích & thời điểm tạo mã
│   └── og-gia-an-zalo-share.jpg              # Ảnh preview 1200x630 khi chia sẻ link qua Zalo / Facebook
├── scripts/
│   ├── extract_pdf_assets.py                 # Trích xuất 3 tài nguyên gốc từ PDF kèm xử lý kênh alpha smask
│   ├── decode_survey_qr.mjs                  # Giải mã URL khảo sát gốc từ cien-survey-qr.jpg (https://q.me-qr.com/du5a4bju)
│   ├── generate_website_qr.mjs               # Tạo tự động trọn bộ 3 ấn phẩm Mã QR Website (SVG + PNG 2048 + Card)
│   ├── verify_qr_scannability.mjs            # Tự động quét kiểm định lại các file PNG QR bằng jsQR
│   ├── serve_static.mjs                      # Máy chủ preview gói tĩnh out/ hỗ trợ cleanUrls như Production
│   └── deploy_vercel_and_sync_qr.mjs         # Pipeline 1 lệnh (npm run deploy:live): Deploy -> Khóa URL -> Sinh QR -> Redeploy
├── src/
│   ├── app/
│   │   ├── globals.css                       # Tailwind CSS v4 @theme tokens & chế độ chữ lớn [data-text-scale="senior"]
│   │   ├── layout.tsx                        # Khai báo font Lora + Be Vietnam Pro, Metadata SEO/Zalo OpenGraph, JSON-LD
│   │   ├── page.tsx                          # Trang chủ lắp ghép mạch lạc 12 Sections
│   │   └── qr/
│   │       └── page.tsx                      # Trang đích trình chiếu Mã QR Website toàn màn hình (/qr) & tải bộ ấn phẩm QR
│   ├── components/
│   │   ├── layout/
│   │   │   ├── ActionContext.tsx             # Quản lý trạng thái mở Modal QR & điều hướng cuộn mượt tới Form đăng ký
│   │   │   ├── Navbar.tsx                    # Sticky Header + Nút chữ lớn A/A+ + Nút Mã QR Web + CTA Khảo sát
│   │   │   ├── Footer.tsx                    # Footer Học thuật VLU + Tuyên bố pháp lý + Cụm 2 QR tách biệt
│   │   │   ├── WebsiteQrShareModal.tsx       # Modal trình chiếu & tải Mã QR truy cập trực tiếp Website
│   │   │   └── QrSurveyModal.tsx             # Modal hiển thị Mã QR khảo sát (Slide 14) + Nút điền trực tiếp trên Mobile
│   │   ├── sections/                         # 12 Sections độc lập, rõ trách nhiệm
│   │   │   ├── 01-HeroSection.tsx
│   │   │   ├── 02-EvidenceAndUrbanReality.tsx
│   │   │   ├── 03-InteractiveHomeRiskZones.tsx
│   │   │   ├── 04-CustomerInsightsSection.tsx
│   │   │   ├── 05-SolutionWorkflowAndQR.tsx
│   │   │   ├── 06-DeliverablePreviewSection.tsx
│   │   │   ├── 07-CompetitiveBlueOceanSection.tsx
│   │   │   ├── 08-ClinicalAndLegalGovernance.tsx
│   │   │   ├── 09-PricingAndWtpSection.tsx
│   │   │   ├── 10-PilotAndRoadmapSection.tsx
│   │   │   ├── 11-FinancialsAndInvestorSection.tsx
│   │   │   └── 12-TeamAndManifestoSection.tsx
│   │   ├── charts/                           # 5 biểu đồ dữ liệu chuyên biệt
│   │   │   ├── FallEvidenceDonut.tsx         # Biểu đồ 69,6% ca té ngã tại nhà (Slide 5)
│   │   │   ├── SurveyDemandBars.tsx          # Biểu đồ khảo sát N=16 (Slide 8)
│   │   │   ├── WtpComparisonChart.tsx        # Biểu đồ mức sẵn sàng chi trả 199k & 299k (Slide 22)
│   │   │   ├── PilotBudgetChart.tsx          # Biểu đồ ngân sách 3.000.000đ (Slide 27)
│   │   │   └── ThreeYearFinanceChart.tsx     # Biểu đồ dự phóng 3 năm +26,16 tr (Slide 28)
│   │   └── ui/
│   │       └── MotionPrimitives.tsx          # Reveal, AnimatedCounter (tabular-nums) & SectionHeading tôn trọng A+
│   ├── data/
│   │   └── cien-project-data.ts              # Single Source of Truth chứa 100% nội dung & số liệu từ 32 slides
│   ├── hooks/
│   │   └── useSeniorTextScale.ts             # Hook quản lý & lưu localStorage chế độ chữ lớn A/A+
│   ├── lib/
│   │   └── utils.ts                          # Hàm gộp class clsx + tailwind-merge
│   └── types/
│       └── project.ts                        # TypeScript Interfaces chặt chẽ cho toàn bộ dữ liệu
├── .gitignore
├── .vercelignore                             # Loại trừ file PDF gốc nặng khi tải gói deploy lên Vercel
├── next.config.ts                            # Cấu hình output: "export" xuất gói tĩnh siêu tốc
├── postcss.config.mjs                        # Cấu hình @tailwindcss/postcss v4
├── vercel.json                               # Cấu hình cleanUrls & Cache-Control cho /qr/*
├── package.json
└── tsconfig.json
```

### 8.2. Định nghĩa TypeScript Schema cốt lõi (`src/types/project.ts`)
Tách bạch hoàn toàn dữ liệu khỏi tầng giao diện giúp Developer không bao giờ gõ nhầm số liệu vào JSX và dễ dàng cập nhật số liệu mới sau khi nhóm CIEN hoàn thành đợt thí điểm 15 hộ:

```typescript
export type PriorityCode = "P1" | "P2" | "P3";

export interface ScientificMetric {
  id: string;
  value: string;          // VD: "69,6%", "23,7%", "51,6%", "-26%"
  numericTarget: number;  // Dùng cho hiệu ứng đếm số: 69.6, 23.7, 51.6, -26
  label: string;
  expandedExplanation: string;
  subNote?: string;       // VD: "128/539 người trong 12 tháng"
}

export interface HomeRiskZone {
  order: "01" | "02" | "03" | "04";
  slug: "bathroom" | "staircase" | "kitchen-hallway" | "bedroom";
  name: string;
  concernRatePercent: number; // 75, 50, 37.5, 12.5
  slideSummary: string;
  clinicalExplanation: string;
  recommendedPriority: PriorityCode;
  sampleInterventions: string[];
  hotspotCoords: { xPercent: number; yPercent: number };
  imageSrc: string;
}

export interface ServicePackage {
  id: "basic-99k" | "personalized-199k" | "home-visit-299k";
  badge: string;
  name: string;
  priceVnd: number;       // 99000 | 199000 | 299000
  priceFormatted: string; // "99.000đ" | "199.000đ" | "299.000đ"
  isFlagship: boolean;
  isExperimental?: boolean;
  legalNote?: string;
  features: string[];
  expandedValueNote: string;
}

export interface FinancialYearProjection {
  yearLabel: string;       // "Năm 1" | "Năm 2" | "Năm 3"
  ordersPerMonth: number;  // 20 | 50 | 75
  annualRevenueMillion: number;   // 35.76 | 83.40 | 125.10
  netOperatingMillion: number;    // -18.84 | 10.80 | 34.20
  note: string;
}

export interface TeamMember {
  code: "01" | "02" | "03" | "04";
  department: "ĐIỀU PHỐI" | "CHUYÊN MÔN" | "TRUYỀN THÔNG" | "CÔNG NGHỆ";
  fullName: string;
  slideRole: string;
  expandedResponsibility: string;
}
```

### 8.3. Cấu hình SEO, Zalo OpenGraph & Structured Data (`src/app/layout.tsx`)
Vì khảo sát tại **Slide 10** chỉ ra **`68,8%` con cháu tìm hiểu và chia sẻ dịch vụ qua Zalo và mạng xã hội**, thẻ chia sẻ link (Link Preview) phải được chăm chút hoàn hảo:
- **`title`:** `GIA AN — Giải Pháp Thiết Kế Môi Trường Sống An Toàn Tại Nhà Cho Người Cao Tuổi | Nhóm CIEN (ĐH Văn Lang)`
- **`description`:** `Biến nỗi lo té ngã thành Bản đồ an toàn theo phòng & Thứ tự ưu tiên P1–P2–P3 chuẩn Điều dưỡng. Giám sát chuyên môn 100%, chi phí minh bạch từ 99.000đ. Đăng ký thí điểm miễn phí tại TP.HCM.`
- **`openGraph.images`:** Ảnh `1200×630px` thiết kế riêng hiển thị rõ thông điệp *"69,6% ca té ngã ở người cao tuổi xảy ra ngay tại nhà — Bảo vệ Ông Bà cùng GIA AN (Khoa Điều Dưỡng ĐH Văn Lang)"* để khi dán link vào khung chat gia đình trên Zalo, cả nhà đều muốn bấm vào xem ngay.

---

## 9. CHIẾN LƯỢC HOSTING, LINK TRUY CẬP CỤ THỂ & HỆ THỐNG TẠO MÃ QR TRUY CẬP WEBSITE

Để phục vụ trực tiếp buổi thuyết trình dự án của nhóm CIEN (ngày 19/12/2026), cũng như hoạt động phát tờ rơi, brochure và chia sẻ qua Zalo cho các hộ gia đình tại TP.HCM, trang web bắt buộc phải có **link truy cập công khai ổn định, tốc độ cao** và **hệ thống mã QR truy cập trực tiếp vào trang web** đạt chuẩn in ấn lẫn trình chiếu hội trường.

---

### 9.1. Quy ước phân biệt rõ 2 loại Mã QR trong hệ sinh thái GIA AN
Để cả nhóm thực hiện, người dùng và Developer không bao giờ nhầm lẫn, hệ thống phân tách minh bạch 2 mã QR với 2 vai trò bổ trợ nhau:

| Tiêu chí đối chiếu | **MÃ QR #1: QR Truy Cập Trực Tiếp Website GIA AN**<br>*(Tạo mới theo yêu cầu bổ sung của nhóm)* | **MÃ QR #2: QR Biểu Mẫu Khảo Sát 4 Khu Vực**<br>*(Trích xuất từ Slide 14 — `cien-survey-qr.jpg`)* |
| :--- | :--- | :--- |
| **Đích đến sau khi quét** | Mở trực tiếp **Trang Web Truyền Thông Dự Án GIA AN** (VD: `https://gia-an-cien.vercel.app`). | Mở trực tiếp **Biểu mẫu điền khảo sát đánh giá ngôi nhà** của nhóm CIEN. |
| **Bối cảnh sử dụng thực tế** | • Chèn vào **Slide mở đầu & Slide cảm ơn cuối buổi thuyết trình** để Ban giám khảo, Giảng viên, Nhà đầu tư quét xem toàn bộ dự án.<br>• In trên **Poster, Standee, Tờ rơi, Namecard** truyền thông.<br>• Bật phóng lớn ngay trên trang web (`/qr` hoặc Modal) để chia sẻ nhanh. | • Đặt tại **Section 05 (Trạm Khảo sát)** bên trong trang web.<br>• Dùng khi hộ gia đình muốn bắt đầu điền thông tin 4 phòng ngay lập tức. |
| **Xử lý UX thông minh trên điện thoại** | Quét từ Camera thường hoặc Zalo đều mở mượt trang web chuẩn giao diện Mobile trong `< 1 giây` (không cần đăng nhập). | **Lưu ý UX cực quan trọng:** Người dùng quét **QR #1** đã đang xem web *trên chính điện thoại của họ* nên không thể lấy camera quét màn hình của chính mình. Vì vậy, tại Section 05, cạnh ảnh **QR #2** bắt buộc giải mã sẵn link đích để đặt nút bấm trực tiếp **`[Điền Biểu Mẫu Khảo Sát Ngay Trên Điện Thoại]`**! |

---

### 9.2. Đề xuất Giải pháp Hosting & Định danh Link Truy Cập Cụ Thể Tối Ưu Nhất

#### A. Đánh giá & Lựa chọn Nền tảng Hosting (`0đ` chi phí – Tải tức thì – Không bao giờ sập khi quét đồng loạt)
Với đặc thù một trang web truyền thông dự án giàu tương tác đồ họa, biểu đồ và có thời điểm cao điểm (50–200 người trong hội trường cùng giơ điện thoại quét QR truy cập trong cùng 5 giây), kiến trúc tối ưu nhất là **Static Prerendered / Edge CDN Hosting** (không dùng Free VPS/Shared Hosting hay gói Render/Heroku miễn phí vốn bị "ngủ đông / cold-start 30–50 giây" khiến người quét QR tưởng web lỗi!):

| Phương án Hosting | Link truy cập cụ thể đề xuất | Tốc độ tại Việt Nam | Chi phí | Vai trò khuyến nghị trong dự án |
| :--- | :--- | :---: | :---: | :--- |
| **1. Vercel Production Edge**<br>*(Khuyên dùng chính thức #1)* | **`https://gia-an-cien.vercel.app`**<br>*(Dự phòng nếu trùng tên: `https://giaan-cien.vercel.app`)* | `< 50ms` (Edge PoP Singapore / Hong Kong) | **`0đ`**<br>(Miễn phí trọn đời gói Hobby) | **Production Host chính thức:** Tương thích gốc 100% với Next.js (cùng công ty phát triển), tự động cấp chứng chỉ bảo mật **HTTPS/SSL** (bắt buộc để Zalo không hiện cảnh báo chặn link), băng thông `100GB/tháng` dư sức phục vụ hàng chục nghìn lượt truy cập. |
| **2. Cloudflare Pages**<br>*(Phương án dự phòng/song song)* | **`https://gia-an-cien.pages.dev`** | `< 35ms` (Edge PoP TP.HCM / Hà Nội) | **`0đ`**<br>(Băng thông không giới hạn) | **Mirror dự phòng siêu tốc:** Nhờ cấu hình `output: "export"` của Next.js, cùng một bộ code có thể xuất tĩnh lên Cloudflare Pages chỉ bằng 1 lệnh nếu nhóm muốn có thêm 1 đường link dự phòng tuyệt đối an toàn. |
| **3. Tên miền riêng (Tương lai)** | `https://giaan.vn` hoặc `https://giaancien.vn` | `< 35ms` | `~250k–450k/năm` (khi thương mại hóa GĐ2) | **Mở rộng dài hạn không hỏng QR cũ:** Khi dự án bước sang Tháng 5 (Giai đoạn thu phí thương mại), có thể trỏ tên miền `.vn` vào cùng Project Vercel. Link `https://gia-an-cien.vercel.app` đã in trên mã QR tờ rơi cũ vẫn hoạt động vĩnh viễn hoặc tự động chuyển hướng `301 Redirect` mượt sang tên miền `.vn`! |

#### B. Nguyên tắc "Khóa Cứng Production URL" (Tuyệt đối không dùng Preview URL cho Mã QR!)
Khi deploy lên Vercel, hệ thống sinh ra 2 loại đường dẫn:
1. *Deployment Preview URL* (VD: `gia-an-cien-git-main-abc123.vercel.app`) — thay đổi hoặc dài dòng, **TUYỆT ĐỐI KHÔNG** dùng làm mã QR.
2. **Fixed Production Domain Alias (`https://gia-an-cien.vercel.app`)** — đường dẫn cố định duy nhất, dù sau này nhóm sửa câu chữ, cập nhật kết quả 15 hộ thí điểm và `git push` / `vercel --prod` bao nhiêu lần thì **link này và Mã QR đã in ra giấy vẫn giữ nguyên giá trị 100%!**

#### C. Cấu hình Kỹ thuật để Hosting & Zalo Link Preview hoạt động hoàn hảo
1. **Biến môi trường chuẩn hóa (`.env.production`):**
   ```ini
   NEXT_PUBLIC_SITE_URL=https://gia-an-cien.vercel.app
   ```
2. **Cấu hình `metadataBase` trong `src/app/layout.tsx`:**
   ```typescript
   export const metadata: Metadata = {
     metadataBase: new URL(
       process.env.NEXT_PUBLIC_SITE_URL || "https://gia-an-cien.vercel.app"
     ),
     alternates: { canonical: "/" },
     // Giúp bot của Zalo & Facebook luôn đọc được đường dẫn tuyệt đối (https://.../og-gia-an-zalo-share.jpg)
   };
   ```
3. **Cấu hình Header bảo mật & Cache tối ưu (`vercel.json`):**
   ```json
   {
     "cleanUrls": true,
     "trailingSlash": false,
     "headers": [
       {
         "source": "/qr/(.*)",
         "headers": [
           { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
         ]
       }
     ]
   }
   ```

---

### 9.3. Giải pháp Tạo Mã QR Truy Cập Trực Tiếp Trang Web (Chuẩn In Ấn, Hội Trường & Tích Hợp Web)

#### A. Tiêu chuẩn kỹ thuật để Mã QR quét nhạy tức thì từ xa & trên mọi dòng máy cũ
Nhiều mã QR tự tạo bằng công cụ miễn phí trên mạng gặp lỗi: *nhồi URL quá dài làm ô vuông nhỏ li ti khó quét từ hàng ghế cuối hội trường*, *màu quá nhạt*, hoặc *hết hạn sau 14 ngày do qua link rút gọn trung gian (Dynamic QR trả phí)*. Giải pháp trong plan này khắc phục triệt để 100%:

1. **Mã hóa Trực tiếp URL Gốc Ngắn Gọn (Direct Static Encoding — Không bao giờ hết hạn!):**
   - Mã hóa thẳng chuỗi `https://gia-an-cien.vercel.app` (chỉ 30 ký tự, không qua bất kỳ dịch vụ rút gọn trung gian nào có rủi ro hết hạn hay chèn quảng cáo).
   - Chuỗi ngắn 30 ký tự tạo ra lưới QR phiên bản thấp (Version 3–4), các khối ô vuông **to, thưa và cực kỳ sắc nét**, giúp Ban giám khảo ngồi cách màn chiếu 4–6 mét vẫn quét ăn ngay trong `< 0.3 giây`.
2. **Mức sửa lỗi cao nhất `Error Correction Level H (30%)`:**
   - Cho phép khôi phục dữ liệu ngay cả khi 30% bề mặt mã bị che khuất hoặc giấy tờ rơi bị gấp nếp.
   - Nhờ `Level H`, có thể đặt một huy hiệu nhỏ tinh tế chữ **`GIA AN`** (kích thước tối đa `18%` chiều rộng QR, có viền đệm trắng sạch) ở chính giữa tâm mã QR để tăng nhận diện thương hiệu mà không ảnh hưởng tốc độ quét.
3. **Độ tương phản chuẩn ISO/IEC 18004 (`> 13:1`):**
   - Màu điểm QR: **Xanh Đen Điều Dưỡng Đậm (`#0B3B36`)** trên nền **Trắng Tinh (`#FFFFFF`)** (tuyệt đối không làm QR nền tối điểm sáng vì camera điện thoại Android phổ thông của người cao tuổi dễ không nhận diện được QR đảo màu).
   - Vùng biên trắng an toàn (**Quiet Zone**): Bắt buộc để lề `margin: 4` modules xung quanh mã.

#### B. Trọn bộ 3 Ấn phẩm Mã QR Tự Động Xuất Ra Cho Nhóm CIEN (`public/qr/`)
Developer viết script `scripts/generate_website_qr.mjs` (chạy bằng lệnh `npm run qr:generate`) để tự động xuất đồng bộ 3 file từ chính biến `NEXT_PUBLIC_SITE_URL`:

| Tên file xuất tự động | Định dạng & Kích thước | Mục đích sử dụng thực tế cho nhóm CIEN |
| :--- | :--- | :--- |
| **`gia-an-website-qr.svg`** | Vector `SVG` vô cực | Gửi nhà in làm Standee, Poster khổ A1/A0, Backdrop sự kiện hoặc phóng toàn màn hình LED hội trường — sắc nét tuyệt đối ở mọi kích cỡ. |
| **`gia-an-website-qr-2048.png`** | Ảnh `PNG` `2048 × 2048 px` (300 DPI) | Kéo-thả trực tiếp vào **Slide PowerPoint thuyết trình** của nhóm, gửi nhanh qua khung chat Zalo hoặc đính kèm tài liệu Word/PDF nộp hội đồng. |
| **`gia-an-website-qr-card.png`** | Thẻ đồ họa hoàn chỉnh `1200 × 1500 px` | Thẻ QR thiết kế sẵn khung thẩm mỹ đồng bộ giao diện web: Tiêu đề *"GIA AN — Nhà An Toàn, Gia Đình An Tâm"*, Mã QR ở trung tâm, hướng dẫn *"Mở Zalo hoặc Camera điện thoại để truy cập Website Dự Án"* và in rõ dòng chữ **`gia-an-cien.vercel.app`** ở chân thẻ cho người muốn nhập tay. |

<details>
<summary><strong>Mã nguồn chuẩn `scripts/generate_website_qr.mjs` (Tự động sinh đủ cả 3 ấn phẩm: SVG + PNG 2048 + Thẻ QR 1200×1500)</strong></summary>

```javascript
import fs from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";
import QRCode from "qrcode";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") ||
  "https://gia-an-cien.vercel.app";

const OUT_DIR = path.resolve("public/qr");

async function generateWebsiteQrAssets() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  const qrOptions = {
    errorCorrectionLevel: "H", // Sửa lỗi 30% - quét siêu nhạy kể cả từ xa hoặc có nhãn tâm
    margin: 4,                 // Quiet zone chuẩn ISO 4 modules
    color: {
      dark: "#0B3B36",         // Xanh đen Điều dưỡng độ tương phản > 13.5:1
      light: "#FFFFFF",        // Nền trắng tinh tương thích 100% camera cũ
    },
  };

  const svgPath = path.join(OUT_DIR, "gia-an-website-qr.svg");
  const pngPath = path.join(OUT_DIR, "gia-an-website-qr-2048.png");
  const cardPath = path.join(OUT_DIR, "gia-an-website-qr-card.png");

  // 1. Xuất Vector SVG cho in ấn khổ lớn & màn chiếu hội trường
  const svgString = await QRCode.toString(SITE_URL, { ...qrOptions, type: "svg" });
  await fs.writeFile(svgPath, svgString, "utf8");

  // 2. Xuất PNG 2048x2048 sắc nét 300 DPI cho Slide PowerPoint & Zalo
  await QRCode.toFile(pngPath, SITE_URL, { ...qrOptions, width: 2048 });

  // 3. Xuất Thẻ Poster QR hoàn chỉnh 1200x1500 có khung thương hiệu & URL chữ bên dưới (qua Python PIL)
  const displayHost = SITE_URL.replace(/^https?:\/\//, "");
  const pyCardScript = `
from PIL import Image, ImageDraw, ImageFont
card = Image.new("RGB", (1200, 1500), (250, 248, 245))
draw = ImageDraw.Draw(card)
draw.rounded_rectangle([48, 48, 1152, 1452], radius=44, outline=(230, 223, 213), width=4, fill=(255, 255, 255))
draw.rounded_rectangle([48, 48, 1152, 310], radius=44, fill=(15, 110, 102))
draw.rectangle([48, 240, 1152, 310], fill=(15, 110, 102))
f_badge = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 24)
f_title = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 64)
f_sub = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 30)
f_cta = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 32)
f_url = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 34)
def center_text(y, text, font, fill):
    bbox = draw.textbbox((0, 0), text, font=font)
    draw.text(((1200 - (bbox[2] - bbox[0])) / 2, y), text, font=font, fill=fill)
center_text(86, "NHÓM CIEN • KHOA ĐIỀU DƯỠNG ĐH VĂN LANG", f_badge, (186, 236, 224))
center_text(132, "DỰ ÁN GIA AN", f_title, (255, 255, 255))
center_text(222, "Nhà an toàn – Gia đình an tâm", f_sub, (250, 248, 245))
qr_img = Image.open(r"${pngPath.replace(/\\/g, "\\\\")}").convert("RGB").resize((760, 760), Image.Resampling.NEAREST)
draw.rounded_rectangle([196, 366, 1004, 1174], radius=32, outline=(15, 110, 102), width=4, fill=(255, 255, 255))
card.paste(qr_img, (220, 390))
draw.rounded_rectangle([512, 728, 688, 812], radius=20, fill=(255, 255, 255), outline=(15, 110, 102), width=4)
center_text(752, "GIA AN", f_cta, (15, 110, 102))
center_text(1220, "Quét mã bằng Zalo hoặc Camera điện thoại", f_cta, (24, 34, 47))
center_text(1268, "để truy cập trực tiếp Trang Web Dự Án", f_sub, (67, 80, 96))
draw.rounded_rectangle([180, 1334, 1020, 1408], radius=22, fill=(230, 244, 242))
center_text(1352, "${displayHost}", f_url, (15, 110, 102))
card.save(r"${cardPath.replace(/\\/g, "\\\\")}", "PNG", optimize=True)
`;
  execFileSync("python", ["-c", pyCardScript], { stdio: "inherit" });

  // 4. Xuất manifest metadata để Frontend đọc chính xác URL & thời điểm cập nhật
  await fs.writeFile(
    path.join(OUT_DIR, "qr-meta.json"),
    JSON.stringify(
      {
        targetUrl: SITE_URL,
        generatedAt: new Date().toISOString(),
        files: {
          svg: "/qr/gia-an-website-qr.svg",
          pngHighRes: "/qr/gia-an-website-qr-2048.png",
          brandedCard: "/qr/gia-an-website-qr-card.png",
        },
      },
      null,
      2
    ),
    "utf8"
  );

  console.log(`✅ Đã tạo trọn bộ 3 ấn phẩm Mã QR Website cho URL: ${SITE_URL}`);
}

generateWebsiteQrAssets();
```
</details>

#### C. Tích hợp Chế độ Trình chiếu & Tải Mã QR Ngay Trên Giao Diện Website
Ngoài bộ file tĩnh xuất sẵn cho nhóm chèn vào Slide, bản thân trang web cũng tích hợp **2 điểm chạm Mã QR Website cực kỳ tiện lợi**:
1. **Modal `<WebsiteQrShareModal />` trên thanh Navbar (Nút `"Mã QR Web"`):**
   - Khi nhóm CIEN đang mở trang web demo trực tiếp trên máy chiếu trước hội đồng, chỉ cần bấm 1 nút **`Mã QR Web`** trên góc phải thanh điều hướng → Một thẻ QR lớn `360×360px` hiện ra sắc nét giữa màn hình nền tối mờ sang trọng để cả khán phòng giơ điện thoại quét trải nghiệm ngay lập tức!
   - Đi kèm 3 nút thao tác nhanh bên dưới mã QR:
     - **`[Sao chép Link Website]`** (Copy `https://gia-an-cien.vercel.app` kèm thông báo Toast *"Đã sao chép đường dẫn!"*).
     - **`[Tải QR chất lượng cao (PNG)]`** (Tải ngay file `gia-an-website-qr-2048.png`).
     - **`[Tải QR in ấn (SVG)]`** (Tải ngay file `gia-an-website-qr.svg`).
2. **Trang đích chuyên biệt `https://gia-an-cien.vercel.app/qr` (`src/app/qr/page.tsx`):**
   - Một trang gọn đẹp hiển thị sẵn Thẻ Mã QR Truy cập Website toàn khung hình + toàn bộ bộ file tải về (PNG, SVG, Thẻ QR in tờ rơi) để bất kỳ thành viên nào trong nhóm CIEN (Thanh Mụi, Mỹ Duyên, Bảo Châu, Hải Vân) mở điện thoại lên cũng lấy được ngay file QR chuẩn đem đi in hoặc gửi đối tác mà không cần lục tìm trong máy tính!

---

### 9.4. Quy trình Khép kín 5 Bước: Từ Deploy Lấy Link Thật → Sinh Mã QR → Kiểm Chứng Quét Thật

```mermaid
flowchart LR
    B1["Bước 1: Build & Kiểm tra Local (next build 0 lỗi)"] --> B2["Bước 2: Deploy Production lên Vercel & Ghim tên miền cố định (https://gia-an-cien.vercel.app)"]
    B2 --> B3["Bước 3: Xác nhận Link sống HTTP 200 & Chạy npm run qr:generate với đúng URL thật"]
    B3 --> B4["Bước 4: Cập nhật bản Build có chứa bộ file /public/qr/* lên Production"]
    B4 --> B5["Bước 5: Quét kiểm chứng thực tế bằng Camera iPhone, Android & Zalo QR -> Bàn giao Link + Bộ QR"]
```

- **Quy tắc Vàng & Tự động hóa 1 Lệnh (`npm run deploy:live`):**
  - **Không bao giờ giữ mã QR lệch với đường dẫn Production thực tế!** Dự án đã tích hợp sẵn script tự động khép kín `scripts/deploy_vercel_and_sync_qr.mjs`: chỉ cần chạy **`npm run deploy:live`**, hệ thống sẽ tự động kiểm tra đăng nhập Vercel (`npx vercel@39.2.0 login` nếu chưa đăng nhập), deploy lấy Production Domain chính thức (VD: `https://gia-an-cien.vercel.app`), ghi vào `.env.production`, chạy `generate_website_qr.mjs` + `verify_qr_scannability.mjs` (tự động dùng `jsQR` quét kiểm tra lại file PNG & Thẻ QR), build lại gói `out/` và đẩy bản đồng bộ 100% cuối cùng lên Production.
  - Ngoài ra, trên giao diện Web (`<WebsiteQrShareModal />` và trang `/qr`), mã QR hiển thị trực tiếp cũng tự động đồng bộ động theo `window.location.origin` thực tế của trình duyệt, đảm bảo dù host trên Vercel, Cloudflare Pages hay tên miền riêng `.vn` thì mã QR trình chiếu trên màn hình luôn dẫn chính xác 100% vào trang web hiện hành!

---

## 10. LỘ TRÌNH TRIỂN KHAI KỸ THUẬT (7 PHA) & CHECKLIST NGHIỆM THU

Developer thực hiện tuần tự theo **7 Pha** dưới đây để đảm bảo từ khâu thiết kế, lập trình đến hosting và bàn giao mã QR đều hoàn hảo, không sai sót:

### Pha 1: Khởi tạo Dự án, Trích xuất Tài nguyên Gốc & Giải mã Link Khảo sát
- [x] Khởi tạo dự án Next.js `15.5.31` (App Router, `output: "export"`) với TypeScript strict & Tailwind CSS `4.0.9`.
- [x] Cài đặt đầy đủ thư viện: `motion`, `lucide-react`, `recharts`, `react-hook-form`, `zod`, `@hookform/resolvers`, `qrcode`, `qrcode.react`, `jsqr`, `jpeg-js` cùng bộ primitive `@radix-ui/react-dialog`, `tabs`, `accordion`, `tooltip`.
- [x] Chạy `scripts/extract_pdf_assets.py` trích xuất 3 tài nguyên thật từ `Nhom CIEN du an  final.pdf` (`vlu-nursing-logo.png` có xử lý kênh trong suốt `RGBA smask`, `vlu-nursing-campus.jpg`, `cien-survey-qr.jpg`) và giải mã thành công URL ẩn bên trong `cien-survey-qr.jpg` (`https://q.me-qr.com/du5a4bju`) qua `scripts/decode_survey_qr.mjs`.
- [x] Tạo và tối ưu trọn bộ **10 hình ảnh/minh họa `.webp`** theo đúng đặc tả ánh sáng ấm & kiến trúc nhà phố Việt Nam tại Mục 4.2 + ảnh `og-gia-an-zalo-share.jpg` (`1200×630px`).

### Pha 2: Thiết lập Design System, Font Tiếng Việt & Khung Layout Trợ Năng
- [x] Cấu hình `next/font/google` nạp `Lora` và `Be Vietnam Pro` với `subsets: ["latin", "vietnamese"]` và `display: "swap"`.
- [x] Khai báo đầy đủ biến màu `@theme` trong `globals.css` và quy tắc phóng chữ mượt cho `html[data-text-scale="senior"]` (`18.5px`, `line-height: 1.75`).
- [x] Xây dựng `<Navbar />` (`shrink-0` chống chồng lấp ở `1280px`, nhãn gọn `A+` chống tràn ngang ở `375px`, nút **`Mã QR Web`** mở `<WebsiteQrShareModal />`, nút Khảo sát mở `<QrSurveyModal />`) và `<Footer />` chuẩn học thuật & pháp lý.
- [x] Tạo file dữ liệu trung tâm `src/data/cien-project-data.ts` nhập đầy đủ 100% số liệu đã kiểm chứng từ 32 slides.

### Pha 3: Xây dựng Cụm Storytelling B2C & Mô hình Ngôi nhà Tương tác (Sections 01 – 04)
- [x] Lập trình **Section 01 (`HeroSection`)** kèm huy hiệu Khoa Điều Dưỡng ĐH Văn Lang và 3 trụ cột ý nghĩa dự án.
- [x] Lập trình **Section 02 (`EvidenceAndUrbanReality`)** với biểu đồ Donut `69,6%`, hiệu ứng đếm số, hộp trích dẫn y văn (`Ha V.A.T. 2021`, `Cochrane 2023`) và khối thực trạng nhà phố đô thị (`50,0%`, `43,8%`, phân bổ 3 nhóm tuổi `33,3%`).
- [x] Lập trình **Section 03 (`InteractiveHomeRiskZones`)** với sơ đồ mặt cắt nhà phố 4 điểm Hotspot căn chuẩn tọa độ trên từng phòng đồng bộ với thẻ phân tích chuyên môn Điều dưỡng.
- [x] Lập trình **Section 04 (`CustomerInsightsSection`)** hiển thị biểu đồ khảo sát $N=16$, bảng đối chiếu *Đã tự làm vs Rào cản chưa làm thêm*, và mô hình 3 vai trò khách hàng tại TP.HCM.

### Pha 4: Xây dựng Cụm Giải pháp Cốt lõi, Hồ sơ Mẫu P1–P3 & Lá chắn Pháp lý (Sections 05 – 08)
- [x] Lập trình **Section 05 (`SolutionWorkflowAndQR`)** gồm tuyên ngôn giải pháp, quy trình 4 bước kết nối SVG và Trạm quét mã QR khảo sát (`cien-survey-qr.jpg` kèm nút mở trực tiếp biểu mẫu `https://q.me-qr.com/du5a4bju` cho người dùng Mobile).
- [x] Lập trình **Section 06 (`DeliverablePreviewSection`)** với giao diện tương tác xem thử 4 hạng mục bàn giao (tick chọn trực tiếp trên checklist mẫu), tháp ưu tiên `P1 – P2 – P3` và hộp lưu ý y khoa bắt buộc (*không phải phân loại cấp cứu y khoa*).
- [x] Lập trình **Section 07 (`CompetitiveBlueOceanSection`)** với bảng so sánh 4 nhóm đối thủ (Responsive Table-to-Cards) và chiến lược biến cửa hàng/thợ thi công thành đối tác phân phối.
- [x] Lập trình **Section 08 (`ClinicalAndLegalGovernance`)** làm nổi bật giám sát chuyên môn 100%, 3 câu hỏi CDC STEADI, dấu hiệu cảnh báo đỏ chuyển khám ngay, Luật KBCB 2023 và Nghị định 13/2023/NĐ-CP.

### Pha 5: Xây dựng Cụm Bảng giá, Kế hoạch Thí điểm 15 Hộ, Dashboard Tài chính & Đội ngũ (Sections 09 – 12)
- [x] Lập trình **Section 09 (`PricingAndWtpSection`)** với 3 thẻ giá (`99.000đ`, `199.000đ Chủ lực`, `299.000đ Thử nghiệm`) đi kèm biểu đồ cột kép mức sẵn sàng chi trả ($N=16$) và insight `46,7% (7/15)` khách hàng muốn trải nghiệm miễn phí.
- [x] Lập trình **Section 10 (`PilotAndRoadmapSection`)** gồm tiêu điểm Thí điểm 15 hộ TP.HCM, timeline 6 tháng (`T1–T6`), 3 đồng hồ KPI (`≥80%`, `≥80%`, `≥60%`), 4 kênh tiếp cận + phễu 4 bước, và tầm nhìn 3 giai đoạn lớn.
- [x] Lập trình **Section 11 (`FinancialsAndInvestorSection`)** gồm 3 tầng doanh thu, biểu đồ ngân sách thí điểm `3.000.000đ`, thẻ hòa vốn `~39 đơn/tháng` (`50 đơn = 6,95 tr/tháng`), biểu đồ dự phóng 3 năm dương lũy kế `+26,16 triệu` (đầy đủ ghi chú giả định) và lời mời đồng hành 3 nhóm đối tác.
- [x] Lập trình **Section 12 (`TeamAndManifestoSection`)** giới thiệu 4 thành viên nhóm CIEN, 3 chốt kiểm soát chất lượng, tuyên ngôn trái tim người Điều dưỡng, lời tri ân và Form đăng ký kép có xác thực Zod & đồng thuận Nghị định 13/2023/NĐ-CP.

### Pha 6: Hosting Production, Khóa Link Truy Cập Cụ Thể & Xuất Bộ Mã QR Truy Cập Website
- [x] Xây dựng trang `/qr` (`src/app/qr/page.tsx`) và Modal `<WebsiteQrShareModal />` tích hợp `qrcode.react` tự động đọc `window.location.origin` cho phép trình chiếu phóng lớn và tải file QR ngay trên giao diện web.
- [x] Chạy `npm run build` xuất thành công gói tĩnh `out/` (`0 lỗi TypeScript / ESLint`) và chạy `npm run qr:generate` + `npm run qr:verify` xuất & quét kiểm chứng thành công cả 3 ấn phẩm `gia-an-website-qr.svg`, `gia-an-website-qr-2048.png`, `gia-an-website-qr-card.png`.
- [x] Xây dựng pipeline tự động khép kín `scripts/deploy_vercel_and_sync_qr.mjs` (`npm run deploy:live` sử dụng `vercel@39.2.0` tương thích Node 18+).
- [ ] Chạy `npm run deploy:live` trên máy đã xác thực tài khoản Vercel của nhóm (xác nhận đăng nhập 1 chạm trên trình duyệt) để xuất bản lên tên miền công khai chính thức và tự động đồng bộ lại bộ file QR theo đúng tên miền vừa cấp.

### Pha 7: Kiểm thử Chất lượng Toàn diện & Nghiệm thu Bàn giao (QA & Delivery Checklist)
Trước khi bàn giao sản phẩm hoàn chỉnh cho nhóm CIEN, Developer kiểm tra đạt **100% các tiêu chí nghiệm thu** sau:

1. **Kiểm định Hosting, Link Truy Cập & Mã QR Truy Cập Website (Live URL & QR Verification):**
   - [x] Kiểm định tự động bằng `jsQR` (`npm run qr:verify`): Cả `gia-an-website-qr-2048.png` và `gia-an-website-qr-card.png` (có nhãn `GIA AN` ở tâm với mức sửa lỗi `Level H`) đều quét nhận diện chính xác 100%.
   - [ ] Sau khi chạy `npm run deploy:live`: Kiểm tra link Production `HTTPS` trên mạng 4G/5G và dán thử vào khung chat **Zalo** để xác nhận thẻ preview `1200×630`.
2. **Kiểm định Bảo toàn Nội dung (32/32 Slides Fidelity):**
   - [x] Đối chiếu 100% với Bảng Mục 5: Đầy đủ mọi tỷ lệ `%`, cỡ mẫu (`n=539`, `N=16`, `n=15`, `7/15`, `8/16`, `7/16`, `128/539`, `33,3%`), số tiền (`99k`, `199k`, `299k`, `3.000.000đ`, `1.275.000đ`, `750.000đ`, `500.000đ`, `475.000đ`, `6,95 tr`, `35,76 tr`, `-18,84 tr`, `83,40 tr`, `+10,80 tr`, `125,10 tr`, `+34,20 tr`, `+26,16 tr`) và 4 thành viên nhóm CIEN.
   - [x] Hiển thị nổi bật cả 2 tuyên bố ranh giới chuyên môn & pháp lý (*P1–P2–P3 không phải phân loại cấp cứu y khoa* và *Luật KBCB 2023 + dấu hiệu cảnh báo đỏ chuyển khám ngay + Nghị định 13/2023/NĐ-CP*).
3. **Kiểm định Hiển thị Đa thiết bị & Trợ năng Người cao tuổi:**
   - [x] Kiểm thử thực tế trên trình duyệt ở cả `375×812` (Mobile — cả chế độ thường lẫn khi bật **`A+` Chữ lớn cho Ông Bà**) và `1280×800` (Desktop): `0 lỗi console`, `0px` tràn ngang, toàn bộ 13 hình ảnh & 5 biểu đồ hiển thị sắc nét.
