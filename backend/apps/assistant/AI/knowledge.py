"""
Hệ thống Tri thức Chuẩn hóa (Knowledge Base) của Thư viện Trường ĐH Giao thông Vận tải TP.HCM (UTH).
File data hoàn chỉnh giúp UTHie AI phân loại ý định chính xác, trả lời thông minh, đúng trọng tâm
và không bao giờ gợi ý sách thừa thãi khi người dùng chỉ trò chuyện xã giao hoặc hỏi thủ tục.
"""

# ─── 1. THÔNG TIN HỆ THỐNG VÀ 3 CƠ SỞ UTH ───────────────────────────────────────
UTH_CAMPUSES_DATA = {
    "cs1": {
        "name": "Cơ sở 1 (Trụ sở chính & Thư viện Trung tâm)",
        "address": "Số 2, đường Võ Oanh (đường D3 cũ), Phường 25, Quận Bình Thạnh, TP.HCM",
        "library_space": "Tòa C (Tòa nhà Trung tâm Thư viện UTH) gồm các phòng đọc mở, phòng đa phương tiện, không gian tự học có máy lạnh và wifi tốc độ cao.",
        "opening_hours": {
            "weekday": "Thứ Hai đến Thứ Sáu: 07h30 – 20h30 (mở thông tầm buổi trưa)",
            "saturday": "Thứ Bảy: 07h30 – 17h30",
            "sunday": "Chủ Nhật và các ngày nghỉ Lễ/Tết: Nghỉ",
        },
        "description": "Cơ sở có quy mô lưu trữ và diện tích phục vụ lớn nhất toàn trường, đầy đủ tài liệu tất cả các chuyên ngành.",
    },
    "cs2": {
        "name": "Cơ sở 2 (Cơ sở TP. Thủ Đức)",
        "address": "Số 10, Đường số 12, Phường An Khánh, TP. Thủ Đức (Khu vực Quận 2 cũ), TP.HCM",
        "library_space": "Phòng đọc Thư viện Cơ sở 2 phục vụ tài liệu chuyên ngành Hàng hải, Logistics, Cơ khí tàu thủy và các môn đại cương.",
        "opening_hours": {
            "weekday": "Thứ Hai đến Thứ Sáu: Sáng từ 07h30 – 12h00; Chiều từ 13h00 – 16h30",
            "saturday": "Thứ Bảy: Nghỉ",
            "sunday": "Chủ Nhật và ngày Lễ/Tết: Nghỉ",
        },
        "description": "Phục vụ sinh viên học tập tại cơ sở Thủ Đức.",
    },
    "cs3": {
        "name": "Cơ sở 3 (Cơ sở Quận 12)",
        "address": "Số 70, đường Tô Ký, Phường Trung Mỹ Tây, Quận 12, TP.HCM",
        "library_space": "Thư viện Cơ sở 3 phục vụ sinh viên khối Kỹ thuật Công trình, Cơ khí và Giao thông.",
        "opening_hours": {
            "weekday": "Thứ Hai đến Thứ Bảy: 07h30 – 16h30 (mở thông tầm buổi trưa)",
            "sunday": "Chủ Nhật và ngày Lễ/Tết: Nghỉ",
        },
        "description": "Phục vụ sinh viên học tập tại cơ sở Quận 12.",
    },
}

