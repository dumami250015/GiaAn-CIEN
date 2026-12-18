import type {
  CompetitorRow,
  CustomerRole,
  DeepCompetitorCard,
  FinancialYearProjection,
  HomeRiskZone,
  MonthlyMilestone,
  PilotBudgetItem,
  PilotKpiGauge,
  PriorityLevelSpec,
  ScientificMetric,
  ServicePackage,
  StrategicStage,
  SurveyBarItem,
  TeamMember,
  UrbanRealityStat,
  ValuePillar,
  WorkflowStep,
  WtpBracketPoint,
} from "@/types/project";

export const SITE_CONFIG = {
  projectName: "GIA AN",
  fullTitle:
    "Giải Pháp Thiết Kế Môi Trường Sống An Toàn Tại Nhà Cho Người Cao Tuổi",
  teamName: "CIEN",
  university: "Trường Đại học Văn Lang",
  faculty: "Khoa Điều Dưỡng",
  locationAndDate: "TP. Hồ Chí Minh, ngày 19 tháng 12 năm 2026",
  defaultSiteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") ||
    "https://gia-an-cien.vercel.app",
  surveyFormUrl: "https://q.me-qr.com/du5a4bju",
  tagline:
    "Nhà an toàn – Gia đình an tâm • Khởi đầu từ trái tim người Điều dưỡng.",
  manifestoQuote:
    "“Chúng tôi không bán nỗi sợ té ngã — chúng tôi trao lại sự tự chủ cho tuổi già và sự bình an cho cả gia đình.”",
  manifestoProse:
    "Một thay đổi nhỏ trong ngôi nhà hôm nay có thể giữ trọn một nụ cười, một bước chân vững vàng cho ông bà, cha mẹ ngày mai.",
};

// Slide 02: Ý nghĩa của dự án
export const VALUE_PILLARS: ValuePillar[] = [
  {
    id: "humanistic",
    title: "Giá trị nhân văn",
    slideSummary: "Giúp người cao tuổi sống độc lập, tự tin mỗi ngày.",
    expandedDescription:
      "Tôn trọng quyền tự chủ của tuổi già: giúp ông bà tự tin bước đi, tự thực hiện sinh hoạt thường nhật trong chính ngôi nhà gắn bó cả đời mà không mặc cảm phụ thuộc vào con cháu.",
    iconName: "HeartHandshake",
  },
  {
    id: "healthcare-burden",
    title: "Giảm gánh nặng y tế",
    slideSummary: "Phòng ngừa té ngã chủ động, tránh chi phí nhập viện.",
    expandedDescription:
      "Chủ động loại bỏ bẫy trượt ngã trước khi sự cố xảy ra, giúp gia đình tránh các ca chấn thương nặng (gãy cổ xương đùi, chấn thương đầu) cùng chi phí điều trị và phục hồi kéo dài.",
    iconName: "ShieldPlus",
  },
  {
    id: "family-peace",
    title: "An tâm cho người thân",
    slideSummary: "Con cháu đi làm yên tâm nhờ lộ trình bảo vệ rõ ràng.",
    expandedDescription:
      "Cung cấp bản đồ hành động theo từng phòng có cố vấn Điều dưỡng kiểm duyệt, giúp con cháu bận rộn đi làm ban ngày vẫn bảo vệ cha mẹ khoa học, đúng trọng tâm.",
    iconName: "Home",
  },
];

// Slide 05: Bằng chứng khoa học tại Việt Nam
export const SCIENTIFIC_METRICS: ScientificMetric[] = [
  {
    id: "home-falls",
    value: "69,6%",
    numericTarget: 69.6,
    suffix: "%",
    decimals: 1,
    label: "Các trường hợp té ngã ở người cao tuổi xảy ra trong chính ngôi nhà",
    expandedExplanation:
      "Gần 7 trên 10 ca té ngã không xảy ra ngoài đường phố đông đúc mà diễn ra ngay trong không gian sinh hoạt gia đình tưởng chừng quen thuộc và an toàn nhất.",
    subNote: "Tỷ lệ tai nạn xảy ra tại nhà",
    accentTone: "crimson",
  },
  {
    id: "annual-incidence",
    value: "23,7%",
    numericTarget: 23.7,
    suffix: "%",
    decimals: 1,
    label: "Từng té ngã trong 12 tháng (128/539 người)",
    expandedExplanation:
      "Cứ khoảng 4 người cao tuổi Việt Nam thì có gần 1 người từng trải qua ít nhất một cú ngã trong vòng 1 năm qua — một tỷ lệ hiện hữu cần can thiệp dự phòng sớm.",
    subNote: "Ghi nhận trên 128 / 539 người cao tuổi",
    accentTone: "slate",
  },
  {
    id: "slippery-floor",
    value: "51,6%",
    numericTarget: 51.6,
    suffix: "%",
    decimals: 1,
    label: "Nguyên nhân trực tiếp từ sàn nhà trơn trượt",
    expandedExplanation:
      "Hơn một nửa số ca té ngã bắt nguồn trực tiếp từ bề mặt sàn ướt, gạch trơn hoặc thiếu ma sát — những yếu tố vật lý hoàn toàn có thể khắc phục chủ động.",
    subNote: "Yếu tố môi trường có thể phòng ngừa",
    accentTone: "amber",
  },
  {
    id: "cochrane-reduction",
    value: "-26%",
    numericTarget: 26,
    prefix: "-",
    suffix: "%",
    decimals: 0,
    label: "Giảm số lần té ngã khi cải thiện môi trường sống",
    expandedExplanation:
      "Bằng chứng y học thực chứng quốc tế khẳng định việc đánh giá và điều chỉnh các mối nguy trong nhà giúp cắt giảm đáng kể tới 26% tần suất té ngã ở người cao tuổi.",
    subNote: "Hiệu quả can thiệp theo Tổng quan Cochrane",
    accentTone: "teal",
  },
];

export const SCIENTIFIC_CITATION =
  "Nguồn: Ha V.A.T. et al., BV Lão khoa Trung ương (n=539, IJERPH 2021) • Tổng quan Cochrane (Clemson et al., 2023) — cơ sở khoa học tham khảo cho hướng tiếp cận.";

// Slide 06: Thực trạng sinh hoạt tại đô thị
export const URBAN_REALITY_STATS: UrbanRealityStat[] = [
  {
    id: "daytime-alone",
    value: "50,0%",
    householdRatio: "8/16 hộ khảo sát",
    title: "Người cao tuổi ở một mình hoặc chỉ có hai ông bà ban ngày",
    expandedDescription:
      "Suốt khung giờ hành chính khi con cháu đi làm và đi học, một nửa số hộ chỉ có người cao tuổi tự xoay xở sinh hoạt tại nhà. Nếu xảy ra trượt ngã, việc phát hiện và ứng cứu kịp thời gặp rất nhiều trở ngại.",
  },
  {
    id: "multi-story-house",
    value: "43,8%",
    householdRatio: "7/16 hộ khảo sát",
    title: "Sống tại nhà phố có cầu thang nhiều tầng tiềm ẩn rủi ro",
    expandedDescription:
      "Đặc thù kiến trúc nhà ống, nhà phố tại TP.HCM thường có cầu thang độ dốc cao, nhịp chuyển tầng khuất sáng và nhà vệ sinh khép kín ẩm ướt dễ gây hụt chân, trượt ngã.",
  },
];

