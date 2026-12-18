import type {
  CompetitorRow,
  CustomerRole,
  DeepCompetitorCard,
  DeliverableTaskItem,
  EditorialFaqItem,
  FinancialYearProjection,
  GlossaryTerm,
  HomeRiskZone,
  MonthlyMilestone,
  PackageFeatureComparisonRow,
  PilotBudgetItem,
  PilotKpiGauge,
  QuickRiskOption,
  RealityMetric,
  SampleRoomDossier,
  ServicePackage,
  StrategicStage,
  SurveyBarItem,
  TeamMember,
  ValuePillar,
  WorkflowStep,
  WtpBracketPoint,
} from "@/types/project";

export const SITE_CONFIG = {
  projectName: "GIA AN",
  brandSubtitle: "MÁI ẤM BÌNH YÊN",
  fullTitle:
    "Dịch Vụ Tư Vấn Cải Tạo Nhà Ở An Toàn Phòng Ngừa Té Ngã Cho Người Cao Tuổi",
  teamName: "CIEN",
  teamAttribution: "Nhóm CIEN — Khoa Điều Dưỡng, ĐH Văn Lang",
  university: "Trường Đại học Văn Lang",
  faculty: "Khoa Điều Dưỡng",
  primaryCtaLabel: "Đăng ký thí điểm miễn phí",
  pilotWardTodo: "Ưu tiên hộ gia đình quanh cơ sở chính Trường Đại học Văn Lang tại TP.HCM; địa bàn cụ thể sẽ được nhóm xác nhận khi mở đợt tuyển hộ.",
  contactTodo: "Nhóm chưa công bố kênh liên hệ trực tiếp. Thông tin sẽ được cập nhật khi mở đợt thí điểm.",
  defaultSiteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") ||
    "https://gia-an-cien.vercel.app",
  surveyFormUrl: "https://q.me-qr.com/du5a4bju",
  tagline:
    "Nhà an toàn – Gia đình an tâm • Khởi đầu từ trái tim người Điều dưỡng.",
  manifestoQuote:
    "“Chúng tôi không bán nỗi sợ té ngã — chúng tôi trao lại sự tự chủ cho tuổi già và sự bình an cho cả gia đình.”",
  manifestoProse:
    "Một thay đổi nhỏ, đúng chỗ trong ngôi nhà hôm nay có thể giữ trọn bước chân vững vàng cho cha mẹ ngày mai.",
};

// Từ điển Việt hóa thuật ngữ y khoa (dùng cho TermTooltip bấm/tap được trên mobile)
export const CLINICAL_GLOSSARY: Record<GlossaryTerm["key"], GlossaryTerm> = {
  P1_P3: {
    key: "P1_P3",
    term: "Thứ tự P1 – P2 – P3",
    plainLabel: "3 mức ưu tiên sửa nhà",
    explanation:
      "Cách chia việc cải tạo nhà thành 3 bước rõ ràng để gia đình không bị rối: P1 (Khẩn cấp — xử lý ngay tuần đầu ở nơi trơn ướt), P2 (Quan trọng — hoàn thiện trong 7–14 ngày cho lối đi & ánh sáng), P3 (Bổ sung — sắp xếp đồ đạc vừa tầm tay). Lưu ý: Đây là thứ tự sửa nhà, không phải phân loại cấp cứu bệnh viện.",
  },
  STEADI: {
    key: "STEADI",
    term: "Bộ câu hỏi CDC STEADI",
    plainLabel: "3 câu hỏi sàng lọc nguy cơ ngã",
    explanation:
      "Khung tầm soát phòng ngừa té ngã cho người lớn tuổi của Trung tâm Kiểm soát Dịch bệnh Hoa Kỳ (CDC). Gia An ứng dụng 3 câu hỏi gần gũi: (1) Ông bà có từng ngã trong 12 tháng qua không? (2) Có thấy chệnh choạng khi đứng/đi không? (3) Có lo sợ bị ngã không? — giúp gợi ý giải pháp khớp đúng sức khỏe từng người.",
  },
  COCHRANE: {
    key: "COCHRANE",
    term: "Tổng quan Cochrane (2023)",
    plainLabel: "Tổng hợp bằng chứng y khoa quốc tế",
    explanation:
      "Hệ thống tổng hợp nghiên cứu y học thực chứng uy tín toàn cầu. Báo cáo của Clemson và cộng sự (2023) cho thấy việc đánh giá và gỡ bỏ đúng các mối nguy vật lý trong nhà giúp giảm tới 26% tần suất té ngã ở người cao tuổi.",
  },
  INFORMED_CONSENT: {
    key: "INFORMED_CONSENT",
    term: "Đồng ý có hiểu biết",
    plainLabel: "Tự nguyện xác nhận sau khi hiểu rõ quyền lợi",
    explanation:
      "Việt hóa từ thuật ngữ y đức 'Informed Consent': Trước khi khảo sát hay xem ảnh ngôi nhà, nhóm giải thích rõ mục đích sử dụng và cách bảo mật theo Nghị định 13/2023/NĐ-CP; gia đình hoàn toàn tự nguyện ký/tick xác nhận và có quyền rút lại bất cứ lúc nào.",
  },
  ERGONOMIC_REACH: {
    key: "ERGONOMIC_REACH",
    term: "Vùng tầm với an toàn",
    plainLabel: "Chiều cao ngang thắt lưng đến ngang vai",
    explanation:
      "Khoảng chiều cao tự nhiên giúp ông bà lấy đồ dùng hằng ngày (kính lão, bình nước, hộp trà, chén bát) mà không phải kiễng chân lên tủ cao hay cúi gập sâu gây chóng mặt mất thăng bằng.",
  },
  RED_FLAGS: {
    key: "RED_FLAGS",
    term: "4 dấu hiệu cờ đỏ y khoa",
    plainLabel: "4 trường hợp cần đi khám bác sĩ ngay",
    explanation:
      "Gồm: (1) Va đập vùng đầu, (2) Có cơn choáng ngất, (3) Yếu hoặc tê liệt tay chân, (4) Té ngã lặp lại nhiều lần. Khi gặp các dấu hiệu này, Gia An hướng dẫn gia đình đưa ông bà đi khám chuyên khoa ngay thay vì chỉ sửa không gian nhà.",
  },
};

// Chặng 1 — Thanh bằng chứng nhanh trên Hero
export const HERO_QUICK_PROOFS = [
  {
    figure: "69,6%",
    label: "ca té ngã xảy ra ngay tại nhà",
    sub: "Nghiên cứu BV Lão khoa TW (n=539)",
  },
  {
    figure: "4 khu vực",
    label: "rà soát trọn vẹn theo phòng",
    sub: "Chuẩn hóa thứ tự P1 – P2 – P3",
  },
  {
    figure: "15 hộ",
    label: "thí điểm miễn phí 100%",
    sub: "Dành cho hộ nhà phố TP.HCM",
  },
];

// Chặng 2 — Dải số liệu thực tế (có thanh tỷ lệ trực quan & cỡ mẫu rõ ràng)
export const REALITY_METRICS: RealityMetric[] = [
  {
    id: "home-falls",
    valueText: "69,6%",
    numericTarget: 69.6,
    decimals: 1,
    suffix: "%",
    barPercent: 70,
    label: "Ca té ngã xảy ra ngay trong nhà",
    detail:
      "Gần 7 trên 10 tai nạn không diễn ra ngoài đường phố, mà ngay trên nền gạch quen thuộc của gia đình (23,7% — tức 128/539 người cao tuổi từng ngã trong 12 tháng).",
    sourceTag: "BV Lão khoa Trung ương (n=539, 2021)",
  },
  {
    id: "slippery-floor",
    valueText: "51,6%",
    numericTarget: 51.6,
    decimals: 1,
    suffix: "%",
    barPercent: 52,
    label: "Bắt nguồn trực tiếp từ sàn trơn trượt",
    detail:
      "Hơn một nửa số cú ngã đến từ mặt gạch ướt, thảm xô lệch hoặc thiếu điểm tựa tay — những rủi ro vật lý hoàn toàn có thể phòng ngừa trước.",
    sourceTag: "BV Lão khoa Trung ương (n=539, 2021)",
  },
  {
    id: "daytime-alone",
    valueText: "50,0%",
    numericTarget: 50.0,
    decimals: 1,
    suffix: "%",
    barPercent: 50,
    label: "Ông bà ở nhà một mình vào ban ngày",
    detail:
      "Khi con cháu đi làm trong nhà phố nhiều tầng (43,8% hộ — khảo sát thăm dò, n=16), nếu ông bà trượt chân sẽ rất khó có người phát hiện kịp thời.",
    sourceTag: "Khảo sát thăm dò, n=16 (8/16 hộ)",
    isExploratorySurvey: true,
  },
  {
    id: "cochrane-reduction",
    valueText: "−26%",
    numericTarget: 26,
    decimals: 0,
    prefix: "−",
    suffix: "%",
    barPercent: 26,
    label: "Giảm tần suất ngã khi sửa đúng điểm nguy cơ",
    detail:
      "Đánh giá bài bản và điều chỉnh không gian sống giúp cắt giảm hơn một phần tư số ca té ngã mà vẫn giữ nguyên nếp sinh hoạt của ông bà.",
    sourceTag: "Tổng quan Cochrane (Clemson et al., 2023)",
  },
];