# ─── 2. QUY CHẾ VÀ CHÍNH SÁCH LƯU THÔNG TÀI LIỆU ──────────────────────────────
CIRCULATION_POLICIES_DATA = {
    "student": {
        "max_borrow_limit": 5,
        "max_borrow_days": 14,
        "renewal_times": 1,
        "renewal_days_added": 7,
        "policy_note": "Sinh viên được mượn tối đa 5 cuốn trong 14 ngày. Có thể gia hạn trực tuyến 1 lần (+7 ngày) tại mục 'Sách của tôi' (/loans) trước khi sách đáo hạn.",
    },
    "lecturer": {
        "max_borrow_limit": 10,
        "max_borrow_days": 30,
        "renewal_times": 1,
        "renewal_days_added": 7,
        "policy_note": "Giảng viên/Thầy cô được mượn tối đa 10 cuốn trong 30 ngày. Gia hạn trực tuyến 1 lần (+7 ngày).",
    },
    "fine_rate_vnd_per_day": 2000,
    "fine_rule": "CHÍNH XÁC là 2.000 VNĐ / cuốn / ngày trễ hạn (TUYỆT ĐỐI KHÔNG PHẢI 5.000 VNĐ). Bạn đọc nợ phạt có thể xem chi tiết và nộp phạt trực tuyến tại mục 'Tiền phạt' (/fines) hoặc quầy lưu thông.",
    "fee_and_card_rule": (
        "QUY ĐỊNH CHUẨN XÁC VỀ LỆ PHÍ CẤP THẺ 100.000 VNĐ VÀ MƯỢN SÁCH: "
        "1. LỆ PHÍ CẤP THẺ BẠN ĐỌC MỚI (LÀM THẺ / MỞ TÀI KHOẢN THƯ VIỆN): "
        "   - Đúng theo nghiệp vụ thủ thư: Lệ phí cấp thẻ thư viện mới là 100.000 VNĐ / thẻ (thời hạn 1 năm học). "
        "   - Hình thức thu: Thủ thư thu trực tiếp tại Quầy lưu thông bằng Tiền mặt (in biên lai thu phí) HOẶC sinh viên quét mã chuyển khoản VietQR SePay (Sacombank) 100.000 VNĐ để hệ thống tự động đối soát và kích hoạt thẻ. "
        "   - Sau khi hoàn tất nộp phí 100.000 VNĐ, tài khoản bạn đọc được kích hoạt đầy đủ quyền mượn sách và in thẻ kèm mã vạch Code128. "
        "2. CHI PHÍ MƯỢN SÁCH HỌC TẬP (KHI ĐÃ CÓ THẺ): "
        "   - Mượn sách là HOÀN TOÀN MIỄN PHÍ (0 ĐỒNG), thư viện KHÔNG thu tiền đặt cọc hay thế chân tài liệu. "
        "   - Sinh viên được mượn tối đa 5 cuốn trong 14 ngày (gia hạn online 1 lần +7 ngày). "
        "3. CHI PHÍ PHÁT SINH KHI VI PHẠM: "
        "   - Phí phạt trễ hạn: 2.000 VNĐ / cuốn / ngày trễ. "
        "   - Làm hỏng/mất sách: Bồi thường theo % giá bìa + 20.000 VNĐ phí xử lý kỹ thuật."
    ),
    "reservation_hold_hours": 48,
    "reservation_hold_days": 3,
    "reservation_rule": (
        "Quy chế Đặt trước tài liệu Thư viện UTH (Chuẩn hóa 2 giai đoạn: Vận chuyển ra quầy & Đã sẵn sàng): "
        "1. Quy trình 2 giai đoạn: "
        "- Khi bạn đọc bấm đặt trước sách: Bản sao được giữ riêng và chuyển sang trạng thái 'Đang chờ vận chuyển' (thủ thư chuẩn bị sách từ kho). "
        "- Khi thủ thư mang sách ra Quầy lưu thông và xác nhận trên hệ thống: Sách chuyển sang trạng thái 'Đã sẵn sàng' (bắt đầu tính thời hạn giữ sách 3 ngày làm việc để bạn đọc đến nhận). "
        "2. Chính sách hủy đặt trước & Phạt No-show: "
        "- HỦY MIỄN PHÍ (KHÔNG TÍNH VI PHẠM, 0 NO-SHOW): "
        "  + Hủy trong vòng 1 tiếng (thời gian ân hạn 60 phút) kể từ khi đặt trước (dù sách đã ra quầy hay chưa). "
        "  + HOẶC Hủy bất cứ lúc nào khi sách vẫn ở trạng thái 'Đang chờ vận chuyển' (chưa được thủ thư đem ra quầy). "
        "  + HOẶC Hủy khi đang ở 'Hàng chờ đặt trước' (Pending queue). "
        "  Khi hủy miễn phí, sách lập tức được tự động chuyển cho bạn đọc tiếp theo trong hàng đợi hoặc trả về kho sách khả dụng. "
        "- HỦY BỊ TÍNH VI PHẠM (1 LẦN NO-SHOW): "
        "  + Chỉ bị tính 1 lần vi phạm khi: Sách ĐÃ ĐƯỢC thủ thư đem ra quầy ('Đã sẵn sàng') VÀ đã quá 1 tiếng kể từ lúc đặt trước mà bạn đọc chủ động bấm hủy trên web. "
        "  + HOẶC bạn đọc để sách hết hạn 3 ngày mà không đến nhận sách tại quầy. "
        "3. Chế tài 3 lần No-show: Nếu tích lũy đủ 3 lần vi phạm No-show trong vòng 90 ngày, tài khoản sẽ TỰ ĐỘNG BỊ KHÓA QUYỀN MƯỢN SÁCH TRONG 30 NGÀY (Lý do: 'Khóa do 3 lần không đến nhận sách đúng hẹn'). "
        "4. Phí phạt tiền: Việc hủy sách hoặc vi phạm no-show KHÔNG BỊ PHẠT TIỀN (chỉ ghi nhận lượt vi phạm no-show tính vào ngưỡng 3 lần để khóa thẻ 30 ngày)."
    ),
}

