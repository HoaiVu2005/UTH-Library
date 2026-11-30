import re
from django.db.models import Count, Q

from apps.catalog.models import Book
from apps.core.enums import CopyStatus
from .routing import is_book_query_intent


def _match_keyword(kw: str, text: str) -> bool:
    """Khớp từ khóa thông minh, hỗ trợ ranh giới từ cho các từ viết tắt ngắn (IT, AI, CNTT, MIS...)."""
    if len(kw) <= 4:
        pattern = r'(?<![a-zA-Z0-9_À-ỹ])' + re.escape(kw) + r'(?![a-zA-Z0-9_À-ỹ])'
        return bool(re.search(pattern, text, re.IGNORECASE))
    return kw.lower() in text.lower()


CATEGORY_MAPPING = {
    # 1. Logistics & Chuỗi cung ứng (LOG / GTVT)
    "logistics": "Logistics & Chuỗi cung ứng",
    "logistic": "Logistics & Chuỗi cung ứng",
    "logictic": "Logistics & Chuỗi cung ứng",
    "logictics": "Logistics & Chuỗi cung ứng",
    "logicstic": "Logistics & Chuỗi cung ứng",
    "logicstics": "Logistics & Chuỗi cung ứng",
    "chuỗi cung ứng": "Logistics & Chuỗi cung ứng",
    "supply chain": "Logistics & Chuỗi cung ứng",
    "kho bãi": "Logistics & Chuỗi cung ứng",
    "kho hàng": "Logistics & Chuỗi cung ứng",
    "kho vận": "Logistics & Chuỗi cung ứng",
    "hậu cần": "Logistics & Chuỗi cung ứng",
    "vận tải đa phương thức": "Logistics & Chuỗi cung ứng",
    "last-mile": "Logistics & Chuỗi cung ứng",
    "giao hàng": "Logistics & Chuỗi cung ứng",
    "giao nhận": "Logistics & Chuỗi cung ứng",
    "xuất nhập khẩu": "Logistics & Chuỗi cung ứng",
    "xnk": "Logistics & Chuỗi cung ứng",
    "hải quan": "Logistics & Chuỗi cung ứng",
    "incoterms": "Logistics & Chuỗi cung ứng",
    "chuỗi lạnh": "Logistics & Chuỗi cung ứng",
    "cold chain": "Logistics & Chuỗi cung ứng",
    "mua hàng": "Logistics & Chuỗi cung ứng",
    "procurement": "Logistics & Chuỗi cung ứng",
    "freight": "Logistics & Chuỗi cung ứng",
    "forwarding": "Logistics & Chuỗi cung ứng",

    # 2. Công nghệ thông tin & Hệ thống thông tin (CNTT)
    "mis": "Công nghệ thông tin",
    "hệ thống thông tin quản lý": "Công nghệ thông tin",
    "hệ thống thông tin": "Công nghệ thông tin",
    "httt": "Công nghệ thông tin",
    "công nghệ thông tin": "Công nghệ thông tin",
    "cntt": "Công nghệ thông tin",
    "it": "Công nghệ thông tin",
    "tin học": "Công nghệ thông tin",
    "khoa học máy tính": "Công nghệ thông tin",
    "khmt": "Công nghệ thông tin",
    "kỹ thuật phần mềm": "Công nghệ thông tin",
    "ktpm": "Công nghệ thông tin",
    "khoa học dữ liệu": "Công nghệ thông tin",
    "data science": "Công nghệ thông tin",
    "an toàn thông tin": "Công nghệ thông tin",
    "attt": "Công nghệ thông tin",
    "an ninh mạng": "Công nghệ thông tin",
    "cyber security": "Công nghệ thông tin",
    "hacker": "Công nghệ thông tin",
    "lập trình": "Công nghệ thông tin",
    "phần mềm": "Công nghệ thông tin",
    "code": "Công nghệ thông tin",
    "coding": "Công nghệ thông tin",
    "developer": "Công nghệ thông tin",
    "mạng máy tính": "Công nghệ thông tin",
    "dữ liệu": "Công nghệ thông tin",
    "data": "Công nghệ thông tin",
    "thuật toán": "Công nghệ thông tin",
    "cấu trúc dữ liệu": "Công nghệ thông tin",
    "cơ sở dữ liệu": "Công nghệ thông tin",
    "database": "Công nghệ thông tin",
    "sql": "Công nghệ thông tin",
    "deep learning": "Công nghệ thông tin",
    "machine learning": "Công nghệ thông tin",
    "học máy": "Công nghệ thông tin",
    "trí tuệ nhân tạo": "Công nghệ thông tin",
    "ai": "Công nghệ thông tin",
    "web": "Công nghệ thông tin",
    "frontend": "Công nghệ thông tin",
    "backend": "Công nghệ thông tin",
    "fullstack": "Công nghệ thông tin",
    "react": "Công nghệ thông tin",
    "django": "Công nghệ thông tin",
    "python": "Công nghệ thông tin",
    "java": "Công nghệ thông tin",
    "c++": "Công nghệ thông tin",
    "c/c++": "Công nghệ thông tin",
    "c#": "Công nghệ thông tin",
    "git": "Công nghệ thông tin",
    "github": "Công nghệ thông tin",
    "githup": "Công nghệ thông tin",

    # 3. Kỹ thuật Giao thông vận tải & Cầu đường (CTGT / KTVT)
    "giao thông": "Kỹ thuật Giao thông vận tải",
    "gtvt": "Kỹ thuật Giao thông vận tải",
    "cầu đường": "Kỹ thuật Giao thông vận tải",
    "đường bộ": "Kỹ thuật Giao thông vận tải",
    "đường sắt": "Kỹ thuật Giao thông vận tải",
    "metro": "Kỹ thuật Giao thông vận tải",
    "đường cao tốc": "Kỹ thuật Giao thông vận tải",
    "hàng không": "Kỹ thuật Giao thông vận tải",
    "sân bay": "Kỹ thuật Giao thông vận tải",
    "xe buýt": "Kỹ thuật Giao thông vận tải",
    "its": "Kỹ thuật Giao thông vận tải",
    "giao thông thông minh": "Kỹ thuật Giao thông vận tải",
    "đường thủy": "Kỹ thuật Giao thông vận tải",
    "vận tải": "Kỹ thuật Giao thông vận tải",
    "quy hoạch giao thông": "Kỹ thuật Giao thông vận tải",
    "nút giao": "Kỹ thuật Giao thông vận tải",

    # 4. Hàng hải & Cảng biển (HH)
    "hàng hải": "Khoa Hàng hải",
    "cảng biển": "Khoa Hàng hải",
    "cảng": "Khoa Hàng hải",
    "quản lý cảng": "Khoa Hàng hải",
    "khai thác cảng": "Khoa Hàng hải",
    "bến cảng": "Khoa Hàng hải",
    "tàu thủy": "Khoa Hàng hải",
    "hoa tiêu": "Khoa Hàng hải",
    "vận tải biển": "Khoa Hàng hải",

    # 5. Kinh tế & Quản trị kinh doanh (KT)
    "kinh tế": "Kinh tế & Quản trị kinh doanh",
    "quản trị": "Kinh tế & Quản trị kinh doanh",
    "kinh doanh": "Kinh tế & Quản trị kinh doanh",
    "marketing": "Kinh tế & Quản trị kinh doanh",
    "thương mại": "Kinh tế & Quản trị kinh doanh",
    "ngoại thương": "Kinh tế & Quản trị kinh doanh",
    "nhân lực": "Kinh tế & Quản trị kinh doanh",
    "tài chính": "Kinh tế & Quản trị kinh doanh",
    "kế toán": "Kinh tế & Quản trị kinh doanh",
    "doanh nghiệp": "Kinh tế & Quản trị kinh doanh",
    "qtkd": "Kinh tế & Quản trị kinh doanh",
    "kinh tế số": "Kinh tế & Quản trị kinh doanh",
    "thương mại điện tử": "Kinh tế & Quản trị kinh doanh",
    "quản trị dự án": "Kinh tế & Quản trị kinh doanh",
    "hợp đồng ppp": "Kinh tế & Quản trị kinh doanh",

    # 6. Kỹ thuật Xây dựng công trình (XD / CTGT)
    "xây dựng": "Kỹ thuật Xây dựng công trình",
    "xddd": "Kỹ thuật Xây dựng công trình",
    "kết cấu": "Kỹ thuật Xây dựng công trình",
    "bê tông": "Kỹ thuật Xây dựng công trình",
    "địa kỹ thuật": "Kỹ thuật Xây dựng công trình",
    "sức bền": "Kỹ thuật Xây dựng công trình",
    "nền móng": "Kỹ thuật Xây dựng công trình",
    "công trình": "Kỹ thuật Xây dựng công trình",
    "bim": "Kỹ thuật Xây dựng công trình",
    "tường cừ": "Kỹ thuật Xây dựng công trình",
    "cọc": "Kỹ thuật Xây dựng công trình",

    # 7. Kỹ thuật Cơ khí & Động lực (CK)
    "cơ khí": "Kỹ thuật Cơ khí & Động lực",
    "động cơ": "Kỹ thuật Cơ khí & Động lực",
    "động lực": "Kỹ thuật Cơ khí & Động lực",
    "ô tô": "Kỹ thuật Cơ khí & Động lực",
    "oto": "Kỹ thuật Cơ khí & Động lực",
    "chế tạo máy": "Kỹ thuật Cơ khí & Động lực",
    "cnc": "Kỹ thuật Cơ khí & Động lực",
    "thủy lực": "Kỹ thuật Cơ khí & Động lực",
    "khí nén": "Kỹ thuật Cơ khí & Động lực",
    "cơ điện tử": "Kỹ thuật Cơ khí & Động lực",

    # 8. Kỹ thuật Điện - Điện tử (DIEN / DTT)
    "điện": "Kỹ thuật Điện - Điện tử",
    "điện tử": "Kỹ thuật Điện - Điện tử",
    "cảm biến": "Kỹ thuật Điện - Điện tử",
    "sensor": "Kỹ thuật Điện - Điện tử",
    "iot": "Kỹ thuật Điện - Điện tử",
    "biến tần": "Kỹ thuật Điện - Điện tử",
    "tự động hóa": "Kỹ thuật Điện - Điện tử",
    "vi điều khiển": "Kỹ thuật Điện - Điện tử",
    "viễn thông": "Kỹ thuật Điện - Điện tử",
    "plc": "Kỹ thuật Điện - Điện tử",

    # 9. Ngoại ngữ & Kỹ năng mềm (NN / KCB)
    "ngoại ngữ": "Ngoại ngữ & Kỹ năng mềm",
    "tiếng anh": "Ngoại ngữ & Kỹ năng mềm",
    "toeic": "Ngoại ngữ & Kỹ năng mềm",
    "ielts": "Ngoại ngữ & Kỹ năng mềm",
    "kỹ năng": "Ngoại ngữ & Kỹ năng mềm",
    "kỹ năng mềm": "Ngoại ngữ & Kỹ năng mềm",
    "thuyết trình": "Ngoại ngữ & Kỹ năng mềm",
    "đàm phán": "Ngoại ngữ & Kỹ năng mềm",
    "làm việc nhóm": "Ngoại ngữ & Kỹ năng mềm",
    "viết báo cáo": "Ngoại ngữ & Kỹ năng mềm",
}