export const SCIENTIFIC_CITATION =
  "Nguồn tham chiếu y văn: Ha V.A.T. et al., BV Lão khoa Trung ương (n=539, IJERPH 2021) • Tổng quan Cochrane (Clemson et al., 2023). Dữ liệu sinh hoạt đô thị từ khảo sát thăm dò ban đầu của nhóm CIEN (n=16, trải đều 3 nhóm tuổi 60–69, 70–79 và ≥80 tuổi).";

export const VALUE_PILLARS: ValuePillar[] = [
  {
    id: "humanistic",
    title: "Giữ lòng tự trọng & sự tự chủ tuổi già",
    summary: "Để ông bà tự tin bước đi, không mặc cảm làm phiền con cháu.",
    expandedDescription:
      "Nhiều ông bà từng choáng váng vịn vào cánh cửa hay bước hụt bậc thềm nhưng vẫn giấu con vì sợ bị cấm đi lại. Điểm tựa tinh tế giúp cha mẹ tự lo sinh hoạt hằng ngày một cách đàng hoàng, thoải mái.",
  },
  {
    id: "healthcare-burden",
    title: "Phòng ngừa trước khi biến thành ca cấp cứu",
    summary: "Tránh chấn thương vùng hông, cổ xương đùi và chi phí nằm viện dài ngày.",
    expandedDescription:
      "Một thanh vịn đúng tầm hay tấm thảm bám sàn có chi phí chỉ bằng một phần rất nhỏ so với gánh nặng phẫu thuật và phục hồi chức năng sau một cú trượt ngã.",
  },
  {
    id: "family-peace",
    title: "Gỡ rối cho con cháu bận rộn đi làm",
    summary: "Biết chính xác cần sửa gì trước, sửa ở đâu mà không phá vỡ thẩm mỹ nhà.",
    expandedDescription:
      "Trong khảo sát thăm dò (n=16), 37,5% gia đình chần chừ chưa sửa nhà chỉ vì không biết bắt đầu từ hạng mục nào. Gia An trao cho bạn lộ trình từng bước rõ ràng.",
  },
];

// Chặng 3 — Mô hình 4 khu vực nguy cơ tương tác (Hotspot + Tab chọn nhanh)
export const HOME_RISK_ZONES: HomeRiskZone[] = [
  {
    order: "01",
    slug: "bathroom",
    name: "Phòng tắm & Nhà vệ sinh",
    shortTabLabel: "01. Phòng tắm",
    concernRatePercent: 75,
    concernLabel: "75% hộ lo ngại nhất",
    sampleNote: "khảo sát thăm dò, n=16",
    recommendedPriority: "P1",
    priorityLabel: "P1 • Xử lý khẩn cấp",
    everydayCause:
      "Nền gạch đọng nước xà phòng rất trơn. Khi ông bà đứng lên khỏi bồn cầu hoặc bước qua gờ tắm đứng, huyết áp thay đổi nhẹ gây hoa mắt; nếu phải vịn tạm vào vòi nước hay cánh cửa kính sẽ rất dễ trượt ngã đập vùng hông.",
    aestheticSolutions: [
      "Lắp tay vịn bề mặt nhám mờ hoặc phối màu ấm cạnh bồn cầu và vòi sen (chịu lực chắc chắn nhưng không mang vẻ inox bệnh viện).",
      "Trải tấm lót thoát nước bám sàn tiệp màu gạch tại đúng vị trí đứng tắm và trước bồn rửa.",
      "Bổ sung ghế ngồi tắm gọn gàng hoặc xử lý phẳng gờ bậc cửa cao gây vấp chân.",
    ],
    hotspotCoords: { xPercent: 31, yPercent: 66 },
    imageSrc: "/images/editorial/zone-bathroom.webp",
  },
  {
    order: "02",
    slug: "staircase",
    name: "Cầu thang & Bậc thềm",
    shortTabLabel: "02. Cầu thang",
    concernRatePercent: 50,
    concernLabel: "50% hộ lo ngại",
    sampleNote: "khảo sát thăm dò, n=16",
    recommendedPriority: "P1",
    priorityLabel: "P1 • Ưu tiên cao",
    everydayCause:
      "Ở tuổi 60+, mắt giảm khả năng phân biệt chiều sâu khi các bậc gạch hoặc gỗ đồng màu nhau. Cầu thang nhà ống thường dốc, thiếu sáng ở nhịp cua và tay vịn bị ngắt quãng ngay chiếu nghỉ khiến bàn chân dễ bước hụt mép bậc.",
    aestheticSolutions: [
      "Nối liền mạch tay vịn gỗ/nhám ấm vừa nắm tay ở cả hai đầu lên xuống, không đứt đoạn tại khúc cua.",
      "Đi dải đèn cảm ứng ánh vàng ấm hắt nhẹ dưới mũi bậc để thấy rõ ranh giới từng bậc lúc chiều tối.",
      "Dán nẹp ma sát mỏng có sắc độ tương phản tinh tế ngay mép bậc đầu và bậc cuối.",
    ],
    hotspotCoords: { xPercent: 50, yPercent: 54 },
    imageSrc: "/images/editorial/zone-stairs.webp",
  },
  {
    order: "03",
    slug: "kitchen-hallway",
    name: "Lối đi & Khu bếp",
    shortTabLabel: "03. Lối đi & Bếp",
    concernRatePercent: 37.5,
    concernLabel: "37,5% hộ lo ngại",
    sampleNote: "khảo sát thăm dò, n=16",
    recommendedPriority: "P2",
    priorityLabel: "P2 • Quan trọng",
    everydayCause:
      "Bước chân người lớn tuổi thường nhấc thấp sát mặt sàn. Chỉ một sợi dây điện quạt vắt ngang, tấm thảm vải chùi chân không có đế cao su hay việc phải bắc ghế với lấy hộp trà trên tủ bếp cao cũng trở thành bẫy vấp ngã.",
    aestheticSolutions: [
      "Đi nẹp bán nguyệt giấu toàn bộ dây điện sát chân tường, giữ lối đi rộng thoáng tối thiểu 90 cm.",
      "Thay thảm vải mỏng dễ cuộn mép bằng thảm đế cao su phẳng bám chặt mặt gạch.",
      "Sắp xếp lại chén bát, bình trà dùng mỗi ngày về ngăn tủ ngang tầm ngực – thắt lưng.",
    ],
    hotspotCoords: { xPercent: 68, yPercent: 65 },
    imageSrc: "/images/editorial/zone-kitchen-hallway.webp",
  },
  {
    order: "04",
    slug: "bedroom",
    name: "Phòng ngủ & Lối đi ban đêm",
    shortTabLabel: "04. Đi lại ban đêm",
    concernRatePercent: 12.5,
    concernLabel: "12,5% hộ chú ý (nhưng rủi ro ngầm cao)",
    sampleNote: "khảo sát thăm dò, n=16",
    recommendedPriority: "P2",
    priorityLabel: "P2 / P3 • Bảo vệ ban đêm",
    everydayCause:
      "Ít gia đình để ý nhưng rất nhiều cú ngã xảy ra lúc 2–4 giờ sáng: ông bà thức giấc đi vệ sinh khi còn ngái ngủ, mắt chưa kịp quen bóng tối đã phải mò tìm công tắc xa giường hoặc rướn người lấy kính lão, ly nước.",
    aestheticSolutions: [
      "Gắn đèn cảm ứng chuyển động ánh vàng dịu (2700K) dưới gầm giường — vừa đặt chân xuống sàn là sáng dịu dẫn ra WC, không làm chói mắt mất ngủ.",
      "Đặt khay đầu giường ngang mặt nệm để sẵn kính lão, bình nước ấm và điện thoại trong một tầm với.",
      "Căn lại độ cao mặt nệm để khi ông bà ngồi dậy, hai bàn chân chạm phẳng vững vàng xuống sàn nhà.",
    ],
    hotspotCoords: { xPercent: 37, yPercent: 34 },
    imageSrc: "/images/editorial/zone-bedroom.webp",
  },
];