# ─── 2.1 QUY ĐỊNH BỒI THƯỜNG HƯ HẠI, MẤT SÁCH VÀ CHẾ TÀI ──────────────────────
COMPENSATION_AND_DAMAGE_RULES = {
    "damage_tiers": [
        "Hỏng nhẹ (gấp nếp trang, viết vẽ bẩn dưới 5 trang, không mất chữ, không rách nội dung): Bồi thường 20% giá bìa sách.",
        "Hỏng vừa (rách bìa, bong tróc gáy sách, ẩm mốc nhẹ, rách/mất dưới 10% số trang nhưng nội dung chính còn đọc được): Bồi thường 50% giá bìa sách.",
        "Hỏng nặng (ẩm mốc mục nát toàn bộ, rách mất nhiều trang nội dung quan trọng, không thể tiếp tục phục vụ): Bồi thường 100% giá bìa sách như trường hợp mất sách.",
    ],
    "lost_book_rule": "Mất sách: Bồi thường 100% giá bìa sách (theo giá niêm yết trong hệ thống thư viện) + 20.000 VNĐ phí xử lý kỹ thuật/nghiệp vụ lưu thông + Tiền phạt trễ hạn tính đến thời điểm khai báo mất (nếu sách đã quá hạn: 2.000 VNĐ/cuốn/ngày).",
    "disciplinary_rule": "Chế tài khóa thẻ: Khi bạn đọc có sách quá hạn chưa trả hoặc phát sinh nợ phạt/bồi thường chưa thanh toán, hệ thống sẽ tạm khóa quyền mượn sách mới. Để mở khóa thẻ: Bạn đọc chỉ cần trả sách và thanh toán nợ (tại quầy lưu thông hoặc thanh toán online qua VietQR tại mục 'Tiền phạt' /fines). Hệ thống sẽ tự động mở khóa thẻ tức thì ngay khi thanh toán thành công.",
    "formula_summary": "Tổng tiền nộp khi mất sách = Giá bìa sách + Phí xử lý (20.000 VNĐ) + Tiền phạt quá hạn (Số ngày trễ x 2.000 VNĐ/ngày).",
}