export const URBAN_SURVEY_AGE_NOTE =
  "Mẫu khảo sát trải đều 3 nhóm tuổi: 60–69, 70–79 và ≥80 tuổi (mỗi nhóm 33,3%).";

// Slide 07 & Slide 15: 4 khu vực nguy cơ cao nhất trong ngôi nhà
export const HOME_RISK_ZONES: HomeRiskZone[] = [
  {
    order: "01",
    slug: "bathroom",
    name: "Nhà tắm & WC",
    concernRatePercent: 75,
    concernLabel: "75% lo ngại",
    rankLabel: "Điểm nóng nguy cơ #1",
    slideSummary: "Sàn trơn ướt, thiếu tay vịn.",
    clinicalExplanation:
      "Mặt gạch ướt đọng xà phòng làm mất ma sát đột ngột. Khi người cao tuổi đứng lên hoặc ngồi xuống bồn cầu hay bước vào buồng tắm mà thiếu tay vịn chịu lực cố định, hiện tượng choáng tư thế kết hợp sàn trơn rất dễ dẫn đến té ngã đập vùng hông và đầu.",
    recommendedPriority: "P1",
    sampleInterventions: [
      "Lắp tay vịn inox/nhám chịu lực chữ L cạnh bồn cầu và khu vực tắm đứng (P1)",
      "Trải thảm/băng dán chống trượt thoát nước chuyên dụng tại vùng ướt (P1)",
      "Loại bỏ gờ bậc cao trơn hoặc bổ sung ghế ngồi tắm vững chắc cho ông bà yếu chân",
    ],
    hotspotCoords: { xPercent: 31, yPercent: 66 },
    imageSrc: "/images/editorial/zone-bathroom.webp",
  },
  {
    order: "02",
    slug: "staircase",
    name: "Cầu thang",
    concernRatePercent: 50,
    concernLabel: "50% lo ngại",
    rankLabel: "Điểm nóng nguy cơ #2",
    slideSummary: "Bậc khuất sáng, thiếu điểm bám.",
    clinicalExplanation:
      "Thị lực phân biệt chiều sâu và độ tương phản của người cao tuổi suy giảm tự nhiên. Các bậc thang đồng màu gạch/gỗ trong vùng thiếu sáng hoặc tay vịn bị đứt quãng ở chiếu nghỉ khiến bàn chân rất dễ bước hụt mép bậc.",
    recommendedPriority: "P1",
    sampleInterventions: [
      "Bổ sung tay vịn chắc chắn, liên tục suốt chiều dài cầu thang hai đầu lên xuống (P1/P2)",
      "Gắn đèn LED cảm ứng ấm chiếu rõ mép bậc thang vào buổi tối (P2)",
      "Dán nẹp chống trượt có màu tương phản nhẹ tại mũi bậc thang để dễ nhận diện",
    ],
    hotspotCoords: { xPercent: 50, yPercent: 54 },
    imageSrc: "/images/editorial/zone-stairs.webp",
  },
  {
    order: "03",
    slug: "kitchen-hallway",
    name: "Bếp & Lối đi",
    concernRatePercent: 37.5,
    concernLabel: "37,5% lo ngại",
    rankLabel: "Điểm nóng nguy cơ #3",
    slideSummary: "Dây điện, thảm dễ xô lệch.",
    clinicalExplanation:
      "Dáng đi của người lớn tuổi có xu hướng nhấc bàn chân thấp hơn mặt sàn. Những tấm thảm lau chân bằng vải mỏng không đế cao su, dây điện quạt/ấm đun vắt ngang lối đi hay vệt nước khu bếp trở thành cái bẫy vấp ngã hàng ngày.",
    recommendedPriority: "P2",
    sampleInterventions: [
      "Đi nẹp gọn toàn bộ dây điện sát chân tường, giải phóng hoàn toàn lối đi chính (P2)",
      "Thay thảm vải xô lệch bằng thảm đế cao su bám sàn phẳng, mép vát mỏng (P2)",
      "Hạ các vật dụng nhà bếp dùng hàng ngày xuống tầm ngang thắt lưng – ngang vai (P3)",
    ],
    hotspotCoords: { xPercent: 68, yPercent: 65 },
    imageSrc: "/images/editorial/zone-kitchen-hallway.webp",
  },
  {
    order: "04",
    slug: "bedroom",
    name: "Phòng ngủ",
    concernRatePercent: 12.5,
    concernLabel: "12,5% lo ngại",
    rankLabel: "Điểm nóng âm thầm ban đêm",
    slideSummary: "Thiếu đèn đêm, đồ xa tầm với.",
    clinicalExplanation:
      "Ít được gia đình chú ý nhưng lại là điểm khởi phát nhiều ca ngã lúc 2–4 giờ sáng: người cao tuổi thức dậy đi vệ sinh đêm khi đang ngái ngủ, mắt chưa thích nghi bóng tối, phải lần tìm công tắc xa giường hoặc rướn người lấy kính, nước uống.",
    recommendedPriority: "P3",
    sampleInterventions: [
      "Lắp đèn ngủ cảm ứng chuyển động ánh sáng vàng dịu dưới gầm giường dẫn lối ra WC (P2)",
      "Sắp xếp kính lão, bình nước ấm, điện thoại, thuốc ngay trên tủ đầu giường ngang tầm tay (P3)",
      "Đảm bảo chiều cao mặt đệm vừa tầm đặt vuông góc bàn chân xuống sàn khi ngồi dậy",
    ],
    hotspotCoords: { xPercent: 37, yPercent: 34 },
    imageSrc: "/images/editorial/zone-bedroom.webp",
  },
];

// Slide 08: Khảo sát nhu cầu ban đầu (N = 16)
export const INITIAL_DEMAND_SURVEY: SurveyBarItem[] = [
  {
    id: "transparent-pricing",
    label: "Muốn gợi ý thiết bị kèm giá minh bạch",
    percent: 81.3,
    percentFormatted: "81,3%",
    ratioNote: "13/16 hộ đồng thuận",
    expandedInsight:
      "Gia đình mong muốn được chỉ dẫn đúng chủng loại thiết bị đạt chuẩn an toàn kèm khoảng giá công khai để tránh mua nhầm hoặc bị báo giá quá cao.",
  },
  {
    id: "unsteady-or-fear",
    label: "Người cao tuổi đi không vững hoặc sợ ngã",
    percent: 80.0,
    percentFormatted: "80,0%",
    ratioNote: "12/15 câu trả lời",
    expandedInsight:
      "Tâm lý sợ ngã khiến người cao tuổi thu mình, hạn chế đi lại — vô tình làm khối cơ suy yếu nhanh hơn và càng làm tăng nguy cơ ngã thật.",
  },
  {
    id: "past-fall-history",
    label: "Gia đình có người cao tuổi từng té ngã",
    percent: 75.0,
    percentFormatted: "75,0%",
    ratioNote: "12/16 hộ gia đình",
    expandedInsight:
      "3 trên 4 hộ khảo sát đã từng chứng kiến ông bà bị ngã, cho thấy rủi ro hiện hữu rất sát sườn trong các gia đình đô thị.",
  },
  {
    id: "turnkey-at-par",
    label: "Muốn mua / thi công trọn gói ngang giá",
    percent: 62.5,
    percentFormatted: "62,5%",
    ratioNote: "10/16 hộ quan tâm",
    expandedInsight:
      "Con cháu bận rộn đánh giá cao mạng lưới kết nối sẵn đơn vị cung cấp & lắp đặt uy tín với chi phí ngang giá thị trường.",
  },
  {
    id: "dont-know-where-to-start",
    label: "Chưa cải thiện vì không biết sửa gì trước",
    percent: 37.5,
    percentFormatted: "37,5%",
    ratioNote: "6/16 hộ bế tắc",
    expandedInsight:
      "Rào cản nhận thức lớn nhất: có quá nhiều thứ trong nhà khiến gia đình bối rối không biết hạng mục nào mới thực sự cấp bách nhất.",
  },
];