// Chặng 4 — Quy trình 4 bước (Nền xanh rêu trầm #243B32)
export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    stepNumber: "01",
    iconName: "QrCode",
    title: "Gửi hiện trạng 4 khu vực",
    durationBadge: "~3 phút trên điện thoại",
    summary: "Điền bảng hỏi ngắn gọn kèm ảnh chụp các góc phòng cần lưu ý.",
    expandedDetail:
      "Con cháu cùng ông bà trả lời biểu mẫu trực quan cho 4 khu vực (Phòng tắm, Cầu thang, Lối đi & Bếp, Phòng ngủ) và 3 câu hỏi vận động cơ bản ngay trên điện thoại mà không cần cài ứng dụng.",
    deliverableOutput: "Hồ sơ hiện trạng không gian & thói quen sinh hoạt của hộ.",
  },
  {
    stepNumber: "02",
    iconName: "ClipboardCheck",
    title: "Phân tích & xếp thứ tự ưu tiên",
    durationBadge: "Phản hồi trong 24–48 giờ",
    summary: "Đối chiếu bảng kiểm lão khoa và phân nhóm việc cần làm P1 – P2 – P3.",
    expandedDetail:
      "Nhóm đối chiếu từng chi tiết ngôi nhà với thói quen đi lại ngày – đêm của ông bà, sau đó trình Cố vấn chuyên môn Khoa Điều Dưỡng rà soát và ký duyệt trước khi xuất bản đồ.",
    deliverableOutput: "Bản đồ nguy cơ theo từng phòng đã qua kiểm duyệt chuyên môn.",
  },
  {
    stepNumber: "03",
    iconName: "Compass",
    title: "Nhận lộ trình & gợi ý vật tư vừa túi tiền",
    durationBadge: "Khách quan, không ép mua",
    summary: "Chỉ rõ kích thước, vị trí lắp, người phụ trách và khoảng giá thị trường.",
    expandedDetail:
      "Gia đình nhận bộ hướng dẫn dễ hiểu kèm thông số thiết bị thẩm mỹ và mức giá tham khảo minh bạch để tự mua tại cửa hàng gần nhà hoặc nhờ thợ quen lắp đặt trong một buổi cuối tuần.",
    deliverableOutput: "Danh sách việc cần làm P1–P2–P3 kèm dự trù chi phí từng món.",
  },
  {
    stepNumber: "04",
    iconName: "PhoneCall",
    title: "Gọi lại đồng hành sau 7–14 ngày",
    durationBadge: "Theo dõi thực tế",
    summary: "Kiểm tra độ vừa vặn sau lắp đặt và lắng nghe cảm nhận của ông bà.",
    expandedDetail:
      "Sau 1–2 tuần, nhóm chủ động liên hệ lại để hỏi thăm ông bà sử dụng tay vịn, đèn đêm có thuận tiện không và hướng dẫn tinh chỉnh những chi tiết nhỏ phát sinh.",
    deliverableOutput: "Phiếu ghi nhận mức độ an tâm & hoàn thiện không gian sống.",
  },
];

// Chặng 5 — Bảng việc cần làm P1-P2-P3 có bộ lọc tương tác
export const DELIVERABLE_TASKS: DeliverableTaskItem[] = [
  {
    id: "p1-grab-bar",
    priority: "P1",
    priorityLabel: "P1 • Khẩn cấp",
    timeframe: "Tuần đầu tiên",
    room: "Phòng tắm & WC",
    task: "Lắp tay vịn chữ L bề mặt nhám mờ cạnh bồn cầu và khu tắm đứng",
    whyItMatters: "Tạo điểm tựa chịu lực vững chắc khi đứng lên ngồi xuống trên nền ẩm.",
    assignee: "Con trai / Thợ điện nước gia đình",
    estimatedBudget: "280.000đ – 450.000đ",
    glossaryKey: "P1_P3",
  },
  {
    id: "p1-bath-mat",
    priority: "P1",
    priorityLabel: "P1 • Khẩn cấp",
    timeframe: "Tuần đầu tiên",
    room: "Phòng tắm & WC",
    task: "Đặt tấm lót cao su thoát nước bám sàn tại vùng ướt & trước cửa WC",
    whyItMatters: "Khắc phục trực tiếp nguyên nhân sàn trơn xà phòng (chiếm 51,6% ca ngã).",
    assignee: "Con gái / Con dâu đặt đúng kích thước sàn",
    estimatedBudget: "120.000đ – 220.000đ",
  },
  {
    id: "p2-stair-lights",
    priority: "P2",
    priorityLabel: "P2 • Quan trọng",
    timeframe: "Trong 7–14 ngày",
    room: "Cầu thang & Phòng ngủ",
    task: "Gắn đèn LED cảm ứng ánh vàng dịu (2700K) dưới gầm giường và chân cầu thang",
    whyItMatters: "Tự sáng dịu dẫn đường khi ông bà dậy đi vệ sinh lúc 2–4 giờ sáng.",
    assignee: "Con cháu dán cố định (loại sạc pin/cắm điện gọn)",
    estimatedBudget: "150.000đ – 270.000đ",
  },
  {
    id: "p2-cord-clear",
    priority: "P2",
    priorityLabel: "P2 • Quan trọng",
    timeframe: "Trong 7–14 ngày",
    room: "Lối đi & Khu bếp",
    task: "Đi nẹp bán nguyệt giấu dây điện sát tường & bỏ toàn bộ thảm vải trơn",
    whyItMatters: "Mở thông thoáng trục đi lại ≥ 90 cm, xóa bẫy vấp khi nhấc chân thấp.",
    assignee: "Cả gia đình dọn gọn cuối tuần",
    estimatedBudget: "35.000đ – 80.000đ",
  },
  {
    id: "p3-bedside-tray",
    priority: "P3",
    priorityLabel: "P3 • Bổ sung",
    timeframe: "Tối ưu thói quen dài hạn",
    room: "Phòng ngủ Ông Bà",
    task: "Sắp xếp khay đầu giường ngang mặt nệm: kính lão, nước ấm, điện thoại",
    whyItMatters: "Tránh rướn người xa hoặc bước xuống sàn trong bóng tối để tìm đồ.",
    assignee: "Con cháu sắp xếp cùng Ông Bà",
    estimatedBudget: "0đ (Tận dụng đồ sẵn có)",
    glossaryKey: "ERGONOMIC_REACH",
  },
  {
    id: "p3-kitchen-shelf",
    priority: "P3",
    priorityLabel: "P3 • Bổ sung",
    timeframe: "Tối ưu thói quen dài hạn",
    room: "Khu bếp",
    task: "Hạ chén bát, hộp trà, gia vị dùng hằng ngày xuống ngăn tủ ngang thắt lưng",
    whyItMatters: "Giúp ông bà tự pha trà, lấy chén mà không phải kiễng chân hay bắc ghế.",
    assignee: "Gia đình sắp xếp lại ngăn tủ",
    estimatedBudget: "0đ (Sắp xếp vùng tầm với)",
    glossaryKey: "ERGONOMIC_REACH",
  },
];