# ─── 3. QUY TRÌNH MƯỢN TRẢ SÁCH TẠI THƯ VIỆN UTH ──────────────────────────────
CIRCULATION_PROCEDURES_DATA = {
    "borrow": [
        "Bước 1: Tra cứu sách trên Cổng Thư viện số UTH (/search) hoặc hỏi UTHie AI để biết tên sách, vị trí kệ và cơ sở còn sách.",
        "Bước 2: Đến Thư viện UTH (Cơ sở 1 Tòa C, Cơ sở 2 hoặc 3), tìm sách theo mã xếp giá trên giá sách.",
        "Bước 3: Mang sách cùng Thẻ sinh viên/học viên đến Quầy lưu thông để thủ thư quét mã vạch Code128 ghi mượn vào hệ thống.",
        "Bước 4: Kiểm tra thông tin hạn trả trên cổng thư viện (/loans). Sinh viên: 14 ngày; Giảng viên: 30 ngày.",
    ],
    "return": [
        "Bước 1: Trực tiếp mang sách cùng Thẻ sinh viên/học viên (hoặc mã thẻ bạn đọc) đến Quầy lưu thông tại Thư viện UTH (Cơ sở 1 Tòa C, Cơ sở 2 hoặc 3).",
        "Bước 2: Thủ thư quét mã thẻ của chính sinh viên và quét mã vạch Code128 trên sách để đối soát và ghi nhận trả sách vào hệ thống.",
        "Bước 3: Thủ thư kiểm tra tình trạng tài liệu (độ hao hại, nguyên vẹn) và tất toán phiếu mượn.",
        "Bước 4: Nếu có phát sinh phí trễ hạn (2.000 VNĐ/ngày), sinh viên nộp trực tiếp tại quầy hoặc nộp trực tuyến qua mục 'Tiền phạt' (/fines).",
        "QUY TẮC BẮT BUỘC KHI TRẢ SÁCH TẠI THƯ VIỆN UTH:",
        "- KHÔNG THỂ NHỜ BẠN BÈ TRẢ HỘ: Quy chế Thư viện UTH bắt buộc sinh viên phải trực tiếp đến quầy vì thủ thư cần quét mã thẻ sinh viên/bạn đọc chính chủ và đối soát tài liệu.",
        "- KHÔNG CÓ TỦ TRẢ SÁCH TỰ ĐỘNG: Toàn bộ quy trình hoàn trả tài liệu phải được thủ thư trực tiếp kiểm tra và quét mã tại Quầy lưu thông.",
    ],
    "renew": [
        "Đăng nhập cổng Thư viện UTH, vào mục 'Sách của tôi' (/loans).",
        "Tại cuốn sách còn hạn mượn, bấm nút 'Gia hạn +7d'. Sách sẽ được cộng thêm 7 ngày vào hạn trả.",
        "Mỗi cuốn sách chỉ được gia hạn trực tuyến 1 LẦN DUY NHẤT (+7 ngày).",
        "Lưu ý: Sách đã quá hạn hoặc sách đang có người khác đặt trước trong hàng chờ sẽ không thể gia hạn online.",
        "Nếu bạn đọc đang về quê hoặc đi công tác: Cần dùng điện thoại truy cập mục /loans để gia hạn trước ngày hết hạn nhằm tránh bị phạt phí quá hạn (2.000 VNĐ/cuốn/ngày).",
    ],
    "reserve": [
        "Mục quản lý: 'Đặt trước & Chờ nhận sách' (/reservations).",
        "Quy trình 2 giai đoạn: Khi bạn đọc đặt trước, sách ở trạng thái 'Đang chờ vận chuyển' (thủ thư chuẩn bị sách). Khi thủ thư mang sách ra quầy và xác nhận trên hệ thống, sách chuyển sang 'Đã sẵn sàng' (giữ trong 3 ngày làm việc để bạn đọc đến nhận).",
        "Hủy đặt trước miễn phí (0 vi phạm no-show): Hủy trong vòng 1 tiếng (60 phút) kể từ khi đặt HOẶC hủy khi sách chưa đem ra quầy ('Đang chờ vận chuyển') HOẶC hủy khi ở hàng chờ (Pending). Sách sẽ tự động chuyển cho bạn đọc tiếp theo trong hàng đợi hoặc hoàn trả về kho khả dụng.",
        "Hủy bị tính vi phạm No-show (1 lần): Hủy khi sách ĐÃ ở quầy ('Đã sẵn sàng') VÀ đã quá 1 tiếng kể từ lúc đặt trước, HOẶC để quá hạn 3 ngày không đến nhận sách. Tích lũy đủ 3 lần vi phạm No-show trong 90 ngày sẽ bị tạm khóa quyền mượn sách 30 ngày.",
    ],
}