export const SURVEY_SAMPLE_FOOTNOTE =
  "Mẫu thăm dò ban đầu (n=16, một số câu n=15); dùng để xác định nhu cầu trọng tâm cho giai đoạn thí điểm.";

// Slide 09: Rào cản thực tế từ khảo sát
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

export const MARKET_OPPORTUNITY_CALLOUT =
  "Cơ hội thị trường: Chuyển mối lo rời rạc thành danh sách hành động rõ thứ tự ưu tiên.";

// Slide 10: Khách hàng mục tiêu - 3 vai trò
export const CUSTOMER_ROLES: CustomerRole[] = [
  {
    step: "1",
    metricBadge: "≥ 60 tuổi",
    roleTitle: "1. Người hưởng lợi",
    slideSummary: "Người cao tuổi sống tại nhà, cùng chọn giải pháp phù hợp.",
    expandedPersona:
      "Ông bà cần cảm giác được tôn trọng trong chính ngôi nhà mình — giải pháp phải tinh tế, gọn gàng, không biến tổ ấm thành không gian bệnh viện lạnh lẽo.",
  },
  {
    step: "2",
    metricBadge: "68,8%",
    roleTitle: "2. Người tìm hiểu",
    slideSummary: "Con cháu tìm kiếm dịch vụ uy tín trên Zalo, mạng xã hội.",
    expandedPersona:
      "Người con/cháu chủ động tra cứu giải pháp chăm sóc cha mẹ trên Zalo, Facebook; ưu tiên đơn vị có nền tảng học thuật Điều dưỡng đáng tin cậy.",
  },
  {
    step: "3",
    metricBadge: "66,7%",
    roleTitle: "3. Người chi trả",
    slideSummary: "Người thân duyệt ngân sách khi thấy quy trình và giá minh bạch.",
    expandedPersona:
      "Người nắm tài chính gia đình sẵn sàng phê duyệt ngay khi thấy quy trình 4 bước rõ ràng, cố vấn chuyên môn kiểm duyệt và bảng giá niêm yết không mập mờ.",
  },
];

export const INITIAL_MARKET_BANNER =
  "Thị trường khởi đầu: Hộ gia đình tại TP.HCM có người cao tuổi đang sinh hoạt tại nhà.";

// Slide 12 & 13 & 14: Giải pháp & Quy trình 4 bước
export const SOLUTION_POSITIONING = {
  statement:
    "“Biến câu hỏi ‘không biết bắt đầu từ đâu’ thành bản kế hoạch an toàn rõ ràng theo điều kiện từng gia đình.”",
  pillars: ["Đúng điểm nguy cơ", "Đúng thứ tự P1–P3", "Theo dõi 7–14 ngày"],
  deliverablesSummary: [
    "Bản đồ theo phòng",
    "Danh sách việc cần làm",
    "Người phụ trách",
    "Lịch kiểm tra lại",
  ],
};

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    stepNumber: "01",
    title: "Đánh giá 4 khu vực",
    slideSummary: "Quét QR, điền biểu mẫu trực quan.",
    expandedDetail:
      "Gia đình quét mã QR thông minh trên Zalo hoặc tờ rơi, trả lời bảng hỏi trực quan cho 4 khu vực (WC, Cầu thang, Bếp & Lối đi, Phòng ngủ) kèm ảnh chụp thực tế trong khoảng 3 phút.",
    durationBadge: "~3 phút trực tuyến",
  },
  {
    stepNumber: "02",
    title: "Xác định ưu tiên",
    slideSummary: "Cố vấn duyệt, phân loại P1–P2–P3.",
    expandedDetail:
      "Dữ liệu hộ gia đình được đối chiếu theo bảng kiểm chuẩn hóa và bắt buộc trình Cố vấn chuyên môn Điều dưỡng rà soát, phân tầng rõ hạng mục P1, P2, P3.",
    durationBadge: "100% cố vấn duyệt",
  },
  {
    stepNumber: "03",
    title: "Đề xuất thiết bị",
    slideSummary: "Gợi ý giải pháp đúng ngân sách hộ.",
    expandedDetail:
      "Bàn giao Bản đồ an toàn theo phòng kèm gợi ý chủng loại thiết bị và khoảng giá tham khảo khách quan, phù hợp đúng điều kiện tài chính và cấu trúc từng căn nhà.",
    durationBadge: "Trung lập & minh bạch",
  },
  {
    stepNumber: "04",
    title: "Theo dõi 7–14 ngày",
    slideSummary: "Gọi lại ghi nhận mức độ hoàn thành.",
    expandedDetail:
      "Sau 7–14 ngày bàn giao, nhóm chủ động gọi điện đồng hành cùng gia đình để ghi nhận tiến độ lắp đặt/sửa đổi thực tế và tháo gỡ vướng mắc phát sinh.",
    durationBadge: "Đồng hành sau bàn giao",
  },
];

export const QR_TOOL_HIGHLIGHTS = [
  {
    title: "Đăng ký trong 3 phút",
    description:
      "Con cháu quét mã QR trên tờ rơi hoặc Zalo để bắt đầu ngay mà không cần cài đặt ứng dụng phức tạp.",
  },
  {
    title: "Ghi nhận thực tế theo phòng",
    description:
      "Biểu mẫu hỏi trực quan 4 khu vực trọng yếu trong nhà, hỗ trợ đính kèm ảnh chụp thực tế nếu cần.",
  },
  {
    title: "Tối ưu chi phí nhân rộng",
    description:
      "Chuẩn hóa luồng thu thập thông tin giúp phục vụ nhiều hộ cùng lúc với chi phí vận hành cực thấp.",
  },
];