def get_dynamic_category_map():
    """Tự động đồng bộ các chuyên ngành trong cơ sở dữ liệu Category của UTH."""
    mapping = dict(CATEGORY_MAPPING)
    try:
        from apps.catalog.models import Category
        for cat in Category.objects.all():
            mapping[cat.name.lower()] = cat.name
            mapping[cat.code.lower()] = cat.name
    except Exception:
        pass
    return mapping


def get_catalog_overview_summary() -> str:
    """
    Tạo bản tóm tắt danh mục kho sách thực tế đang có trong Thư viện UTH
    để nạp vào Grounding Prompt của AI. Giúp AI nắm toàn cảnh kho sách UTH,
    biết chính xác ngành nào có sách gì và không bao giờ bịa đặt.
    """
    try:
        from apps.catalog.models import Category
        lines = []
        for cat in Category.objects.prefetch_related('books').all():
            top_books = list(cat.books.filter(deleted_at__isnull=True).values_list('title', flat=True)[:3])
            if top_books:
                books_str = ', '.join(f'"{t}"' for t in top_books)
                lines.append(f"- Chuyên ngành {cat.name} (Mã: {cat.code}): Có sẵn các đầu sách như {books_str}.")
        return "\n".join(lines) if lines else "- Hệ thống Thư viện UTH đang quản lý tài liệu các ngành CNTT, Logistics, GTVT, Hàng hải, Xây dựng, Cơ khí, Điện tử và Kinh tế."
    except Exception:
        return "- Hệ thống Thư viện UTH đang quản lý tài liệu các ngành CNTT, Logistics, GTVT, Hàng hải, Xây dựng, Cơ khí, Điện tử và Kinh tế."