// Chặng 5 — Hồ sơ Bản đồ An toàn Mẫu (Tab chuyển đổi 4 phòng: Trước vs Sau cải tạo)
export const SAMPLE_ROOM_DOSSIERS: SampleRoomDossier[] = [
  {
    slug: "bathroom",
    roomName: "Phòng tắm & WC",
    priority: "P1",
    imageSrc: "/images/editorial/zone-bathroom.webp",
    beforeHazards: [
      "Gạch men bóng loáng khi dính nước xà phòng, trước cửa chỉ đặt tấm thảm vải dễ trượt.",
      "Cạnh bồn cầu trống trơn; ông bà phải chống tay lên bồn rửa sứ hoặc nắm vòi sen nhựa khi đứng dậy.",
    ],
    afterSolutions: [
      "Thanh vịn nhám mờ tiệp tông nội thất lắp đúng cao độ khuỷu tay ông bà cạnh bồn cầu và vách tắm.",
      "Thảm thoát nước bám chặt mặt sàn kết hợp ghế gỗ chống nước gọn gàng cho ngày ông bà mỏi gối.",
    ],
    aestheticNote: "Giữ nguyên gạch ốp lát của gia đình, không đục phá tường, nhìn ấm như phòng tắm resort.",
    estimatedRoomBudget: "400.000đ – 670.000đ vật tư",
    suggestedAssignee: "Thực hiện trong 45 phút cuối tuần",
  },
  {
    slug: "staircase",
    roomName: "Cầu thang nhà phố",
    priority: "P1",
    imageSrc: "/images/editorial/zone-stairs.webp",
    beforeHazards: [
      "Bậc cầu thang gỗ/đá đồng màu từ trên xuống dưới, thiếu ánh sáng vào buổi chiều tối.",
      "Tay vịn chỉ có một bên và bị ngắt quãng ngay khúc cua chiếu nghỉ dễ làm hụt tay.",
    ],
    afterSolutions: [
      "Tay vịn gỗ tròn ấm áp chạy liền mạch xuyên suốt chiều dài cầu thang, bo tròn hai đầu an toàn.",
      "Đèn hắt bậc ánh vàng dịu kèm dải nẹp chống trượt mảnh tạo đường viền nhận diện mép bậc rõ ràng.",
    ],
    aestheticNote: "Tôn vẻ sang trọng của cầu thang nhà phố đồng thời giúp mắt người lớn tuổi nhìn rõ từng bậc.",
    estimatedRoomBudget: "250.000đ – 550.000đ vật tư",
    suggestedAssignee: "Con cháu dán đèn & nẹp, thợ gia cố tay vịn",
  },
  {
    slug: "kitchen-hallway",
    roomName: "Lối đi & Khu bếp",
    priority: "P2",
    imageSrc: "/images/editorial/zone-kitchen-hallway.webp",
    beforeHazards: [
      "Dây điện ấm siêu tốc, quạt cây kéo ngang chân tường; thảm lau chân cửa bếp bị quăn mép.",
      "Đồ khô, hộp trà buổi sáng của ông đặt ở kệ tủ trên cao phải rướn người mỗi khi lấy.",
    ],
    afterSolutions: [
      "Hành lang đi lại rộng thoáng trên 90 cm, dây điện thu gọn vào nẹp tiệp màu chân tường.",
      "Thảm dệt đế cao su siêu mỏng nằm phẳng sát gạch; kệ trà và chén bát dời về ngay tầm tay tự nhiên.",
    ],
    aestheticNote: "Căn bếp gọn gàng, sáng sủa hơn mà không tốn chi phí đóng lại tủ kệ.",
    estimatedRoomBudget: "35.000đ – 180.000đ vật tư",
    suggestedAssignee: "Gia đình tự hoàn thiện trong 30 phút",
  },
  {
    slug: "bedroom",
    roomName: "Phòng ngủ Ông Bà",
    priority: "P2",
    imageSrc: "/images/editorial/zone-bedroom.webp",
    beforeHazards: [
      "Công tắc đèn chính nằm sát cửa ra vào, cách xa đầu giường hơn 3 mét.",
      "Đêm thức dậy ông bà phải bước đi trong tối hoặc khom người tìm dép, tìm kính dưới thấp.",
    ],
    afterSolutions: [
      "Dải đèn cảm ứng giấu dưới thành giường tự bật ánh vàng êm dịu ngay khi bàn chân vừa chạm đất.",
      "Tủ đầu giường cao ngang mặt nệm quy tụ đủ kính lão, bình giữ nhiệt nước ấm và điện thoại.",
    ],
    aestheticNote: "Ánh sáng gián tiếp dịu mắt giúp ông bà đi vệ sinh đêm an toàn và dễ ngủ lại ngay.",
    estimatedRoomBudget: "120.000đ – 220.000đ vật tư",
    suggestedAssignee: "Lắp đặt nhanh trong 15 phút, không khoan tường",
  },
];

// Chặng 6 — 3 Gói dịch vụ thống nhất tên gọi & Bảng so sánh mở rộng
export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "basic-99k",
    name: "Gói Cơ Bản",
    subtitle: "Tự rà soát nhanh trực tuyến qua mã QR",
    priceVnd: 99000,
    priceFormatted: "99.000đ",
    unitLabel: "/ lượt đánh giá",
    isRecommended: false,
    features: [
      "Điền biểu mẫu trực tuyến 4 khu vực trong khoảng 3 phút.",
      "Nhận phiếu nhận diện các điểm nguy cơ phổ biến theo phòng.",
      "Tài liệu hướng dẫn chuẩn để gia đình tự đối chiếu và sắp xếp lại nhà cửa.",
    ],
  },
  {
    id: "personalized-199k",
    name: "Gói Cá Nhân Hóa",
    statusBadge: "Khuyên dùng",
    statusTone: "recommended",
    subtitle: "Bản đồ an toàn P1–P2–P3 thiết kế riêng cho từng hộ",
    priceVnd: 199000,
    priceFormatted: "199.000đ",
    unitLabel: "/ hồ sơ trọn gói",
    isRecommended: true,
    pilotNote:
      "Miễn phí 0đ cho 15 hộ đăng ký chương trình thí điểm tại TP.HCM hiện nay.",
    features: [
      "Phân tích ảnh chụp & thói quen sinh hoạt riêng của ông bà dưới sự duyệt kiểm chuyên môn.",
      "Bàn giao Bản đồ an toàn theo phòng & danh sách việc cần làm P1–P2–P3 rõ người phụ trách.",
      "Gợi ý vật tư thẩm mỹ đúng ngân sách kèm cuộc gọi đồng hành sau 7–14 ngày.",
    ],
  },
  {
    id: "home-visit-299k",
    name: "Gói Thăm Nhà 60 Phút",
    statusBadge: "Triển khai khi đủ pháp lý",
    statusTone: "status",
    subtitle: "Khảo sát & đo đạc trực tiếp tại nhà phố TP.HCM",
    priceVnd: 299000,
    priceFormatted: "299.000đ",
    unitLabel: "/ buổi khảo sát 60 phút",
    isRecommended: false,
    isExperimental: true,
    legalNote:
      "Mức giá tham chiếu từ 50% hộ lựa chọn trong khảo sát thăm dò (n=16); dự án chỉ mở thu phí gói này sau khi hoàn tất pháp nhân và nhân sự hiện trường.",
    features: [
      "Khảo sát trực tiếp 60 phút tại nhà trên cả 4 khu vực sinh hoạt.",
      "Đo chiều cao lắp tay vịn, độ sáng bậc thang và trao đổi trực tiếp cùng ông bà.",
      "Bàn giao trọn bộ Bản đồ P1–P2–P3 và gọi lại theo dõi sau 7–14 ngày.",
    ],
  },
];

export const PACKAGE_FEATURE_COMPARISON: PackageFeatureComparisonRow[] = [
  {
    feature: "Hình thức thu thập hiện trạng 4 phòng",
    basic: "Biểu mẫu QR 3 phút",
    personalized: "Biểu mẫu QR + Ảnh thực tế từng góc phòng",
    homeVisit: "Đo đạc trực tiếp 60 phút tại nhà TP.HCM",
  },
  {
    feature: "Sàng lọc vận động 3 câu hỏi CDC STEADI",
    basic: "Tự đối chiếu cơ bản",
    personalized: "Cá thể hóa theo sức khỏe & thói quen ông bà",
    homeVisit: "Quan sát & trao đổi trực tiếp cùng ông bà",
  },
  {
    feature: "Cố vấn Khoa Điều Dưỡng rà soát & duyệt hồ sơ",
    basic: "Khung hướng dẫn chuẩn hóa",
    personalized: "Duyệt 100% từng hồ sơ trước bàn giao",
    homeVisit: "Duyệt 100% từng hồ sơ trước bàn giao",
  },
  {
    feature: "Bản đồ theo phòng & Thứ tự ưu tiên P1–P2–P3",
    basic: "Danh mục gợi ý chung",
    personalized: "Chi tiết từng phòng, người làm & dự trù chi phí",
    homeVisit: "Chi tiết từng phòng kèm vị trí đo đạc tại chỗ",
  },
  {
    feature: "Gọi lại đồng hành sau 7–14 ngày",
    basic: "—",
    personalized: "Có (1–2 tuần sau bàn giao)",
    homeVisit: "Có (1–2 tuần sau bàn giao)",
  },
  {
    feature: "Trạng thái đăng ký hiện tại",
    basic: "Trải nghiệm qua QR",
    personalized: "Đang mở 15 suất Thí điểm Miễn phí (0đ)",
    homeVisit: "Danh sách chờ (mở khi hoàn tất pháp lý)",
  },
];