// Slide 15: Sản phẩm bàn giao cốt lõi P1-P2-P3
export const PRIORITY_SYSTEM_SPECS: PriorityLevelSpec[] = [
  {
    code: "P1",
    title: "P1 • Ưu tiên xử lý sớm",
    badgeText: "Xử lý ngay trong tuần đầu",
    slideExample: "Xử lý sàn nhà tắm trơn ướt, bổ sung tay vịn chắc chắn.",
    expandedObjective:
      "Tập trung triệt tiêu ngay những mối nguy trực tiếp có xác suất gây trượt ngã chấn thương nặng cao nhất tại khu vực ẩm ướt và bậc cao.",
    concreteChecklist: [
      {
        room: "Nhà tắm & WC",
        task: "Lắp thanh tay vịn inox nhám chữ L chịu lực cạnh bồn cầu & vòi sen",
        assignee: "Anh Minh (Con trai) liên hệ thợ khoan vít nở",
        estimatedBudget: "280.000đ – 450.000đ",
      },
      {
        room: "Nhà tắm & WC",
        task: "Trải thảm cao su thoát nước chống trượt cố định khu vực sàn ướt",
        assignee: "Chị Lan (Con dâu) đặt mua theo kích thước sàn",
        estimatedBudget: "120.000đ – 220.000đ",
      },
    ],
  },
  {
    code: "P2",
    title: "P2 • Cần cải thiện tiếp theo",
    badgeText: "Hoàn thiện trong 7–14 ngày",
    slideExample: "Lắp đèn cảm ứng ban đêm, dọn gọn dây điện lối đi.",
    expandedObjective:
      "Đảm bảo trục giao thông di chuyển ngày và đêm của ông bà luôn đủ ánh sáng dẫn hướng, không còn bẫy vấp từ dây điện hay thảm vải xô lệch.",
    concreteChecklist: [
      {
        room: "Cầu thang & Hành lang",
        task: "Gắn bộ 3 đèn LED cảm ứng chuyển động ánh sáng vàng ấm chân cầu thang",
        assignee: "Anh Minh dán cố định tại bậc đầu, chiếu nghỉ, bậc cuối",
        estimatedBudget: "150.000đ – 270.000đ",
      },
      {
        room: "Bếp & Lối đi",
        task: "Đi nẹp bán nguyệt cố định dây điện quạt/ấm nước & bỏ thảm vải trơn",
        assignee: "Cả gia đình cùng dọn gọn cuối tuần",
        estimatedBudget: "35.000đ – 80.000đ",
      },
    ],
  },
  {
    code: "P3",
    title: "P3 • Lên kế hoạch tối ưu",
    badgeText: "Tối ưu tiện nghi dài hạn",
    slideExample: "Sắp xếp vật dụng thiết yếu trong tầm với tại phòng ngủ.",
    expandedObjective:
      "Tinh chỉnh thói quen sắp đặt nội thất vừa tầm tay với tự nhiên, giúp người cao tuổi duy trì sự độc lập, thoải mái lâu dài mà không phải cúi sâu hay kiễng chân.",
    concreteChecklist: [
      {
        room: "Phòng ngủ Ông Bà",
        task: "Bố trí khay đầu giường ngang mặt nệm đặt sẵn kính lão, bình nước ấm, điện thoại",
        assignee: "Chị Lan cùng Bà sắp xếp theo thói quen thuận tay",
        estimatedBudget: "0đ (Tối ưu đồ sẵn có)",
      },
      {
        room: "Khu vực Bếp",
        task: "Hạ kệ chén bát, hộp trà dùng mỗi sáng xuống ngăn tủ tầm ngang ngực – thắt lưng",
        assignee: "Gia đình sắp xếp lại ngăn tủ bếp",
        estimatedBudget: "0đ (Sắp xếp công thái học)",
      },
    ],
  },
];

export const PRIORITY_MEDICAL_DISCLAIMER =
  "P1–P2–P3 là thứ tự ưu tiên cải thiện môi trường sống, không phải phân loại cấp cứu y khoa.";

// Slide 16 & 17: Phân tích đối thủ cạnh tranh
export const COMPETITOR_MATRIX: CompetitorRow[] = [
  {
    id: "cdc-steadi",
    competitorGroup: "Bảng kiểm miễn phí (CDC STEADI)",
    strengths: "Khoa học, miễn phí",
    weaknessesOrGap: "Chung chung, tự đoán việc làm trước",
    giaAnAdvantage: "Cá thể hóa từng hộ, xếp P1–P3",
  },
  {
    id: "home-care",
    competitorGroup: "Dịch vụ chăm sóc tại nhà",
    strengths: "Có người hỗ trợ sinh hoạt",
    weaknessesOrGap: "Chi phí cao, không cải tạo nhà",
    giaAnAdvantage: "Phòng ngừa gốc từ không gian",
  },
  {
    id: "equipment-shops",
    competitorGroup: "Cửa hàng thiết bị / thi công",
    strengths: "Sẵn hàng, lắp đặt nhanh",
    weaknessesOrGap: "Thiên về bán hàng, thiếu y khoa",
    giaAnAdvantage: "Tư vấn khách quan, công khai giá",
  },
  {
    id: "iot-fall-alert",
    competitorGroup: "Thiết bị IoT cảnh báo ngã",
    strengths: "Báo động khi xảy ra ngã",
    weaknessesOrGap: "Đắt tiền, chỉ báo sau khi đã ngã",
    giaAnAdvantage: "Chi phí từ 99k, ngăn ngã từ đầu",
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
    title: "Chăm sóc viên & IoT",
    highlightIssue: "Chi phí duy trì hàng triệu/tháng.",
    detail:
      "Xử lý phần ngọn hoặc chỉ phát tín hiệu sau khi tai nạn đã xảy ra, không triệt tiêu rủi ro gốc từ mặt sàn nhà trơn trượt.",
  },
  {
    categoryTag: "KHOẢNG TRỐNG CHÚNG TÔI NẮM GIỮ",
    title: "Tư vấn Điều dưỡng Độc lập",
    highlightIssue: "Giá dễ tiếp cận (99k–199k).",
    detail:
      "Cá thể hóa thứ tự P1–P3 cho từng ngôi nhà Việt, giữ vị thế trung lập hoàn toàn với nhà bán thiết bị.",
    isGiaAn: true,
  },
];

export const COOPETITION_STRATEGY_BANNER =
  "Chiến lược hợp tác: Biến cửa hàng thiết bị và đội thi công từ đối thủ gián tiếp thành đối tác phân phối.";