def query_relevant_books(query_text: str, patron_dept: str = None, limit: int = 4, history: list = None):
    """
    Truy vấn sách phù hợp nhất từ kho Thư viện UTH theo chuyên ngành và từ khóa chi tiết.
    Hỗ trợ câu hỏi ghép (vừa hỏi hạn mượn vừa tìm sách), lọc kết hợp Chuyên ngành + Chủ đề hẹp.
    Tự động gắn vị trí kệ sách thực tế phục vụ tính năng chỉ dẫn của AI.
    """
    if not is_book_query_intent(query_text, history=history):
        return []

    q_lower = query_text.lower().strip()
    non_book_indicators = [
        "chưa trả", "bao nhiêu sách", "quá hạn", "tiền phạt",
        "cơ sở", "ở đâu", "tầng mấy", "giờ mở", "giờ làm", "mở cửa",
        "địa chỉ", "liên hệ", "quy định", "quy chế", "chính sách", "gia hạn",
        "sách của tôi", "tôi đang mượn", "tôi mượn", "hạn trả"
    ]

    is_pure_non_book = any(k in q_lower for k in non_book_indicators)
    category_map = get_dynamic_category_map()

    if is_pure_non_book:
        has_explicit_search = any(k in q_lower for k in [
            "tìm sách", "tra cứu sách", "đề xuất sách", "gợi ý sách", "tìm giáo trình", "tìm tài liệu",
            "sách về", "giáo trình về", "tài liệu về", "có sách gì", "có tài liệu gì", "có giáo trình gì",
            "muốn tìm", "cần tìm", "muốn mượn", "cần mượn", "sách hay", "giới thiệu sách", "sách gì",
            "sách nào", "cuốn nào"
        ])
        has_category_kw = any(_match_keyword(kw, q_lower) for kw in category_map.keys())
        if not (has_explicit_search or has_category_kw):
            return []

    # 1. Tìm chuyên ngành khớp trực tiếp từ câu hỏi hiện tại (ƯU TIÊN TUYỆT ĐỐI)
    matched_cat = None
    for kw, cat_name in category_map.items():
        if _match_keyword(kw, q_lower):
            matched_cat = cat_name
            break

    # 2. Nếu câu hỏi hiện tại là câu nối tiếp ngắn (vd: "logistic cơ mà", "sách", "cho tôi xin sách", "đề xuất thêm"),
    # tìm chuyên ngành từ các lượt hỏi gần nhất trong lịch sử hội thoại
    if not matched_cat and history:
        for h in reversed(history[-4:]):
            sender = h.get('sender') or h.get('role')
            if sender == 'user':
                prev_text = (h.get('text') or h.get('content') or '').lower()
                for kw, cat_name in category_map.items():
                    if _match_keyword(kw, prev_text):
                        matched_cat = cat_name
                        break
                if matched_cat:
                    break

    # 3. Nếu cả câu hỏi và lịch sử đều không nhắc chuyên ngành cụ thể,
    # tham chiếu chuyên ngành thực tế của tài khoản bạn đọc
    if not matched_cat and patron_dept:
        dept_lower = patron_dept.lower()
        for kw, cat_name in category_map.items():
            if _match_keyword(kw, dept_lower):
                matched_cat = cat_name
                break

    try:
        qs = Book.objects.filter(deleted_at__isnull=True)

        # Trích xuất từ khóa tìm kiếm hẹp (loại bỏ từ nối, từ xưng hô, stopwords)
        words = [w.strip() for w in q_lower.split() if len(w.strip()) > 1]
        stop_words = {
            "tìm", "cho", "mình", "tôi", "em", "bạn", "với", "cuốn", "những", "sách", "tài", "liệu", "về", "các", "có",
            "đặt", "trước", "giữ", "chỗ", "mượn", "giúp", "muốn", "cần", "xin", "hỏi", "đề", "xuất",
            "gợi", "ý", "giới", "thiệu", "đọc", "nào", "hay", "tốt", "nhất", "chuẩn", "của", "và",
            "là", "sinh", "viên", "giảng", "năm", "kỳ", "học", "thư", "viện", "khi", "hạn", "trả", "hết", "nợ", "phạt",
            "ngành", "chuyên", "liên", "quan", "được", "không", "ko", "một", "vài", "đâu", "ở", "trong", "này",
            "thế", "nào", "gì", "nhé", "nha", "ạ", "ơi"
        }
        search_words = [w for w in words if w not in stop_words]

        # Nếu câu hỏi ngắn nối tiếp (vd: "trong thư viện này có ko", "sách nào đâu"), lấy từ khóa từ lịch sử câu hỏi trước
        if not search_words and history:
            for h in reversed(history[-4:]):
                sender = h.get('sender') or h.get('role')
                if sender == 'user':
                    prev_text = (h.get('text') or h.get('content') or '').lower()
                    prev_words = [w.strip() for w in prev_text.split() if len(w.strip()) > 1]
                    prev_search = [w for w in prev_words if w not in stop_words]
                    if prev_search:
                        search_words = prev_search
                        break

        q_specific = Q()
        for w in search_words:
            q_specific |= (
                Q(title__icontains=w) |
                Q(keywords__icontains=w) |
                Q(description__icontains=w) |
                Q(authors__name__icontains=w)
            )

        if matched_cat:
            qs_cat = qs.filter(Q(category__name__icontains=matched_cat) | Q(category__code__iexact=matched_cat))
            # Ưu tiên 1: Thuộc đúng chuyên ngành VÀ khớp từ khóa con (vd: sách Python thuộc CNTT)
            qs_cat_specific = qs_cat.filter(q_specific) if search_words else qs_cat.none()
            if qs_cat_specific.exists():
                qs = qs_cat_specific
            elif qs_cat.exists():
                # Ưu tiên 2: Nếu trong ngành không có từ khóa con đó, kiểm tra toàn kho có sách nào khớp đúng từ khóa con không
                qs_global_specific = qs.filter(q_specific) if search_words else qs.none()
                if qs_global_specific.exists():
                    qs = qs_global_specific
                else:
                    # Ưu tiên 3: Lấy các sách tiêu biểu của chuyên ngành
                    qs = qs_cat
            else:
                if search_words:
                    qs = qs.filter(q_specific)
        else:
            if search_words:
                qs = qs.filter(q_specific)

        books = qs.annotate(
            avail_cnt=Count('copies', filter=Q(copies__status=CopyStatus.AVAILABLE)),
            total_cnt=Count('copies')
        ).order_by('-avail_cnt', 'title').prefetch_related('authors', 'category', 'copies')[:limit]

        results = []
        for b in books:
            authors_str = ", ".join([a.name for a in b.authors.all()])
            avail_copy = b.copies.filter(status=CopyStatus.AVAILABLE).first()
            shelf = avail_copy.shelf_location if avail_copy else (b.copies.first().shelf_location if b.copies.exists() else "Kệ trung tâm")
            results.append({
                "id": b.id,
                "title": b.title,
                "authors": authors_str or "Nhiều tác giả",
                "category": b.category.name if b.category else "Tổng hợp",
                "available_copies": b.avail_cnt,
                "total_copies": b.total_cnt,
                "shelf_location": shelf,
                "cover_image": b.cover_image or "",
                "year": b.year or "",
                "price": getattr(b, 'price', 100000),
                "processing_fee": getattr(b, 'processing_fee', 20000),
                "description": (b.description[:150] + "...") if b.description and len(b.description) > 150 else (b.description or "")
            })
        return results
    except Exception as e:
        print(f"[DB Query Error]: {e}")
        return []