export const COMPETITOR_MATRIX: CompetitorRow[] = [
  {
    id: "cdc-steadi",
    competitorGroup: "Tài liệu / Bảng kiểm miễn phí trên mạng",
    strengths: "Có cơ sở khoa học, xem miễn phí",
    weaknessesOrGap: "Chung chung, gia đình vẫn tự đoán nên sửa gì trước",
    giaAnAdvantage: "Cá thể hóa đúng nhà phố Việt, chia rõ P1–P2–P3",
  },
  {
    id: "equipment-shops",
    competitorGroup: "Cửa hàng bán thiết bị & Thợ sửa nhà",
    strengths: "Sẵn vật tư, thi công lắp đặt nhanh",
    weaknessesOrGap: "Thiên về bán nhiều thiết bị, dễ mang cảm giác bệnh viện",
    giaAnAdvantage: "Tư vấn độc lập không ép mua, giữ thẩm mỹ ấm cúng",
  },
  {
    id: "home-care",
    competitorGroup: "Dịch vụ người chăm sóc tại nhà",
    strengths: "Có người đỡ đần sinh hoạt trực tiếp",
    weaknessesOrGap: "Chi phí hàng triệu đồng/tháng, chưa sửa rủi ro sàn nhà",
    giaAnAdvantage: "Gỡ bẫy trượt ngã tận gốc để ông bà tự chủ lâu dài",
  },
  {
    id: "iot-fall-alert",
    competitorGroup: "Camera / Thiết bị báo động khi ngã",
    strengths: "Gửi cảnh báo nhanh khi sự cố xảy ra",
    weaknessesOrGap: "Chi phí cao, chỉ báo động sau khi ông bà đã bị ngã",
    giaAnAdvantage: "Chi phí nhẹ nhàng từ 99k–199k, ngăn cú ngã ngay từ đầu",
  },
];

// Chặng 7 — Đội ngũ, Uy tín, Pháp lý & Minh bạch điều kiện thí điểm
export const CIEN_TEAM_MEMBERS: TeamMember[] = [
  {
    code: "01",
    department: "ĐIỀU PHỐI",
    fullName: "Nguyễn Ngọc Thanh Mụi",
    roleSummary: "Điều phối lộ trình & Mạng lưới đối tác",
    expandedResponsibility:
      "Quản lý tiến độ thí điểm 15 hộ gia đình và kiểm soát nguyên tắc minh bạch với các đơn vị cung ứng vật tư.",
  },
  {
    code: "02",
    department: "CHUYÊN MÔN",
    fullName: "Lê Mỹ Duyên",
    roleSummary: "Chuẩn hóa bảng kiểm đánh giá 4 khu vực",
    expandedResponsibility:
      "Phối hợp cùng Cố vấn Khoa Điều Dưỡng biên soạn bộ câu hỏi sàng lọc vận động và tiêu chí phân loại P1–P2–P3.",
  },
  {
    code: "03",
    department: "TRUYỀN THÔNG",
    fullName: "Phạm Ngọc Bảo Châu",
    roleSummary: "Khảo sát hộ gia đình & Kết nối cộng đồng",
    expandedResponsibility:
      "Lắng nghe tâm lý người cao tuổi, đồng hành giải thích cùng gia đình và kết nối câu lạc bộ hưu trí địa phương.",
  },
  {
    code: "04",
    department: "CÔNG NGHỆ",
    fullName: "Trần Thị Hải Vân",
    roleSummary: "Hệ thống biểu mẫu QR & Bảo mật dữ liệu",
    expandedResponsibility:
      "Vận hành luồng tiếp nhận trực tuyến 3 phút và phân quyền lưu trữ bảo mật hồ sơ hộ gia đình.",
  },
];

export const PILOT_RECIPROCAL_CONDITIONS = {
  whatFamilyReceives: [
    "Miễn phí 100% gói đánh giá & Bản đồ an toàn P1–P2–P3 cá nhân hóa (tương đương Gói Cá Nhân Hóa 199.000đ).",
    "Hồ sơ được Cố vấn chuyên môn Khoa Điều Dưỡng ĐH Văn Lang trực tiếp rà soát trước khi gửi.",
    "Hoàn toàn tự quyết định việc mua sắm/sửa chữa — không có bất kỳ ràng buộc mua thiết bị nào.",
  ],
  whatFamilyContributes: [
    "Gia đình có người thân từ 60 tuổi trở lên đang sinh hoạt tại nhà ở TP.HCM. Nhóm ưu tiên các khu vực lân cận cơ sở chính Trường Đại học Văn Lang; địa bàn cụ thể sẽ được xác nhận trước khi tuyển hộ.",
    "Dành 5–10 phút chia sẻ phản hồi thực tế khi nhóm gọi lại sau 7–14 ngày để giúp nhóm hoàn thiện quy trình.",
    "Đồng ý cho nhóm ghi nhận kết quả cải thiện đã được ẩn danh hoàn toàn (xóa tên, số điện thoại, địa chỉ) phục vụ báo cáo học thuật.",
  ],
};

export const SOCIAL_PROOF_SLOTS = [
  {
    id: "slot-household",
    category: "Phản hồi từ hộ gia đình thí điểm",
    statusLabel: "Chưa có dữ liệu thí điểm",
    placeholderNote:
      "Khung dành riêng cho chia sẻ thực tế và hình ảnh góc nhà trước – sau của các hộ tham gia đợt thí điểm đầu tiên (chỉ đăng tải khi có văn bản đồng ý của gia đình, tuyệt đối không sử dụng nhận xét giả lập).",
  },
  {
    id: "slot-advisor",
    category: "Nhận định từ Cố vấn chuyên môn Điều dưỡng",
    statusLabel: "Chưa có trích dẫn chính thức",
    placeholderNote:
      "Khung trích dẫn ý kiến chuyên môn từ giảng viên / cố vấn Khoa Điều Dưỡng – Trường Đại học Văn Lang trực tiếp giám sát bảng kiểm của nhóm CIEN.",
  },
];

// Chặng 8 — Câu hỏi thường gặp (Ngắn gọn, ấm áp, không lặp lại khẩu hiệu)
export const EDITORIAL_FAQ_ITEMS: EditorialFaqItem[] = [
  {
    id: "aesthetic-no-hospital",
    number: "01",
    question:
      "Lắp tay vịn hay chống trượt có phải đục phá tường gạch và làm nhà trông giống bệnh viện không?",
    answer:
      "Không cần đục phá kết cấu phòng. Gia An ưu tiên các chi tiết hài hòa với nội thất gia đình: thanh vịn bề mặt nhám mờ hoặc vân gỗ ấm, đèn cảm ứng ánh vàng dịu giấu dưới gầm giường, và tấm lót thoát nước tiệp màu gạch lát để ngôi nhà vẫn giữ nguyên vẻ ấm cúng thân thuộc.",
  },
  {
    id: "elder-psychology",
    number: "02",
    question:
      "Ông bà ở nhà rất ngại thay đổi và sợ cảm giác 'mình đã già yếu' — nên thuyết phục thế nào?",
    answer:
      "Trong khảo sát thăm dò (n=16), có 18,8% hộ gặp đúng trăn trở này. Vì vậy, hồ sơ của Gia An không dùng giọng điệu 'cảnh báo bệnh tật' mà tiếp cận như việc nâng cấp tiện nghi sinh hoạt: giữ nguyên chiếc ghế ông quen ngồi, chỉ dọn thoáng lối đi 90 cm và đưa kệ trà, kính lão về vừa tầm tay để ông bà tự chủ thoải mái hơn.",
  },
  {
    id: "timeline-process",
    number: "03",
    question:
      "Từ lúc gửi thông tin đến khi nhận Bản đồ P1–P2–P3 mất bao lâu?",
    answer:
      "Bạn chỉ mất khoảng 3 phút để điền thông tin và đính kèm ảnh 4 khu vực trên điện thoại. Sau khi Cố vấn Điều dưỡng rà soát, Bản đồ an toàn sẽ được gửi tới gia đình trong vòng 24–48 giờ. Các hạng mục cấp thiết (P1) thường chỉ mất một buổi cuối tuần để lắp đặt xong.",
  },
  {
    id: "material-cost",
    number: "04",
    question:
      "Chi phí mua vật tư thực tế để sửa theo bản đồ khoảng bao nhiêu tiền?",
    answer:
      "Nhiều hạng mục P3 (sắp xếp lại tủ đầu giường, hạ kệ bếp vừa tầm tay) tốn 0đ. Với các món cần mua thêm, mức giá thị trường rất vừa phải: nẹp gọn dây điện hoặc thảm bám sàn khoảng 35.000đ – 220.000đ, đèn cảm ứng dẫn lối đêm 150.000đ – 270.000đ, thanh tay vịn chịu lực nhà tắm 280.000đ – 450.000đ.",
  },
  {
    id: "equipment-neutrality",
    number: "05",
    question:
      "Gia An có bán kèm thiết bị hay bắt buộc gọi thợ của dự án không?",
    answer:
      "Hoàn toàn không. Hồ sơ ghi rõ quy cách kỹ thuật và khoảng giá tham khảo để gia đình chủ động tự mua ở bất kỳ đâu hoặc nhờ thợ quen lắp đặt. Khi gia đình muốn nhờ đơn vị liên kết lắp trọn gói ngang giá niêm yết, mức phí hoa hồng đối tác (5–10%) luôn được công khai rõ ràng.",
  },
  {
    id: "medical-boundary",
    number: "06",
    question:
      "Khi nào gia đình cần đưa ông bà đi khám bác sĩ thay vì chỉ cải tạo không gian nhà?",
    answer:
      "Cải tạo nhà giúp gỡ bỏ bẫy trượt ngã vật lý, nhưng không thay thế khám chữa bệnh. Nếu ông bà có một trong 4 dấu hiệu: té va đập vùng đầu, có cơn choáng ngất, yếu liệt tay chân hoặc té ngã lặp lại nhiều lần, gia đình cần đưa ông bà đến cơ sở y tế chuyên khoa ngay.",
  },
];