// Slide 18 & 19: Chuyên môn Điều dưỡng & Pháp lý
export const CLINICAL_GOVERNANCE_RULES = [
  {
    title: "Phạm vi sinh viên thực hiện",
    slideSummary:
      "Quan sát 4 khu vực, ghi nhận 3 câu hỏi sàng lọc CDC STEADI.",
    expandedDetail:
      "Sinh viên Điều dưỡng thực hiện thu thập dữ liệu môi trường chuẩn hóa tại 4 không gian sống và ghi nhận bộ 3 câu hỏi sàng lọc nguy cơ té ngã CDC STEADI (tiền sử ngã trong 12 tháng, cảm giác đi đứng không vững, nỗi lo sợ té ngã).",
    isRedFlag: false,
  },
  {
    title: "Bắt buộc giám sát chuyên môn",
    slideSummary:
      "Mọi báo cáo đều được cố vấn chuyên môn duyệt trước khi gửi.",
    expandedDetail:
      "Quy trình kiểm soát chất lượng 100%: không một bản đồ an toàn hay khuyến nghị P1–P3 nào được gửi tới gia đình khi chưa có chữ ký/xác nhận phê duyệt từ Cố vấn chuyên môn Điều dưỡng.",
    isRedFlag: false,
  },
  {
    title: "Không thay thế khám chữa bệnh",
    slideSummary:
      "Chuyển khám ngay nếu chấn thương đầu, ngất, yếu liệt, té lặp lại.",
    expandedDetail:
      "Tuân thủ nghiêm ngặt đạo đức hành nghề: nếu phát hiện dấu hiệu cờ đỏ y khoa (chấn thương đầu, cơn ngất, yếu liệt vận động, té ngã tái diễn nhiều lần), lập tức hướng dẫn gia đình đưa người cao tuổi đến cơ sở y tế chuyên khoa.",
    isRedFlag: true,
  },
];

export const LEGAL_COMPLIANCE_PILLARS = [
  {
    lawTitle: "Luật Khám bệnh, chữa bệnh 2023",
    slideSummary:
      "Định vị tư vấn môi trường sống, không chẩn đoán hay điều trị.",
    expandedDetail:
      "Hoạt động đúng hành lang pháp lý là dịch vụ tư vấn an toàn không gian sinh hoạt gia đình; tuyệt đối không thực hiện chẩn đoán bệnh lý, kê đơn thuốc hay can thiệp lâm sàng.",
  },
  {
    lawTitle: "Nghị định 13/2023/NĐ-CP",
    slideSummary:
      "100% có văn bản đồng thuận và bảo mật dữ liệu cá nhân.",
    expandedDetail:
      "Mọi hộ gia đình đều xác nhận văn bản đồng thuận (Informed Consent) trước khi cung cấp thông tin và hình ảnh nhà ở; dữ liệu cá nhân được phân quyền lưu trữ bảo mật nghiêm ngặt.",
  },
  {
    lawTitle: "Pháp nhân & Hợp đồng minh bạch",
    slideSummary:
      "Đăng ký kinh doanh trước thu phí; công khai hoa hồng đối tác.",
    expandedDetail:
      "Hoàn tất đăng ký pháp nhân kinh doanh hợp lệ trước khi thương mại hóa thu phí (Tháng 5); công khai minh bạch 100% mức hoa hồng liên kết thiết bị (5–10%) để bảo vệ niềm tin khách hàng.",
  },
];

// Slide 21 & 22: Sản phẩm & Chính sách giá + WTP
export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "basic-99k",
    badge: "CƠ BẢN • TỰ ĐÁNH GIÁ",
    name: "Gói Cơ Bản",
    subtitle: "Đánh giá số hóa nhanh qua QR",
    priceVnd: 99000,
    priceFormatted: "99.000đ",
    unitLabel: "/ lượt đánh giá",
    isFlagship: false,
    features: [
      "Quét QR, điền biểu mẫu trực tuyến trong 3 phút.",
      "Nhận báo cáo nhận diện nguy cơ cơ bản tại 4 khu vực.",
      "Gia đình tự xem hướng dẫn và chủ động cải thiện.",
    ],
    expandedValueNote:
      "Phù hợp cho gia đình muốn rà soát bước đầu các điểm rủi ro phổ biến với mức chi phí tiết kiệm nhất.",
  },
  {
    id: "personalized-199k",
    badge: "CÁ NHÂN HÓA • CHỦ LỰC",
    name: "Gói Cá Nhân Hóa",
    subtitle: "Được lựa chọn nhiều nhất cho gói trực tuyến",
    priceVnd: 199000,
    priceFormatted: "199.000đ",
    unitLabel: "/ hồ sơ trọn gói",
    isFlagship: true,
    features: [
      "Rà soát hồ sơ cá thể hóa dưới giám sát chuyên môn 100%.",
      "Bàn giao Bản đồ nhà theo phòng & thứ tự ưu tiên P1–P2–P3.",
      "Gợi ý thiết bị đúng ngân sách & gọi lại theo dõi sau 7–14 ngày.",
    ],
    expandedValueNote:
      "Giải pháp chủ lực kết hợp trọn vẹn chuyên môn Điều dưỡng, cá thể hóa từng căn nhà và sự đồng hành sát sao sau bàn giao.",
  },
  {
    id: "home-visit-299k",
    badge: "THĂM NHÀ • THỬ NGHIỆM",
    name: "Gói Thăm Nhà 60 Phút",
    subtitle: "Khảo sát trực tiếp tại hộ gia đình",
    priceVnd: 299000,
    priceFormatted: "299.000đ",
    unitLabel: "/ buổi khảo sát 60 phút",
    isFlagship: false,
    isExperimental: true,
    legalNote:
      "Mức giá 299.000đ dựa trên 50% khảo sát chọn; chỉ thương mại hóa sau khi hoàn tất điều kiện chuyên môn và pháp lý (áp dụng cọc 30% khi triển khai).",
    features: [
      "Khảo sát trực tiếp 60 phút tại nhà trên cả 4 khu vực.",
      "Tư vấn trực quan tại chỗ cùng gia đình kèm báo cáo P1–P3.",
      "Triển khai thương mại khi đủ nhân sự chuyên môn và pháp lý.",
    ],
    expandedValueNote:
      "Đáp ứng nhu cầu được khảo sát tận nơi của các gia đình có cấu trúc nhà phố phức tạp tại TP.HCM.",
  },
];

export const WTP_CHART_DATA: WtpBracketPoint[] = [
  { bracket: "Miễn phí", onlineQrPercent: 31.3, homeVisitPercent: 0 },
  { bracket: "99.000đ", onlineQrPercent: 31.3, homeVisitPercent: 37.5 },
  { bracket: "199.000đ", onlineQrPercent: 37.5, homeVisitPercent: 0 },
  { bracket: "299.000đ", onlineQrPercent: 0, homeVisitPercent: 50.0 },
  { bracket: "399–499k", onlineQrPercent: 0, homeVisitPercent: 12.5 },
];

export const WTP_FREE_TRIAL_CALLOUT =
  "46,7% (7/15) người khảo sát muốn trải nghiệm miễn phí — nguồn khách hàng sẵn sàng cho giai đoạn thí điểm.";

// Slide 25, 26, 24, 03: Thí điểm 15 hộ, Lộ trình 6 tháng, 4 kênh & 3 giai đoạn
export const PILOT_PLAN_HCMC = {
  headline: "Thí điểm 15 hộ tại TP.HCM để chứng minh giá trị",
  badges: [
    { value: "15 hộ", sub: "Miễn phí, tự nguyện" },
    { value: "1–2 phường", sub: "Địa bàn TP.HCM" },
    { value: "100%", sub: "Đồng thuận văn bản" },
  ],
  details: [
    {
      label: "Tiêu chí chọn hộ",
      content: "Có người ≥60 tuổi đang sinh hoạt tại nhà.",
    },
    {
      label: "Lý do chọn TP.HCM",
      content:
        "Chủ động tiếp cận địa bàn gần trường Đại học Văn Lang, dễ dàng bám sát và hỗ trợ thực tế.",
    },
    {
      label: "Quy trình đo lường",
      content:
        "Gửi báo cáo mẫu P1–P3 hoàn chỉnh và gọi lại sau 7–14 ngày để đo lường tỷ lệ cải thiện thực.",
    },
  ],
};