# ─── 4. DANH MỤC 8 CHUYÊN NGÀNH VÀ ĐỊNH HƯỚNG TÀI LIỆU KHO UTH ──────────────────
ACADEMIC_FACULTIES_DATA = {
    "it": {
        "name": "Công nghệ thông tin",
        "faculty": "Viện Công nghệ Thông tin",
        "keywords": [
            "it", "cntt", "công nghệ thông tin", "khoa học máy tính", "kỹ thuật phần mềm",
            "hệ thống thông tin", "an toàn thông tin", "an ninh mạng", "lập trình", "phần mềm",
            "web", "react", "django", "python", "java", "c++", "c#", "database", "sql",
            "mạng máy tính", "deep learning", "machine learning", "ai", "trí tuệ nhân tạo", "git"
        ],
        "core_subjects": "Cấu trúc dữ liệu & Giải thuật, Lập trình Web/Hệ thống, Cơ sở dữ liệu, Mạng máy tính, Trí tuệ nhân tạo (AI), Kỹ nghệ phần mềm.",
    },
    "logistics": {
        "name": "Logistics & Chuỗi cung ứng",
        "faculty": "Viện Hàng hải & Logistics",
        "keywords": [
            "logistics", "logistic", "logicstic", "chuỗi cung ứng", "supply chain", "kho bãi",
            "kho hàng", "kho vận", "hậu cần", "vận tải đa phương thức", "last-mile", "giao hàng",
            "giao nhận", "xuất nhập khẩu", "xnk", "hải quan", "incoterms", "cảng biển", "chuỗi lạnh"
        ],
        "core_subjects": "Quản trị chuỗi cung ứng, Quản trị kho bãi & vận chuyển, Khai thác cảng container, Nghiệp vụ ngoại thương & Incoterms, Logistics chuỗi lạnh.",
    },
    "transport": {
        "name": "Kỹ thuật Giao thông vận tải",
        "faculty": "Khoa Công trình Giao thông / Khoa Vận tải",
        "keywords": [
            "giao thông", "gtvt", "cầu đường", "đường bộ", "đường sắt", "đường cao tốc",
            "hàng không", "sân bay", "xe buýt", "its", "giao thông thông minh", "đường thủy",
            "hàng hải", "tàu thủy", "hoa tiêu", "vận tải"
        ],
        "core_subjects": "Thiết kế hình học đường ô tô & nút giao, Kỹ thuật đường cao tốc, Quy hoạch mạng lưới giao thông, Giao thông thông minh ITS, Khai thác vận tải.",
    },
    "economics": {
        "name": "Kinh tế & Quản trị kinh doanh",
        "faculty": "Khoa Kinh tế Vận tải",
        "keywords": [
            "kinh tế", "quản trị", "kinh doanh", "marketing", "thương mại", "ngoại thương",
            "tài chính", "kế toán", "doanh nghiệp", "qtkd", "hợp đồng ppp", "quản trị dự án"
        ],
        "core_subjects": "Quản trị dự án đầu tư giao thông (PMBOK), Đàm phán thương mại quốc tế, Hợp đồng PPP, Quản trị rủi ro & tài chính doanh nghiệp.",
    },
    "construction": {
        "name": "Kỹ thuật Xây dựng công trình",
        "faculty": "Khoa Xây dựng",
        "keywords": [
            "xây dựng", "xddd", "kết cấu", "bê tông", "địa kỹ thuật", "sức bền",
            "nền móng", "công trình", "bim", "vật liệu xây dựng", "công trình ngầm"
        ],
        "core_subjects": "Cơ học đất & Nền móng công trình, Địa kỹ thuật & xử lý nền đất yếu, Mô hình thông tin công trình (BIM), Sức bền vật liệu & Kết cấu bê tông cốt thép.",
    },
    "mechanical": {
        "name": "Kỹ thuật Cơ khí & Động lực",
        "faculty": "Khoa Cơ khí",
        "keywords": [
            "cơ khí", "động cơ", "động lực", "ô tô", "oto", "chế tạo máy", "cnc",
            "thủy lực", "khí nén", "cơ điện tử", "chẩn đoán ô tô"
        ],
        "core_subjects": "Nguyên lý máy & Chi tiết máy, Động cơ đốt trong & Khung gầm ô tô, Hệ thống điều khiển điện tử ô tô hiện đại, Gia công CNC & Thủy khí.",
    },
    "electrical": {
        "name": "Kỹ thuật Điện - Điện tử",
        "faculty": "Khoa Điện - Điện tử Viễn thông",
        "keywords": [
            "điện", "điện tử", "cảm biến", "sensor", "iot", "biến tần", "tự động hóa",
            "vi điều khiển", "viễn thông", "điện công nghiệp", "plc"
        ],
        "core_subjects": "Mạch điện & Điện tử công suất, Kỹ thuật vi điều khiển & Hệ thống nhúng, Hệ thống điều khiển tự động hóa PLC/Biến tần, Internet vạn vật (IoT).",
    },
    "languages": {
        "name": "Ngoại ngữ & Kỹ năng mềm",
        "faculty": "Khoa Ngoại ngữ / Bộ môn Kỹ năng",
        "keywords": [
            "ngoại ngữ", "tiếng anh", "toeic", "ielts", "kỹ năng", "kỹ năng mềm",
            "thuyết trình", "đàm phán", "làm việc nhóm", "viết báo cáo"
        ],
        "core_subjects": "Tiếng Anh chuyên ngành Kỹ thuật - Giao thông - Logistics, Luyện thi TOEIC/IELTS, Kỹ năng thuyết trình & Đàm phán thuyết phục, Viết báo cáo kỹ thuật.",
    },
}