// Chặng 9 — Bước 1 Tương tác 15 giây trong Form Đăng ký 2 bước
export const HOUSE_TYPE_OPTIONS = [
  { id: "townhouse", label: "Nhà phố nhiều tầng (có cầu thang)" },
  { id: "ground-house", label: "Nhà trệt / Nhà cấp 4" },
  { id: "apartment", label: "Căn hộ chung cư" },
];

export const QUICK_RISK_OPTIONS: QuickRiskOption[] = [
  {
    id: "wet-bathroom",
    label: "Nhà tắm sàn trơn / chưa có tay vịn",
    priorityWeight: "P1",
    zoneHint: "Phòng tắm & WC (Ưu tiên P1)",
  },
  {
    id: "steep-stairs",
    label: "Cầu thang hoặc bậc thềm dốc, thiếu sáng",
    priorityWeight: "P1",
    zoneHint: "Cầu thang & Bậc thềm (Ưu tiên P1)",
  },
  {
    id: "night-toileting",
    label: "Ông bà hay thức dậy đi vệ sinh ban đêm",
    priorityWeight: "P2",
    zoneHint: "Ánh sáng dẫn lối Phòng ngủ → WC (Ưu tiên P2)",
  },
  {
    id: "cluttered-walkway",
    label: "Lối đi vướng dây điện, thảm chùi chân dễ trượt",
    priorityWeight: "P2",
    zoneHint: "Trục di chuyển Lối đi & Bếp (Ưu tiên P2)",
  },
  {
    id: "alone-daytime",
    label: "Ông bà thường ở nhà một mình vào ban ngày",
    priorityWeight: "P1",
    zoneHint: "Rà soát đồng bộ các điểm tựa tự chủ ban ngày",
  },
];

// ============================================================================
// DỮ LIỆU ĐẦY ĐỦ 100% TỪ 32 SLIDES DÀNH CHO TRANG HỒ SƠ ĐỐI TÁC (/doi-tac)
// ============================================================================

export const INITIAL_DEMAND_SURVEY: SurveyBarItem[] = [
  {
    id: "transparent-pricing",
    label: "Muốn gợi ý thiết bị kèm giá minh bạch",
    percent: 81.3,
    percentFormatted: "81,3%",
    ratioNote: "13/16 hộ — khảo sát thăm dò, n=16",
    expandedInsight:
      "Gia đình mong muốn được chỉ dẫn đúng chủng loại thiết bị đạt chuẩn an toàn kèm khoảng giá công khai để tránh mua nhầm hoặc bị báo giá quá cao.",
  },
  {
    id: "unsteady-or-fear",
    label: "Người cao tuổi đi không vững hoặc sợ ngã",
    percent: 80.0,
    percentFormatted: "80,0%",
    ratioNote: "12/15 câu trả lời — khảo sát thăm dò, n=15",
    expandedInsight:
      "Tâm lý sợ ngã khiến người cao tuổi thu mình, hạn chế đi lại — vô tình làm khối cơ suy yếu nhanh hơn và càng làm tăng nguy cơ ngã thật.",
  },
  {
    id: "past-fall-history",
    label: "Gia đình có người cao tuổi từng té ngã",
    percent: 75.0,
    percentFormatted: "75,0%",
    ratioNote: "12/16 hộ — khảo sát thăm dò, n=16",
    expandedInsight:
      "3 trên 4 hộ trong mẫu thăm dò từng chứng kiến ông bà bị ngã, phản ánh mức độ hiện hữu sát sườn của rủi ro tại nhà.",
  },
  {
    id: "turnkey-at-par",
    label: "Muốn mua / thi công trọn gói ngang giá",
    percent: 62.5,
    percentFormatted: "62,5%",
    ratioNote: "10/16 hộ — khảo sát thăm dò, n=16",
    expandedInsight:
      "Con cháu bận rộn đánh giá cao mạng lưới kết nối sẵn đơn vị cung cấp & lắp đặt uy tín với chi phí ngang giá thị trường.",
  },
  {
    id: "dont-know-where-to-start",
    label: "Chưa cải thiện vì không biết sửa gì trước",
    percent: 37.5,
    percentFormatted: "37,5%",
    ratioNote: "6/16 hộ — khảo sát thăm dò, n=16",
    expandedInsight:
      "Rào cản nhận thức lớn nhất khiến các nỗ lực sửa nhà bị trì hoãn: thiếu bảng xếp hạng ưu tiên rõ ràng.",
  },
];

export const SURVEY_SAMPLE_FOOTNOTE =
  "Khảo sát thăm dò ban đầu của nhóm CIEN (n=16, một số câu n=15; phân bổ đều 33,3% ở mỗi nhóm tuổi 60–69, 70–79 và ≥80 tuổi) dùng để định hình giả thuyết cho giai đoạn thí điểm 15 hộ.";

export const FAMILY_DIY_EFFORTS = [
  { label: "Dọn vật cản, dây điện", percent: 50.0, percentFormatted: "50,0%" },
  { label: "Lắp tay vịn hỗ trợ", percent: 43.8, percentFormatted: "43,8%" },
  { label: "Lắp đèn ngủ / cảm ứng", percent: 43.8, percentFormatted: "43,8%" },
  { label: "Chưa làm biện pháp nào", percent: 25.0, percentFormatted: "25,0%" },
];

export const BARRIERS_TO_IMPROVEMENT = [
  {
    label: "Không biết nên sửa gì trước",
    percent: 37.5,
    percentFormatted: "37,5%",
    isTopBarrier: true,
  },
  {
    label: "Thấy chưa thực sự cần thiết",
    percent: 18.8,
    percentFormatted: "18,8%",
    isTopBarrier: false,
  },
  {
    label: "Người cao tuổi chưa đồng ý",
    percent: 18.8,
    percentFormatted: "18,8%",
    isTopBarrier: false,
  },
  {
    label: "Lý do khác",
    percent: 12.5,
    percentFormatted: "12,5%",
    isTopBarrier: false,
  },
];