export const SIX_MONTH_ROADMAP: MonthlyMilestone[] = [
  {
    monthCode: "T1",
    monthTitle: "Tháng 1",
    slideSummary: "Rà soát bảng kiểm & bảo mật",
    expandedDeliverable:
      "Chuẩn hóa bảng kiểm 4 khu vực cùng cố vấn Điều dưỡng, hoàn thiện mẫu văn bản đồng thuận theo Nghị định 13/2023/NĐ-CP.",
  },
  {
    monthCode: "T2",
    monthTitle: "Tháng 2",
    slideSummary: "Hoàn thiện QR & báo cáo mẫu",
    expandedDeliverable:
      "Đóng gói biểu mẫu số hóa QR 3 phút, hoàn chỉnh giao diện Bản đồ an toàn theo phòng & khung báo cáo P1–P2–P3.",
  },
  {
    monthCode: "T3",
    monthTitle: "Tháng 3",
    slideSummary: "Tuyển và thí điểm 15 hộ",
    expandedDeliverable:
      "Phối hợp mạng lưới gần trường tuyển chọn 15 hộ gia đình tự nguyện tại 1–2 phường TP.HCM và bàn giao báo cáo miễn phí.",
  },
  {
    monthCode: "T4",
    monthTitle: "Tháng 4",
    slideSummary: "Thu phản hồi & tối ưu lỗi",
    expandedDeliverable:
      "Gọi lại sau 7–14 ngày đo tỷ lệ thực hiện cải thiện, ghi nhận góp ý từ ông bà & con cháu để tinh chỉnh quy trình.",
  },
  {
    monthCode: "T5",
    monthTitle: "Tháng 5",
    slideSummary: "Kiểm chứng giá & thu phí",
    expandedDeliverable:
      "Hoàn tất đăng ký kinh doanh hợp pháp và thử nghiệm thu phí thương mại gói 99.000đ & 199.000đ trên tập khách hàng thật.",
  },
  {
    monthCode: "T6",
    monthTitle: "Tháng 6",
    slideSummary: "Tổng kết, quyết định mở rộng",
    expandedDeliverable:
      "Đánh giá toàn diện bộ 3 chỉ số KPI kiểm chứng, hoàn thiện hồ sơ gọi đồng hành và mở rộng quy mô thương mại hóa B2C.",
  },
];

export const PILOT_KPI_GAUGES: PilotKpiGauge[] = [
  {
    id: "form-completion",
    targetText: "≥ 80%",
    percentValue: 80,
    label: "Hộ hoàn thành biểu mẫu đánh giá",
    meaning: "Chứng minh công cụ QR trực quan, dễ thao tác với gia đình Việt.",
  },
  {
    id: "priority-clarity",
    targetText: "≥ 80%",
    percentValue: 80,
    label: "Hiểu rõ 3 mức ưu tiên P1–P3",
    meaning: "Chứng minh báo cáo bàn giao mạch lạc, không gây rối chuyên môn.",
  },
  {
    id: "action-conversion",
    targetText: "≥ 60%",
    percentValue: 60,
    label: "Thực hiện ≥1 cải thiện sau 14 ngày",
    meaning: "Chỉ số tác động thực tế quan trọng nhất: ngôi nhà thực sự an toàn hơn.",
  },
];

export const ACQUISITION_CHANNELS = [
  {
    title: "Kênh trực tiếp",
    description: "Người thân, mạng lưới sinh viên Điều dưỡng và người chăm sóc người cao tuổi.",
  },
  {
    title: "Kênh cộng đồng",
    description: "CLB người cao tuổi, hội đoàn và tổ dân phố tại địa phương TP.HCM.",
  },
  {
    title: "Kênh số hóa",
    description: "Zalo, mạng xã hội, website truyền thông, tờ rơi và brochure gắn mã QR.",
  },
  {
    title: "Kênh đối tác",
    description: "Cửa hàng thiết bị an toàn và đội ngũ thợ cải tạo, sửa chữa nhà ở.",
  },
];

export const CONVERSION_FUNNEL_STEPS = [
  "1. Tiếp cận",
  "2. Đăng ký QR",
  "3. Hoàn thành đánh giá",
  "4. Thực hiện ≥1 cải thiện",
];

export const THREE_STAGE_MASTER_ROADMAP: StrategicStage[] = [
  {
    horizonBadge: "NGẮN HẠN • 6 THÁNG",
    title: "Kiểm chứng thực tế",
    bullets: [
      "Thí điểm 15 hộ gia đình tại TP.HCM.",
      "Chuẩn hóa bảng kiểm cùng cố vấn.",
      "Đạt ≥60% hộ cải thiện sau 14 ngày.",
    ],
    expandedVision:
      "Xây dựng bằng chứng thực địa vững chắc về tính khả thi và hiệu quả thay đổi hành vi an toàn tại hộ gia đình.",
  },
  {
    horizonBadge: "TRUNG HẠN • 1 – 2 NĂM",
    title: "Thương mại hóa B2C",
    bullets: [
      "Đạt điểm hòa vốn 40+ đơn/tháng.",
      "Mở rộng gói thăm nhà khi đủ pháp lý.",
      "Kết nối mạng lưới thiết bị an toàn.",
    ],
    expandedVision:
      "Vận hành tự chủ tài chính bền vững trên thị trường hộ gia đình đô thị và hoàn thiện chuỗi đối tác cung ứng – lắp đặt minh bạch.",
  },
  {
    horizonBadge: "DÀI HẠN • 3 NĂM+",
    title: "Hệ sinh thái B2B",
    bullets: [
      "Đạt 75+ đơn/tháng, dương lũy kế.",
      "Hợp tác viện dưỡng lão, cơ sở y tế.",
      "Chuẩn hóa mô hình tại các đô thị lớn.",
    ],
    expandedVision:
      "Trở thành đơn vị tiên phong chuẩn hóa đánh giá môi trường sống an toàn cho người cao tuổi tại Việt Nam cả ở mảng B2C và B2B.",
  },
];