from .books import get_catalog_overview_summary

# ─── 5. QUY TẮC NHẬN DIỆN VÀ PHẢN HỒI THÔNG MINH ──────────────────────────────
def build_uth_knowledge_prompt() -> str:
    """Tạo chuỗi dữ liệu tri thức đầy đủ để nạp trực tiếp vào prompt của Gemini."""
    campuses_text = ""
    for k, v in UTH_CAMPUSES_DATA.items():
        campuses_text += f"   - {v['name']}:\n"
        campuses_text += f"     + Địa chỉ: {v['address']}\n"
        campuses_text += f"     + Không gian: {v['library_space']}\n"
        campuses_text += f"     + Giờ mở cửa: {v['opening_hours']['weekday']}; {v['opening_hours'].get('saturday', '')}\n"

    faculties_text = ""
    for k, v in ACADEMIC_FACULTIES_DATA.items():
        faculties_text += f"   - Ngành {v['name']} ({v['faculty']}): Môn học cốt lõi gồm {v['core_subjects']}\n"

    catalog_overview = get_catalog_overview_summary()

    return f"""
[DỮ LIỆU CHUẨN XÁC VỀ HỆ THỐNG THƯ VIỆN ĐẠI HỌC GIAO THÔNG VẬN TẢI TP.HCM (UTH)]:
1. Hệ thống 3 cơ sở và giờ mở cửa:
{campuses_text}
   - Toàn hệ thống thư viện nghỉ vào Chủ Nhật và các ngày nghỉ Lễ/Tết theo quy định nhà nước.

2. Quy định lưu thông:
   - Sinh viên: {CIRCULATION_POLICIES_DATA['student']['policy_note']}
   - Giảng viên: {CIRCULATION_POLICIES_DATA['lecturer']['policy_note']}
   - Chi phí làm thẻ và mượn sách: {CIRCULATION_POLICIES_DATA['fee_and_card_rule']}
   - Phí phạt quá hạn: {CIRCULATION_POLICIES_DATA['fine_rule']}
   - Đặt trước tài liệu: {CIRCULATION_POLICIES_DATA['reservation_rule']}

3. Quy định bồi thường hư hại, mất sách và chế tài tài khoản:
   - Hỏng nhẹ (gấp nếp, viết bẩn nhẹ dưới 5 trang): Bồi thường 20% giá bìa sách.
   - Hỏng vừa (rách bìa, bong gáy, mất dưới 10% số trang): Bồi thường 50% giá bìa sách.
   - Hỏng nặng hoặc Làm mất sách: Bồi thường 100% giá bìa sách + 20.000 VNĐ phí xử lý kỹ thuật/nghiệp vụ.
   - Tiền phạt trễ hạn (nếu có): 2.000 VNĐ / cuốn / ngày trễ hạn.
   - Công thức tính bồi thường khi mất sách: Tổng = Giá bìa sách + 20.000đ phí xử lý + (Số ngày trễ x 2.000đ).
   - Quy chế khóa và mở thẻ:
     + Tài khoản có sách quá hạn chưa trả hoặc nợ phạt/bồi thường sẽ bị tạm khóa mượn sách mới (thanh toán online tại /fines hoặc tại quầy là mở khóa tức thì).
     + Tài khoản đạt 3 lần no-show (quá hạn nhận sách 3 ngày hoặc hủy sách khi đã ở quầy quá 1 tiếng đủ 3 lần trong 90 ngày) sẽ bị khóa quyền mượn 30 ngày (lý do: Khóa do 3 lần không đến nhận sách đúng hẹn).

4. Quy trình lưu thông:
   - Mượn sách: Tìm mã kệ trên cổng (/search) -> Đến kho lấy sách -> Quét mã thẻ sinh viên và mã sách tại Quầy lưu thông.
   - Trả sách: Sinh viên PHẢI TRỰC TIẾP mang sách cùng Thẻ sinh viên đến Quầy lưu thông. Thủ thư sẽ quét mã thẻ của chính sinh viên và mã vạch Code128 trên sách để ghi nhận trả sách. TUYỆT ĐỐI KHÔNG ĐƯỢC NHỜ BẠN BÈ TRẢ HỘ (vì bắt buộc phải quét mã thẻ của sinh viên chính chủ tại quầy) và Thư viện UTH KHÔNG DÙNG tủ trả sách tự động.
   - Gia hạn: Bạn đọc vào 'Sách của tôi' (/loans) bấm 'Gia hạn +7d' (mỗi cuốn chỉ gia hạn trực tuyến 1 lần duy nhất +7 ngày; sách quá hạn hoặc có người đặt trước trong hàng chờ thì không gia hạn được).
   - Đặt trước / Chờ nhận sách: Quản lý tại 'Đặt trước & Chờ nhận sách' (/reservations). Khi đặt trước, sách ở trạng thái 'Đang chờ vận chuyển' (thủ thư chuẩn bị sách). Khi thủ thư mang sách ra quầy và xác nhận trên hệ thống, sách chuyển sang 'Đã sẵn sàng' (giữ trong 3 ngày làm việc). Hủy miễn phí (0 vi phạm) nếu hủy trong vòng 1 tiếng, hoặc khi sách chưa ra quầy, hoặc khi ở hàng chờ. Chỉ tính vi phạm nếu hủy khi sách đã ở quầy quá 1 tiếng hoặc để quá hạn 3 ngày không đến nhận (đạt 3 lần trong 90 ngày bị khóa thẻ 30 ngày).

5. Cơ cấu đào tạo và chuyên ngành tại UTH:
{faculties_text}

6. Danh mục thực tế các chuyên ngành và tài liệu hiện có trong kho UTH:
{catalog_overview}
"""