export const CUSTOMER_ROLES: CustomerRole[] = [
  {
    step: "1",
    metricBadge: "≥ 60 tuổi",
    roleTitle: "1. Người thụ hưởng trực tiếp",
    slideSummary: "Người cao tuổi sống tại nhà, cùng chọn giải pháp phù hợp.",
    expandedPersona:
      "Ông bà cần cảm giác được tôn trọng trong chính ngôi nhà mình — giải pháp phải tinh tế, không áp đặt hình ảnh bệnh viện.",
  },
  {
    step: "2",
    metricBadge: "68,8% (n=16)",
    roleTitle: "2. Người chủ động tìm hiểu",
    slideSummary: "Con cháu tìm kiếm dịch vụ uy tín qua Zalo, mạng xã hội.",
    expandedPersona:
      "Con cháu đi làm tra cứu giải pháp trên Zalo/MXH (khảo sát thăm dò, n=16) và đặt niềm tin vào nền tảng học thuật Điều dưỡng.",
  },
  {
    step: "3",
    metricBadge: "66,7% (n=15)",
    roleTitle: "3. Người quyết định chi trả",
    slideSummary: "Duyệt ngân sách khi thấy quy trình và bảng giá minh bạch.",
    expandedPersona:
      "Người nắm tài chính gia đình (khảo sát thăm dò, n=15) sẵn sàng chi trả khi thấy rõ đầu ra P1–P3 và báo giá không mập mờ.",
  },
];

export const DEEP_COMPETITOR_CARDS: DeepCompetitorCard[] = [
  {
    categoryTag: "ĐỐI THỦ GIÁN TIẾP",
    title: "Cửa hàng & Thợ thi công",
    highlightIssue: "Xung đột lợi ích bán hàng.",
    detail:
      "Thiếu kiến thức lão khoa và tư duy phòng ngừa; xu hướng tư vấn lắp nhiều thiết bị để tăng doanh số thay vì đúng điểm nguy cơ.",
  },
  {
    categoryTag: "ĐỐI THỦ THAY THẾ",
    title: "Chăm sóc viên & Thiết bị IoT",
    highlightIssue: "Chi phí duy trì cao, xử lý phần ngọn.",
    detail:
      "Tốn hàng triệu đồng mỗi tháng hoặc chỉ phát cảnh báo sau khi tai nạn đã xảy ra, chưa triệt tiêu rủi ro gốc từ mặt sàn trơn trượt.",
  },
  {
    categoryTag: "VỊ THẾ ĐỘC LẬP CỦA GIA AN",
    title: "Tư vấn Điều dưỡng Trung lập",
    highlightIssue: "Chi phí tiếp cận thấp (99.000đ – 199.000đ).",
    detail:
      "Cá thể hóa thứ tự P1–P3 cho từng ngôi nhà phố Việt Nam, giữ vị thế trung lập hoàn toàn với nhà bán thiết bị.",
    isGiaAn: true,
  },
];

export const COOPETITION_STRATEGY_BANNER =
  "Chiến lược hợp tác (Coopetition): Biến cửa hàng thiết bị an toàn và đội thợ cải tạo từ đối thủ gián tiếp thành đối tác phân phối và lắp đặt minh bạch.";

export const WTP_CHART_DATA: WtpBracketPoint[] = [
  { bracket: "Miễn phí", onlineQrPercent: 31.3, homeVisitPercent: 0 },
  { bracket: "99.000đ", onlineQrPercent: 31.3, homeVisitPercent: 37.5 },
  { bracket: "199.000đ", onlineQrPercent: 37.5, homeVisitPercent: 0 },
  { bracket: "299.000đ", onlineQrPercent: 0, homeVisitPercent: 50.0 },
  { bracket: "399–499k", onlineQrPercent: 0, homeVisitPercent: 12.5 },
];

export const WTP_FREE_TRIAL_CALLOUT =
  "46,7% (7/15 câu trả lời — khảo sát thăm dò, n=15) mong muốn trải nghiệm miễn phí trước khi trả phí — cơ sở thực tiễn của chiến dịch 15 hộ thí điểm.";

export const SIX_MONTH_ROADMAP: MonthlyMilestone[] = [
  {
    monthCode: "T1",
    monthTitle: "Tháng 1",
    slideSummary: "Rà soát bảng kiểm & quy trình bảo mật",
    expandedDeliverable:
      "Chuẩn hóa bảng kiểm 4 khu vực cùng cố vấn Điều dưỡng, hoàn thiện mẫu văn bản Đồng ý có hiểu biết theo Nghị định 13/2023/NĐ-CP.",
  },
  {
    monthCode: "T2",
    monthTitle: "Tháng 2",
    slideSummary: "Hoàn thiện công cụ QR & mẫu Bản đồ P1–P3",
    expandedDeliverable:
      "Đóng gói biểu mẫu số hóa QR 3 phút và giao diện hồ sơ Bản đồ an toàn theo phòng dễ đọc cho cả người lớn tuổi.",
  },
  {
    monthCode: "T3",
    monthTitle: "Tháng 3",
    slideSummary: "Tuyển chọn & thí điểm 15 hộ tại TP.HCM",
    expandedDeliverable:
      "Triển khai đánh giá miễn phí cho 15 hộ tự nguyện tại khu vực TP.HCM, ưu tiên quanh cơ sở chính ĐH Văn Lang; chốt địa bàn sau khi xác nhận khả năng tiếp cận và nguồn lực thực địa.",
  },
  {
    monthCode: "T4",
    monthTitle: "Tháng 4",
    slideSummary: "Đo lường sau 7–14 ngày & tối ưu quy trình",
    expandedDeliverable:
      "Gọi lại ghi nhận tỷ lệ hộ thực hiện cải thiện thực tế, thu thập phản hồi từ ông bà và con cháu để tinh chỉnh.",
  },
  {
    monthCode: "T5",
    monthTitle: "Tháng 5",
    slideSummary: "Hoàn tất pháp nhân & thử nghiệm thu phí",
    expandedDeliverable:
      "Đăng ký pháp nhân kinh doanh hợp lệ trước khi thương mại hóa Gói Cơ Bản (99.000đ) và Gói Cá Nhân Hóa (199.000đ).",
  },
  {
    monthCode: "T6",
    monthTitle: "Tháng 6",
    slideSummary: "Nghiệm thu KPI & quyết định mở rộng",
    expandedDeliverable:
      "Đánh giá bộ 3 chỉ số KPI kiểm chứng, tổng kết báo cáo học thuật và mở rộng mạng lưới đối tác tại TP.HCM.",
  },
];

export const PILOT_KPI_GAUGES: PilotKpiGauge[] = [
  {
    id: "form-completion",
    targetText: "≥ 80%",
    percentValue: 80,
    label: "Hộ hoàn thành biểu mẫu đánh giá QR",
    meaning: "Kiểm chứng biểu mẫu 3 phút trực quan, dễ thao tác trên điện thoại.",
  },
  {
    id: "priority-clarity",
    targetText: "≥ 80%",
    percentValue: 80,
    label: "Gia đình hiểu rõ 3 mức ưu tiên P1–P3",
    meaning: "Kiểm chứng hồ sơ bàn giao mạch lạc, đã Việt hóa dễ áp dụng.",
  },
  {
    id: "action-conversion",
    targetText: "≥ 60%",
    percentValue: 60,
    label: "Thực hiện ≥ 1 cải thiện sau 14 ngày",
    meaning: "Chỉ số tác động thực chất nhất: ngôi nhà thực sự an toàn hơn.",
  },
];

export const ACQUISITION_CHANNELS = [
  {
    title: "01. Kênh trực tiếp",
    description:
      "Mạng lưới người thân, sinh viên Điều dưỡng và người chăm sóc người cao tuổi.",
  },
  {
    title: "02. Kênh cộng đồng địa phương",
    description:
      "Câu lạc bộ người cao tuổi, hội đoàn và tổ dân phố tại TP.HCM.",
  },
  {
    title: "03. Kênh số hóa & QR",
    description:
      "Zalo, mạng xã hội, website truyền thông, tờ rơi và ấn phẩm gắn mã QR.",
  },
  {
    title: "04. Kênh đối tác liên kết",
    description:
      "Cửa hàng thiết bị an toàn phòng tắm/chiếu sáng và đội thợ cải tạo nhà.",
  },
];

export const CONVERSION_FUNNEL_STEPS = [
  "1. Tiếp cận qua QR / Cộng đồng",
  "2. Đăng ký đánh giá",
  "3. Nhận Bản đồ P1–P3 đã duyệt",
  "4. Thực hiện ≥ 1 cải thiện sau 14 ngày",
];