// Slide 23, 27, 28, 30: Mô hình doanh thu, Ngân sách, Tài chính 3 năm & Mời đồng hành
export const REVENUE_GROWTH_STAGES = [
  {
    stage: "1",
    title: "Giai đoạn 1 • Phí dịch vụ B2C",
    summary: "Thanh toán QR gói 99k / 199k; gói thăm nhà cọc 30%.",
    detail:
      "Dòng tiền trực tiếp, thu ngay qua mã QR thanh toán trước khi xử lý báo cáo; cơ chế đặt cọc 30% cho gói thăm nhà giúp khóa lịch nhân sự hiệu quả.",
  },
  {
    stage: "2",
    title: "Giai đoạn 2 • Hoa hồng thiết bị (5–10%)",
    summary: "Liên kết cửa hàng thiết bị, đội thi công; công khai 100%.",
    detail:
      "Gia tăng giá trị vòng đời khách hàng mà không đội giá bán lẻ; cam kết công khai 100% tỷ lệ hoa hồng để giữ vững vị thế tư vấn Điều dưỡng trung lập.",
  },
  {
    stage: "3",
    title: "Giai đoạn 3 • Hợp đồng B2B",
    summary: "Đánh giá định kỳ cho viện dưỡng lão, cơ sở chăm sóc.",
    detail:
      "Nguồn doanh thu định kỳ quy mô lớn thông qua dịch vụ kiểm toán an toàn không gian và đào tạo phòng ngừa té ngã cho các tổ chức chăm sóc lão khoa.",
  },
];

export const PILOT_BUDGET_TOTAL_VND = "3.000.000đ";

export const PILOT_BUDGET_ITEMS: PilotBudgetItem[] = [
  {
    id: "personnel-review",
    category: "Rà soát & hỗ trợ nhân sự",
    sharePercent: 42.5,
    amountVnd: 1275000,
    amountFormatted: "1.275.000đ",
    color: "#2C5545",
  },
  {
    id: "travel-15-homes",
    category: "Đi lại thăm 15 hộ",
    sharePercent: 25.0,
    amountVnd: 750000,
    amountFormatted: "750.000đ",
    color: "#C86D4B",
  },
  {
    id: "print-qr-collateral",
    category: "Tờ rơi, brochure, mã QR",
    sharePercent: 16.7,
    amountVnd: 500000,
    amountFormatted: "500.000đ",
    color: "#D49A4A",
  },
  {
    id: "contingency",
    category: "Dự phòng vận hành",
    sharePercent: 15.8,
    amountVnd: 475000,
    amountFormatted: "475.000đ",
    color: "#7A8680",
  },
];

export const UNIT_ECONOMICS = {
  scenario50Title: "KỊCH BẢN 50 ĐƠN / THÁNG",
  scenario50Revenue: "6,95 triệu / tháng",
  scenario50Mix: "30 gói 99k + 20 gói 199k (~1,7 đơn/ngày).",
  breakevenTitle: "ĐIỂM HÒA VỐN LÝ THUYẾT",
  breakevenOrders: "~39 đơn / tháng",
  breakevenNote: "Định phí giả định 3 tr/tháng; thặng dư +0,9 tr tại 50 đơn.",
};

export const THREE_YEAR_PROJECTIONS: FinancialYearProjection[] = [
  {
    yearLabel: "Năm 1",
    ordersPerMonth: 20,
    ordersLabel: "Năm 1 (20 đơn/th)",
    annualRevenueMillion: 35.76,
    netOperatingMillion: -18.84,
    revenueFormatted: "35,76 tr",
    netFormatted: "-18,84 tr",
    note: "Đầu tư năm đầu (gồm 3 tr pilot) & xây nền tảng niềm tin",
  },
  {
    yearLabel: "Năm 2",
    ordersPerMonth: 50,
    ordersLabel: "Năm 2 (50 đơn/th)",
    annualRevenueMillion: 83.4,
    netOperatingMillion: 10.8,
    revenueFormatted: "83,40 tr",
    netFormatted: "+10,80 tr",
    note: "Vượt điểm hòa vốn (~39 đơn/th), tạo thặng dư vận hành ổn định",
  },
  {
    yearLabel: "Năm 3",
    ordersPerMonth: 75,
    ordersLabel: "Năm 3 (75 đơn/th)",
    annualRevenueMillion: 125.1,
    netOperatingMillion: 34.2,
    revenueFormatted: "125,10 tr",
    netFormatted: "+34,20 tr",
    note: "Tăng trưởng bền vững, đạt dương lũy kế +26,16 triệu đồng",
  },
];

export const FINANCIAL_CUMULATIVE_BADGE =
  "Tăng trưởng ổn định • Dương lũy kế +26,16 triệu năm 3";

export const FINANCIAL_UPSIDE_NOTE =
  "Biên độ tăng trưởng chưa tính vào dự phóng: Gói thăm nhà 299k, hợp đồng B2B và hoa hồng đối tác 5–10%.";

export const FINANCIAL_ASSUMPTION_FOOTNOTE =
  "Kịch bản giả định với định phí 3 triệu/tháng; thặng dư trước thuế, lương nhóm, phí cố vấn và pháp lý phát sinh.";

export const INVESTOR_CORE_THESES = [
  {
    number: "1",
    title: "1. Thị trường thật & Cấp thiết",
    summary: "69,6% ca té ngã tại nhà; 81,3% gia đình cần hướng dẫn rõ.",
  },
  {
    number: "2",
    title: "2. Khác biệt chuẩn Điều dưỡng",
    summary: "Giám sát chuyên môn 100%, ưu tiên P1–P3, pháp lý chặt.",
  },
  {
    number: "3",
    title: "3. Rủi ro thấp, dễ nhân rộng",
    summary: "Thí điểm 15 hộ với 3 triệu đồng; hòa vốn chỉ 39 đơn/tháng.",
  },
];

export const PARTNER_INVITATION_GROUPS = [
  "Quỹ ươm tạo",
  "Cố vấn Điều dưỡng",
  "Đối tác thiết bị an toàn",
];

// Slide 29: Đội ngũ & Quản trị chất lượng
export const CIEN_TEAM_MEMBERS: TeamMember[] = [
  {
    code: "01",
    department: "ĐIỀU PHỐI",
    fullName: "Nguyễn Ngọc Thanh Mụi",
    slideRole: "Quản lý tiến độ, đối tác.",
    expandedResponsibility:
      "Điều phối tổng thể lộ trình thực thi T1–T6, quản trị nguồn lực thí điểm 15 hộ gia đình và thiết lập mạng lưới đối tác thiết bị an toàn.",
  },
  {
    code: "02",
    department: "CHUYÊN MÔN",
    fullName: "Lê Mỹ Duyên",
    slideRole: "Bảng câu hỏi và bảng kiểm.",
    expandedResponsibility:
      "Biên soạn, chuẩn hóa bộ câu hỏi sàng lọc CDC STEADI và bảng kiểm đánh giá 4 khu vực sống phối hợp trực tiếp cùng Cố vấn Điều dưỡng.",
  },
  {
    code: "03",
    department: "TRUYỀN THÔNG",
    fullName: "Phạm Ngọc Bảo Châu",
    slideRole: "Khảo sát và kết nối cộng đồng.",
    expandedResponsibility:
      "Phụ trách khảo sát nhu cầu hộ gia đình, truyền thông giáo dục phòng ngừa té ngã trên Zalo/MXH và kết nối CLB Người cao tuổi địa phương.",
  },
  {
    code: "04",
    department: "CÔNG NGHỆ",
    fullName: "Trần Thị Hải Vân",
    slideRole: "QR, biểu mẫu và dữ liệu.",
    expandedResponsibility:
      "Thiết kế hệ thống mã QR thông minh, vận hành biểu mẫu số hóa theo phòng và quản trị bảo mật dữ liệu khách hàng theo Nghị định 13/2023.",
  },
];