export const THREE_STAGE_MASTER_ROADMAP: StrategicStage[] = [
  {
    horizonBadge: "NGẮN HẠN • 6 THÁNG",
    title: "Giai đoạn 1 — Kiểm chứng thực địa",
    bullets: [
      "Thí điểm miễn phí 15 hộ gia đình tại TP.HCM.",
      "Chuẩn hóa bảng kiểm cùng Cố vấn Khoa Điều Dưỡng.",
      "Đạt mục tiêu ≥ 60% hộ thực hiện cải thiện sau 14 ngày.",
    ],
    expandedVision:
      "Xây dựng bằng chứng thực tế vững chắc về tính khả thi và sự thay đổi hành vi an toàn trong hộ gia đình đô thị.",
  },
  {
    horizonBadge: "TRUNG HẠN • 1 – 2 NĂM",
    title: "Giai đoạn 2 — Vận hành B2C tự chủ",
    bullets: [
      "Vượt điểm hòa vốn vận hành (~39–40+ đơn/tháng).",
      "Triển khai Gói Thăm Nhà 60 Phút khi hoàn tất điều kiện pháp lý.",
      "Kết nối mạng lưới đối tác thiết bị & lắp đặt minh bạch.",
    ],
    expandedVision:
      "Tự chủ tài chính bền vững trên phân khúc hộ gia đình nhà phố và chuẩn hóa chuỗi cung ứng vật tư an toàn thẩm mỹ.",
  },
  {
    horizonBadge: "DÀI HẠN • 3 NĂM+",
    title: "Giai đoạn 3 — Mở rộng hệ sinh thái B2B",
    bullets: [
      "Đạt quy mô 75+ đơn/tháng, thặng dư dương lũy kế (+26,16 triệu).",
      "Hợp tác đánh giá định kỳ cho viện dưỡng lão, cơ sở chăm sóc.",
      "Nhân rộng mô hình ra các đô thị lớn trên toàn quốc.",
    ],
    expandedVision:
      "Trở thành đơn vị tiên phong chuẩn hóa đánh giá môi trường sống an toàn cho người cao tuổi tại Việt Nam.",
  },
];

export const REVENUE_GROWTH_STAGES = [
  {
    stage: "01",
    title: "Nguồn thu 1 • Phí tư vấn B2C trực tiếp",
    summary: "Thanh toán QR Gói Cơ Bản (99k) & Gói Cá Nhân Hóa (199k); Gói Thăm Nhà (299k, cọc 30%).",
    detail:
      "Dòng tiền tinh gọn thu qua mã QR trước khi xuất báo cáo; cơ chế đặt cọc 30% cho gói khảo sát tận nhà giúp tối ưu lịch trình nhân sự.",
  },
  {
    stage: "02",
    title: "Nguồn thu 2 • Hoa hồng liên kết thiết bị (5–10% công khai)",
    summary: "Kết nối cửa hàng thiết bị & thợ thi công ngang giá niêm yết, công khai 100%.",
    detail:
      "Tăng tính bền vững tài chính mà không đội giá bán lẻ cho hộ gia đình, giữ nguyên tắc tư vấn Điều dưỡng trung lập.",
  },
  {
    stage: "03",
    title: "Nguồn thu 3 • Hợp đồng đánh giá & đào tạo B2B",
    summary: "Kiểm toán an toàn không gian định kỳ cho viện dưỡng lão, cơ sở chăm sóc.",
    detail:
      "Mở rộng quy mô tác động xã hội và tạo nguồn thu định kỳ ổn định ở giai đoạn dài hạn.",
  },
];

export const PILOT_BUDGET_TOTAL_VND = "3.000.000đ";

export const PILOT_BUDGET_ITEMS: PilotBudgetItem[] = [
  {
    id: "personnel-review",
    category: "Rà soát chuyên môn & hỗ trợ nhân sự",
    sharePercent: 42.5,
    amountVnd: 1275000,
    amountFormatted: "1.275.000đ",
  },
  {
    id: "travel-15-homes",
    category: "Chi phí đi lại khảo sát / hỗ trợ 15 hộ",
    sharePercent: 25.0,
    amountVnd: 750000,
    amountFormatted: "750.000đ",
  },
  {
    id: "print-qr-collateral",
    category: "In ấn tờ rơi, tài liệu hướng dẫn & thẻ QR",
    sharePercent: 16.7,
    amountVnd: 500000,
    amountFormatted: "500.000đ",
  },
  {
    id: "contingency",
    category: "Dự phòng vận hành thực địa",
    sharePercent: 15.8,
    amountVnd: 475000,
    amountFormatted: "475.000đ",
  },
];

export const UNIT_ECONOMICS = {
  scenario50Revenue: "6,95 triệu / tháng",
  scenario50Mix: "Cơ cấu 50 đơn/tháng: 30 Gói Cơ Bản (99k) + 20 Gói Cá Nhân Hóa (199k) (~1,7 đơn/ngày).",
  breakevenOrders: "~39 đơn / tháng",
  breakevenNote: "Giả định định phí 3,0 triệu/tháng; tạo thặng dư +0,9 triệu/tháng tại mốc 50 đơn.",
};

export const THREE_YEAR_PROJECTIONS: FinancialYearProjection[] = [
  {
    yearLabel: "Năm 1",
    ordersPerMonth: 20,
    ordersLabel: "Năm 1 (20 đơn/tháng)",
    annualRevenueMillion: 35.76,
    netOperatingMillion: -18.84,
    revenueFormatted: "35,76 triệu",
    netFormatted: "−18,84 triệu",
    note: "Giai đoạn đầu tư khởi tạo (gồm 3 triệu thí điểm 15 hộ) & xây dựng niềm tin cộng đồng",
  },
  {
    yearLabel: "Năm 2",
    ordersPerMonth: 50,
    ordersLabel: "Năm 2 (50 đơn/tháng)",
    annualRevenueMillion: 83.4,
    netOperatingMillion: 10.8,
    revenueFormatted: "83,40 triệu",
    netFormatted: "+10,80 triệu",
    note: "Vượt điểm hòa vốn (~39 đơn/tháng), vận hành tự chủ có thặng dư ổn định",
  },
  {
    yearLabel: "Năm 3",
    ordersPerMonth: 75,
    ordersLabel: "Năm 3 (75 đơn/tháng)",
    annualRevenueMillion: 125.1,
    netOperatingMillion: 34.2,
    revenueFormatted: "125,10 triệu",
    netFormatted: "+34,20 triệu",
    note: "Tăng trưởng bền vững, đạt thặng dư dương lũy kế +26,16 triệu đồng sau 3 năm",
  },
];

export const FINANCIAL_UPSIDE_NOTE =
  "Dự phóng thận trọng trên chỉ tính riêng 2 gói trực tuyến (99.000đ & 199.000đ); chưa cộng biên độ tăng thêm từ Gói Thăm Nhà 299.000đ, hoa hồng liên kết 5–10% và hợp đồng B2B.";

export const FINANCIAL_ASSUMPTION_FOOTNOTE =
  "Giả định định phí vận hành tinh gọn 3 triệu đồng/tháng; số liệu thặng dư tính trước thuế, thù lao mở rộng, phí cố vấn thương mại và chi phí pháp lý phát sinh.";

export const INVESTOR_CORE_THESES = [
  {
    number: "01",
    title: "Nhu cầu thực tế lớn & cấp thiết",
    summary:
      "69,6% ca té ngã xảy ra tại nhà (n=539); 81,3% hộ gia đình mong muốn hướng dẫn thiết bị và giá minh bạch (khảo sát thăm dò, n=16).",
  },
  {
    number: "02",
    title: "Khác biệt bằng chuẩn mực Điều dưỡng trung lập",
    summary:
      "100% báo cáo có cố vấn duyệt, phân tầng P1–P2–P3 dễ thực hiện, tuân thủ chặt Luật Khám bệnh chữa bệnh 2023 & Nghị định 13/2023/NĐ-CP.",
  },
  {
    number: "03",
    title: "Vốn mồi siêu tinh gọn, dễ nhân rộng qua QR",
    summary:
      "Khởi động thí điểm 15 hộ chỉ với 3.000.000đ; điểm hòa vốn thấp (~39 đơn/tháng) nhờ số hóa quy trình thu thập đầu vào.",
  },
];

export const PARTNER_INVITATION_GROUPS = [
  "Quỹ ươm tạo & Khởi nghiệp xã hội",
  "Cố vấn chuyên môn Điều dưỡng / Lão khoa",
  "Đối tác thiết bị an toàn & Đội thi công minh bạch",
  "Câu lạc bộ Người cao tuổi / Cơ sở chăm sóc B2B",
];