export const QUALITY_CONTROL_COMMITMENTS = [
  "100% có đồng thuận trước khảo sát",
  "Cố vấn duyệt báo cáo trước khi gửi",
  "Bảo mật thông tin khách hàng",
];


// Vòng 2 Editorial Redesign: Bộ 7 câu hỏi thường gặp (FAQ) chuyên sâu cho Gia đình & Đối tác
export interface EditorialFaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export const EDITORIAL_FAQ_ITEMS: EditorialFaqItem[] = [
  {
    id: "aesthetic-no-hospital",
    number: "01",
    question:
      "Việc lắp tay vịn hay xử lý chống trượt có phải đục phá tường gạch và làm ngôi nhà trông giống bệnh viện không?",
    answer:
      "Hoàn toàn không cần đục phá kết cấu phòng. Gia An ưu tiên các giải pháp can thiệp tinh gọn và giàu tính thẩm mỹ: thanh điểm tựa inox mờ hoặc phối vân gỗ ấm thay cho inox y tế sáng lạnh, đèn ngủ cảm ứng ánh sáng vàng dịu (2700K) giấu gọn dưới gầm giường, và thảm thoát nước hoặc băng tăng ma sát tiệp màu gạch lát. Mục tiêu của chúng tôi là để ông bà bước đi vững vàng trong một không gian vẫn giữ nguyên hơi ấm thân thuộc của gia đình.",
  },
  {
    id: "elder-psychology",
    number: "02",
    question:
      "Cha mẹ lớn tuổi thường ngại thay đổi và sợ cảm giác 'mình đã già yếu' — Gia An tiếp cận thế nào để ông bà vui vẻ đồng thuận?",
    answer:
      "Đây là rào cản tâm lý rất thật mà 18,8% hộ gia đình trong khảo sát của chúng tôi gặp phải. Thay vì áp đặt dưới danh nghĩa 'phòng tai nạn cho người già', báo cáo P1–P2–P3 của Gia An giải thích theo hướng nâng cấp sự tiện nghi và tôn trọng thói quen sẵn có: giữ nguyên chiếc ghế ông hay ngồi, chỉ mở rộng lối đi thông thoáng tối thiểu 90cm và đưa kệ trà, kính lão, bình nước ấm về đúng tầm tay tự nhiên để ông bà tự chủ sinh hoạt mà không cần nhờ vả con cháu.",
  },
  {
    id: "timeline-process",
    number: "03",
    question:
      "Từ lúc gửi thông tin khảo sát đến khi nhận Bản đồ an toàn P1–P2–P3 và hoàn thiện cải tạo mất bao lâu?",
    answer:
      "Bước điền biểu mẫu trực tuyến kèm ảnh chụp 4 khu vực qua mã QR chỉ mất khoảng 3 phút. Sau khi tiếp nhận, hồ sơ được đối chiếu bảng kiểm và trình Cố vấn chuyên môn Điều dưỡng rà soát 100% trước khi bàn giao trong vòng 24–48 giờ. Các hạng mục ưu tiên cấp thiết (P1) thường có thể lắp đặt xong chỉ trong một buổi cuối tuần; sau 7–14 ngày, nhóm sẽ chủ động gọi lại kiểm tra mức độ phù hợp thực tế.",
  },
  {
    id: "cost-breakdown",
    number: "04",
    question:
      "Ngoài phí tư vấn (99.000đ – 299.000đ), ngân sách thực tế để mua sắm thiết bị cải tạo từng phòng khoảng bao nhiêu?",
    answer:
      "Gia An thiết kế lộ trình khớp với khả năng tài chính thực tế của từng hộ. Nhiều hạng mục P3 (sắp xếp lại chiều cao kệ bếp, tủ đầu giường, dọn thoáng lối đi) có chi phí 0đ. Với các hạng mục P1 và P2 cần vật tư, ngân sách tham khảo rất vừa phải và minh bạch: nẹp gọn dây điện hoặc thảm bám sàn từ 35.000đ – 220.000đ, bộ đèn cảm ứng dẫn hướng ban đêm khoảng 150.000đ – 270.000đ, và thanh tay vịn chịu lực chuẩn trong nhà tắm từ 280.000đ – 450.000đ.",
  },
  {
    id: "clinical-standard-boundary",
    number: "05",
    question:
      "Hệ thống P1–P2–P3 dựa trên tiêu chuẩn chuyên môn nào và khác gì với việc khám chữa bệnh y khoa?",
    answer:
      "Quy trình đánh giá của Gia An kết hợp bộ câu hỏi sàng lọc nguy cơ té ngã CDC STEADI (Hoa Kỳ), bằng chứng y học thực chứng Cochrane (2023) và sự giám sát trực tiếp của Cố vấn Khoa Điều Dưỡng – Trường Đại học Văn Lang. Tuy nhiên, Gia An tuân thủ nghiêm Luật Khám bệnh, chữa bệnh 2023: P1–P2–P3 là thứ tự ưu tiên cải tạo không gian sống, không phải phân loại cấp cứu hay chẩn đoán bệnh lý. Khi phát hiện dấu hiệu cờ đỏ (ngất, chấn thương đầu, yếu liệt, té tái diễn), chúng tôi hướng dẫn gia đình đưa người cao tuổi đi khám chuyên khoa ngay.",
  },
  {
    id: "neutrality-and-warranty",
    number: "06",
    question:
      "Gia An có trực tiếp bán thiết bị không, và việc lắp đặt hay bảo trì sau đó được hỗ trợ ra sao?",
    answer:
      "Để giữ vị thế tư vấn Điều dưỡng khách quan, Gia An không ép buộc khách hàng mua thiết bị của bất kỳ hãng nào. Trong hồ sơ bàn giao, gia đình nhận thông số kỹ thuật chuẩn và khoảng giá thị trường minh bạch để tự mua hoặc nhờ mạng lưới đơn vị thi công liên kết lắp đặt ngang giá niêm yết (mọi khoản hoa hồng liên kết 5–10% đều được công khai 100%). Cuộc gọi đồng hành sau 7–14 ngày giúp rà soát lại độ chắc chắn, chiều cao lắp đặt và bảo dưỡng định kỳ.",
  },
  {
    id: "pilot-and-partnership",
    number: "07",
    question:
      "Làm thế nào để đăng ký 1 trong 15 suất thí điểm miễn phí tại TP.HCM hoặc kết nối hợp tác cùng dự án?",
    answer:
      "Chương trình thí điểm miễn phí dành cho 15 hộ gia đình tự nguyện tại TP.HCM (ưu tiên các phường lân cận Trường Đại học Văn Lang) có người thân từ 60 tuổi trở lên đang sinh hoạt tại nhà và đồng thuận bảo mật dữ liệu theo Nghị định 13/2023/NĐ-CP. Quý gia đình, cũng như các Quỹ ươm tạo, Cố vấn Điều dưỡng và Đối tác thiết bị/thi công có thể để lại thông tin ngay tại biểu mẫu cuối trang để nhóm CIEN liên hệ trực tiếp.",
  },
];
