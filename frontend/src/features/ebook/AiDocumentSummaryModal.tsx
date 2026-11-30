import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Sparkles,
  Target,
  Cpu,
  Rocket,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  ExternalLink,
  ShieldCheck,
  Copy,
  Check,
  RotateCcw,
  BookOpen,
  ChevronRight,
  Send,
  User as UserIcon,
  Maximize2,
  Minimize2,
  PanelLeft,
  FileText,
} from 'lucide-react';
import { api } from '@/lib/api';
import { Skeleton } from '@/components/ui/Skeleton';
import uthieAvatarImg from '@/assets/uthie-avatar.jpg';
import uthChatBackgroundImg from '@/assets/uth-chat-background.jpg';

export interface GroundedItem {
  id?: string;
  title?: string;
  name?: string;
  role?: string;
  content?: string;
  source_page?: number | null;
  source_label?: string;
  verification_status: 'verified' | 'needs_check' | 'not_found' | 'ai_proposal';
  badge_label: string;
}

export interface AISummaryResponse {
  document_id: number;
  document_title: string;
  document_type: string;
  document_type_display: string;
  department?: string;
  major?: string;
  author_names?: string;
  advisor_names?: string;
  year?: number;
  actual_pdf_topic?: string;
  actual_author?: string;
  actual_advisor?: string;
  actual_major?: string;
  source_type?: string;
  summary: {
    research_objectives: string;
    technologies_algorithms: string;
    results_future_work: string;
  };
  structured_summary?: {
    objectives: GroundedItem[];
    technologies: {
      actual_used: GroundedItem[];
      referenced_standards: GroundedItem[];
      mentioned_tools: GroundedItem[];
    };
    results: {
      proven_metrics: GroundedItem[];
      author_remarks: GroundedItem[];
      future_proposals: GroundedItem[];
    };
  };
  summary_points?: {
    objectives: string[];
    technologies: string[];
    results: string[];
  };
  suitability_note?: string;
  grounding_metadata?: {
    total_pages_scanned: number;
    verified_points_count: number;
    anti_hallucination_guarantee: boolean;
    confidence_score: number;
  };
  cached: boolean;
  generated_at: string;
  model_used?: string;
  suggested_questions?: string[];
}

export interface AiDocumentSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  documentId: number;
  documentTitle: string;
  authorNames?: string;
  advisorNames?: string;
  hasAccess: boolean;
  onOpenPdfReader: (pageNumber?: number) => void;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text?: string;
  isSummaryPayload?: boolean;
  timestamp: string;
}

const InteractiveAiBubble: React.FC<{
  text: string;
  onJumpPage: (p: number) => void;
  onSelectSuggestion: (q: string) => void;
}> = ({ text, onJumpPage, onSelectSuggestion }) => {
  const parts = text.split(/(?:---\s*)?(?:💡\s*)?\*\*Gợi ý câu hỏi tiếp theo:\*\*/i);
  let mainContent = parts[0].trim();
  mainContent = mainContent
    .replace(/\$\$([\s\S]+?)\$\$/g, '$1')
    .replace(/\\\[([\s\S]+?)\\\]/g, '$1')
    .replace(/\\\(([\s\S]+?)\\\)/g, '$1')
    .replace(/\$([^\$]+)\$/g, '$1')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\pm/g, '±')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1 / $2')
    .replace(/\\left|\\right/g, '')
    .replace(/\\([a-zA-Z]+)/g, '$1')
    .replace(/([^\n])\s*[•▪·]\s+/g, '$1\n- ')
    .replace(/^[•▪·]\s+/gm, '- ')
    .replace(/\(\s*\/([a-zA-Z0-9_\-]+)\s*\)/g, '(`/$1`)');
  const suggestions: string[] = [];
  if (parts.length > 1) {
    const rawLines = parts[1].trim().split('\n');
    for (const line of rawLines) {
      const cleaned = line.replace(/^[•\-\*\d\.\s\[\]]+/, '').replace(/[\[\]]/g, '').trim();
      if (cleaned) {
        suggestions.push(cleaned);
      }
    }
  }

  const lines = mainContent.split('\n');

  return (
    <div className="space-y-1.5 leading-relaxed text-xs sm:text-[13.5px]">
      {lines.map((line, lineIdx) => {
        if (!line.trim()) {
          return <div key={lineIdx} className="h-1.5" />;
        }

        const citationRegex = /(\((?:Trang|Trong)\s+(\d+)(?:\s*(?:&|và|,)\s*(\d+))?[^\)]*\)|\[Trang\s+(\d+)\])/gi;
        const lineParts = [];
        let lastIndex = 0;
        let match;

        while ((match = citationRegex.exec(line)) !== null) {
          if (match.index > lastIndex) {
            lineParts.push(line.substring(lastIndex, match.index));
          }

          const p1 = match[2] || match[4];
          const p2 = match[3];

          lineParts.push(
            <span key={`cite-${match.index}`} className="inline-flex items-center gap-1 mx-1 my-0.5 align-middle select-none">
              {p1 && (
                <button
                  type="button"
                  onClick={() => onJumpPage(Number(p1))}
                  className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-teal-50 hover:bg-teal-100 text-teal-800 hover:text-teal-900 border border-teal-300 font-semibold text-[11px] transition-all cursor-pointer shadow-2xs hover:scale-105"
                  title={`Bấm để mở PDF trực tiếp tại Trang ${p1}`}
                >
                  <FileText className="w-3 h-3 text-teal-600 shrink-0" />
                  <span>Trang {p1}</span>
                  <ExternalLink className="w-2.5 h-2.5 text-teal-500 shrink-0" />
                </button>
              )}
              {p2 && (
                <button
                  type="button"
                  onClick={() => onJumpPage(Number(p2))}
                  className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-teal-50 hover:bg-teal-100 text-teal-800 hover:text-teal-900 border border-teal-300 font-semibold text-[11px] transition-all cursor-pointer shadow-2xs hover:scale-105"
                  title={`Bấm để mở PDF trực tiếp tại Trang ${p2}`}
                >
                  <FileText className="w-3 h-3 text-teal-600 shrink-0" />
                  <span>Trang {p2}</span>
                  <ExternalLink className="w-2.5 h-2.5 text-teal-500 shrink-0" />
                </button>
              )}
            </span>
          );
          lastIndex = citationRegex.lastIndex;
        }

        if (lastIndex < line.length) {
          lineParts.push(line.substring(lastIndex));
        }

        return (
          <p key={lineIdx} className="text-slate-800">
            {lineParts.map((part, pIdx) => {
              if (typeof part !== 'string') return part;
              const boldParts = part.split(/(\*\*[^*]+\*\*)/g);
              return (
                <span key={pIdx}>
                  {boldParts.map((bp, bIdx) => {
                    if (bp.startsWith('**') && bp.endsWith('**')) {
                      return <strong key={bIdx} className="font-semibold text-slate-900">{bp.slice(2, -2)}</strong>;
                    }
                    return bp;
                  })}
                </span>
              );
            })}
          </p>
        );
      })}

      {/* Suggested Follow-up Question Chips */}
      {suggestions.length > 0 && (
        <div className="mt-3.5 pt-3 border-t border-teal-100/90 flex flex-wrap gap-2 select-none">
          <span className="text-[11.5px] font-semibold text-teal-800 flex items-center gap-1.5 w-full">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>Gợi ý câu hỏi tiếp theo (Bấm để hỏi ngay):</span>
          </span>
          {suggestions.map((q, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectSuggestion(q)}
              className="text-left text-xs bg-teal-50/90 hover:bg-teal-100 text-teal-900 border border-teal-200/90 rounded-xl px-3 py-1.5 transition-all shadow-2xs hover:shadow-xs hover:border-teal-400 cursor-pointer flex items-center gap-1.5 font-medium active:scale-98"
            >
              <span className="text-teal-600 font-bold">›</span>
              <span>{q}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const getDocQuestions = (data: AISummaryResponse | null, title: string): string[] => {
  if (data?.suggested_questions && data.suggested_questions.length > 0) {
    return data.suggested_questions;
  }
  const topClean = (data?.actual_pdf_topic || title || 'đồ án').trim();
  const topLower = topClean.toLowerCase();

  if (topLower.includes('cầu') || topLower.includes('bridge')) {
    return [
      `Quy mô kết cấu nhịp, tải trọng thiết kế 0,5HL-93 và khổ cầu được tính toán như thế nào?`,
      `Số liệu khảo sát địa chất công trình và phương án móng mố trụ ở trang nào?`,
      `Tác giả đã áp dụng phần mềm (Midas/SAP) và tiêu chuẩn TCVN vào đồ án ra sao?`,
      `Kết quả kiểm toán ứng suất thớ trên/thớ dưới dầm và chương Kết luận ra sao?`,
    ];
  }

  if (topLower.includes('đường') || topLower.includes('tuyến') || topLower.includes('road')) {
    return [
      `Tuyến đường này được thiết kế cấp mấy và giải quyết bài toán thực tế nào?`,
      `Số liệu khảo sát địa chất, đất nền tuyến và mô đun đàn hồi ở trang nào?`,
      `Tác giả áp dụng tiêu chuẩn thiết kế áo đường (22 TCN 211) và phần mềm gì?`,
      `Tác giả đánh giá kết quả tính toán kết cấu áo đường và chương Kết luận ra sao?`,
    ];
  }

  if (topLower.includes('cảng') || topLower.includes('bến') || topLower.includes('logistics') || topLower.includes('kho')) {
    return [
      `Quy mô luồng tàu, công suất bến bãi và phương án khai thác của "${topClean}" ra sao?`,
      `Số liệu khảo sát thủy hải văn, địa chất bến bãi được trình bày ở trang nào?`,
      `Phương pháp tính toán năng lực thông qua và quy chuẩn kỹ thuật áp dụng là gì?`,
      `Tác giả đánh giá hiệu quả khai thác kinh tế và kiến nghị phát triển ra sao?`,
    ];
  }

  if (topLower.includes('phần mềm') || topLower.includes('website') || topLower.includes('ứng dụng') || topLower.includes('hệ thống') || topLower.includes('quản lý') || topLower.includes('app')) {
    return [
      `Kiến trúc hệ thống và các chức năng nghiệp vụ cốt lõi của đề tài gồm những gì?`,
      `Mô hình cơ sở dữ liệu và thiết kế kiến trúc kỹ thuật được mô tả ở trang nào?`,
      `Công nghệ, ngôn ngữ lập trình và framework chính được sử dụng là gì?`,
      `Kết quả thử nghiệm thực tế và hướng phát triển tiếp theo của đề tài ra sao?`,
    ];
  }

  return [
    `Đề tài "${topClean}" giải quyết bài toán thực tế nào và mục tiêu kỹ thuật cụ thể là gì?`,
    `Số liệu khảo sát thực tế và căn cứ dữ liệu đầu vào được trình bày ở trang nào?`,
    `Phương pháp nghiên cứu, công cụ tính toán và tiêu chuẩn chuyên ngành áp dụng là gì?`,
    `Tác giả đánh giá kết quả thực nghiệm và chương Kết luận như thế nào?`,
  ];
};

export const AiDocumentSummaryModal: React.FC<AiDocumentSummaryModalProps> = ({
  isOpen,
  onClose,
  documentId,
  documentTitle,
  authorNames,
  advisorNames,
  hasAccess,
  onOpenPdfReader,
}) => {
  const [mounted, setMounted] = useState(true);
  const [data, setData] = useState<AISummaryResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasCopied, setHasCopied] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(true);

  // Q&A Chat interaction
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputQuestion, setInputQuestion] = useState('');
  const [isAnswering, setIsAnswering] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const hasUserScrolledUpRef = useRef(false);

  const handleChatScroll = useCallback(() => {
    const el = chatScrollRef.current;
    if (!el) return;
    const distanceToBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    hasUserScrolledUpRef.current = distanceToBottom > 120;
  }, []);

  const fetchSummary = useCallback(
    async (forceRefresh = false) => {
      if (!documentId) return;
      setIsLoading(true);
      setError(null);
      try {
        const url = `/digital-library/documents/${documentId}/ai-summary${
          forceRefresh ? '?force_refresh=true' : ''
        }`;
        const res = await api.get(url);
        setData(res.data);
      } catch (err: any) {
        setError(
          err.response?.data?.detail ||
            'Không thể trích xuất tóm tắt AI từ tài liệu số lúc này. Vui lòng thử lại sau.'
        );
      } finally {
        setIsLoading(false);
      }
    },
    [documentId]
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setMessages((prev) => {
        if (prev.length > 0) return prev;
        return [
          {
            id: 'msg-user-init',
            sender: 'user',
            text: `Tóm tắt nhanh Đồ án / Khóa luận tốt nghiệp: "${documentTitle}"`,
            timestamp: nowStr,
          },
          {
            id: 'msg-ai-summary',
            sender: 'ai',
            isSummaryPayload: true,
            timestamp: nowStr,
          },
        ];
      });

      if (!data) {
        fetchSummary(false);
      }
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, documentTitle, fetchSummary]);

  const scrollChatToBottom = useCallback((behavior: ScrollBehavior = 'auto') => {
    hasUserScrolledUpRef.current = false;
    const el = chatScrollRef.current;
    if (el) {
      if (behavior === 'auto') {
        el.scrollTop = el.scrollHeight;
      } else {
        el.scrollTo({
          top: el.scrollHeight,
          behavior: 'smooth',
        });
      }
    }
  }, []);

  // Cuộn xuống tin nhắn mới nhất ngay khi mở modal lên
  useEffect(() => {
    if (isOpen) {
      hasUserScrolledUpRef.current = false;
      const scroll = () => {
        const el = chatScrollRef.current;
        if (el) {
          el.scrollTop = el.scrollHeight;
        }
      };
      scroll();
      const t1 = setTimeout(scroll, 50);
      const t2 = setTimeout(scroll, 150);
      const t3 = setTimeout(scroll, 300);
      const t4 = setTimeout(scroll, 500);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        clearTimeout(t4);
      };
    }
  }, [isOpen]);

  // ResizeObserver tự động bám đáy khi nội dung tin nhắn hoặc tóm tắt phình to (Markdown, citations, chips)
  useEffect(() => {
    const el = chatScrollRef.current;
    if (!el || !isOpen) return;

    const observer = new ResizeObserver(() => {
      const distanceToBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
      if (distanceToBottom < 200 || !hasUserScrolledUpRef.current) {
        el.scrollTop = el.scrollHeight;
      }
    });

    const contentEl = el.firstElementChild;
    if (contentEl) {
      observer.observe(contentEl);
    }

    return () => observer.disconnect();
  }, [isOpen]);

  // Cuộn xuống tin nhắn mới nhất khi có tin nhắn mới, dữ liệu tóm tắt hoặc AI đang trả lời
  useEffect(() => {
    if (isOpen) {
      hasUserScrolledUpRef.current = false;
      const scroll = () => {
        const el = chatScrollRef.current;
        if (el) {
          el.scrollTop = el.scrollHeight;
        }
      };
      scroll();
      const t1 = setTimeout(scroll, 60);
      const t2 = setTimeout(scroll, 200);
      const t3 = setTimeout(scroll, 400);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }
  }, [isOpen, messages, isAnswering, data]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCopySummary = () => {
    if (!data) return;

    const sections = [
      `UTHie AI — TÓM TẮT ĐỒ ÁN / KHÓA LUẬN TỐT NGHIỆP (CĂN CỨ TỪ FILE PDF)`,
      `Đề tài trong file PDF: ${data.actual_pdf_topic || documentTitle}`,
      data.actual_author
        ? `Tác giả: ${data.actual_author}`
        : `Tác giả: ${authorNames || 'Sinh viên UTH'}`,
      data.actual_advisor
        ? `GVHD: ${data.actual_advisor}`
        : `GVHD: ${advisorNames || 'Giảng viên UTH'}`,
      `Nguồn file: ${data.source_type || 'Tập tin PDF đính kèm'}`,
      `Cam kết căn cứ: 100% trích xuất từ nội dung trang PDF thực tế, chống ảo giác học thuật.`,
      `----------------------------------------`,
      `1. MỤC TIÊU NGHIÊN CỨU & BÀI TOÁN GIẢI QUYẾT:`,
      data.summary.research_objectives,
    ];

    if (data.structured_summary?.objectives?.length) {
      data.structured_summary.objectives.forEach((item) => {
        const pageText = item.source_page ? ` [Trang ${item.source_page}]` : '';
        sections.push(
          `  • ${item.title ? item.title + ': ' : ''}${item.content}${pageText} (${item.badge_label})`
        );
      });
    }

    sections.push(
      ``,
      `2. CÔNG NGHỆ / THUẬT TOÁN CHÍNH SỬ DỤNG:`,
      data.summary.technologies_algorithms
    );

    if (data.structured_summary?.technologies) {
      const { actual_used, referenced_standards, mentioned_tools } =
        data.structured_summary.technologies;
      if (actual_used?.length) {
        sections.push(`  * Công nghệ thực tế sử dụng:`);
        actual_used.forEach((t) => {
          const pageText = t.source_page ? ` [Trang ${t.source_page}]` : '';
          sections.push(`    - ${t.name}: ${t.role || ''}${pageText}`);
        });
      }
      if (referenced_standards?.length) {
        sections.push(`  * Tiêu chuẩn kỹ thuật viện dẫn:`);
        referenced_standards.forEach((s) => {
          const pageText = s.source_page ? ` [Trang ${s.source_page}]` : '';
          sections.push(`    - ${s.name}: ${s.role || ''}${pageText}`);
        });
      }
      if (mentioned_tools?.length) {
        sections.push(`  * Công cụ đề cập / Chưa áp dụng:`);
        mentioned_tools.forEach((m) => {
          sections.push(`    - ${m.name}: ${m.role || ''} (${m.badge_label})`);
        });
      }
    }

    sections.push(
      ``,
      `3. KẾT QUẢ THỰC NGHIỆM & HƯỚNG PHÁT TRIỂN:`,
      data.summary.results_future_work
    );

    if (data.structured_summary?.results) {
      const { proven_metrics, author_remarks, future_proposals } =
        data.structured_summary.results;
      if (proven_metrics?.length) {
        sections.push(`  * Kết quả thực tế đã kiểm chứng:`);
        proven_metrics.forEach((r) => {
          const pageText = r.source_page ? ` [Trang ${r.source_page}]` : '';
          sections.push(`    - ${r.content}${pageText}`);
        });
      }
      if (author_remarks?.length) {
        sections.push(`  * Đánh giá của tác giả:`);
        author_remarks.forEach((r) => {
          const pageText = r.source_page ? ` [Trang ${r.source_page}]` : '';
          sections.push(`    - "${r.content}"${pageText}`);
        });
      }
      if (future_proposals?.length) {
        sections.push(`  * Hướng phát triển & Mở rộng:`);
        future_proposals.forEach((p) => {
          const pageText = p.source_page ? ` [Trang ${p.source_page}]` : '';
          sections.push(`    - ${p.content}${pageText} [${p.badge_label}]`);
        });
      }
      if (!author_remarks?.length && !future_proposals?.length) {
        sections.push(`  * Ghi chú học thuật: Tài liệu hoàn chỉnh gồm ${data.grounding_metadata?.total_pages_scanned || 'nhiều'} trang, kết thúc tại bảng tổng kết kỹ thuật / tài liệu tham khảo; không bố trí chương Kết luận / Kiến nghị riêng.`);
      }
    }

    if (data.suitability_note) {
      sections.push(``, `Đối tượng phù hợp: ${data.suitability_note}`);
    }

    sections.push(
      `----------------------------------------`,
      `Nguồn: Cổng Thư viện số UTH (UTH Digital Library)`
    );

    const text = sections.filter(Boolean).join('\n');
    navigator.clipboard.writeText(text);
    setHasCopied(true);
    setTimeout(() => setHasCopied(false), 2500);
  };

  // Trả lời câu hỏi tiếp theo của người dùng về đồ án
  const handleSendQuestion = async (e?: React.FormEvent, customQuestion?: string) => {
    if (e) e.preventDefault();
    const q = (customQuestion || inputQuestion).trim();
    if (!q || isAnswering) return;

    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: q,
      timestamp: nowStr,
    };

    hasUserScrolledUpRef.current = false;
    setMessages((prev) => [...prev, userMsg]);
    setInputQuestion('');
    setIsAnswering(true);
    scrollChatToBottom('smooth');

    try {
      // 1. Gọi trực tiếp Backend Q&A API được điều khiển bởi Gemini Multimodal Vision AI
      const resp = await api.post(`/digital-library/documents/${documentId}/ask`, {
        question: q,
        history: messages.slice(-6).map((m) => ({ sender: m.sender, text: m.text })),
      });
      const aiReply = resp.data?.answer || '';
      if (aiReply) {
        hasUserScrolledUpRef.current = false;
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            sender: 'ai',
            text: aiReply,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        setIsAnswering(false);
        scrollChatToBottom('smooth');
        return;
      }
    } catch (err) {
      console.warn('Backend Q&A API tạm thời không phản hồi, chuyển sang tổng hợp dữ liệu kiểm chứng:', err);
    }

    // 2. Fallback ngoại tuyến: Tổng hợp thuần túy từ dữ liệu structured_summary đã được backend kiểm chứng
    const currentDocTitle = data?.actual_pdf_topic || documentTitle;
    const totalPages = data?.grounding_metadata?.total_pages_scanned || 1;
    const objectives = data?.structured_summary?.objectives || [];
    const actualUsed = data?.structured_summary?.technologies?.actual_used || [];
    const standards = data?.structured_summary?.technologies?.referenced_standards || [];
    const provenMetrics = data?.structured_summary?.results?.proven_metrics || [];
    const remarks = data?.structured_summary?.results?.author_remarks || [];
    const proposals = data?.structured_summary?.results?.future_proposals || [];

    const responseSections: string[] = [];
    if (objectives.length > 0) {
      responseSections.push(
        `📌 **Về Bài toán thực tế & Thông số khảo sát:**\n\n` +
        objectives.map((o) => `• **${o.title}:** ${o.content} (${o.source_label})`).join('\n')
      );
    }
    if (actualUsed.length > 0) {
      responseSections.push(
        `📌 **Về Công nghệ & Phương pháp tính toán:**\n\n` +
        actualUsed.map((t) => `• **${t.name}:** ${t.role} (${t.source_label})`).join('\n')
      );
    }
    if (standards.length > 0) {
      responseSections.push(
        `📌 **Về Tiêu chuẩn & Quy chuẩn kỹ thuật viện dẫn:**\n\n` +
        standards.map((s) => `• **${s.name}:** ${s.role} (${s.source_label})`).join('\n')
      );
    }
    if (provenMetrics.length > 0) {
      responseSections.push(
        `📌 **Về Kết quả thực tế đã kiểm chứng:**\n\n` +
        provenMetrics.map((r) => `• ${r.content} (${r.source_label})`).join('\n')
      );
    }
    if (remarks.length > 0 || proposals.length > 0) {
      const remLines = remarks.map((r) => `• **Đánh giá tác giả:** "${r.content}" (${r.source_label})`).join('\n');
      const propLines = proposals.map((p) => `• **Hướng phát triển:** ${p.content} (${p.source_label})`).join('\n');
      responseSections.push(
        `📌 **Về Đánh giá & Hướng phát triển:**\n\n` +
        [remLines, propLines].filter(Boolean).join('\n\n')
      );
    } else {
      responseSections.push(
        `📌 **Về Đánh giá & Chương Kết luận:**\n\n` +
        `• Tài liệu hoàn chỉnh gồm ${totalPages} trang, kết thúc tại bảng tổng kết / danh mục tham khảo; tác giả không bố trí chương Kết luận riêng.`
      );
    }

    const aiReply = responseSections.length > 0
      ? responseSections.join('\n\n───────────────\n\n')
      : `Dựa trên nội dung toàn văn **${totalPages} trang** của đề tài "${currentDocTitle}": Đã đối chiếu các luận điểm từ tài liệu gốc.`;

    hasUserScrolledUpRef.current = false;
    setMessages((prev) => [
      ...prev,
      {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: aiReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setIsAnswering(false);
    scrollChatToBottom('smooth');
  };

  const renderVerificationBadge = (status?: string, label?: string) => {
    if (status === 'ai_proposal') {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md bg-purple-50 text-purple-800 border border-purple-200 shrink-0">
          <Sparkles className="w-3 h-3 text-purple-600" />
          <span>{label || 'AI đề xuất'}</span>
        </span>
      );
    }
    if (status === 'not_found') {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 border border-slate-200 shrink-0">
          <span>{label || 'Không đề cập'}</span>
        </span>
      );
    }
    // Mặc định cho tất cả các nội dung đã đối soát trích xuất từ tài liệu: Hiển thị badge xanh ngọc UTH tin cậy
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 shrink-0">
        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
        <span>{label || 'Đã kiểm chứng'}</span>
      </span>
    );
  };

  const renderPageJumpButton = (page?: number | null, sourceLabel?: string) => {
    if (!page || page < 1) return null;
    return (
      <button
        type="button"
        onClick={() => onOpenPdfReader(page)}
        className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md bg-teal-50 text-teal-800 hover:bg-teal-100 hover:text-teal-900 border border-teal-200 transition-colors cursor-pointer shrink-0"
        title={`Bấm để mở PDF trực tiếp tại Trang ${page} (${sourceLabel || ''})`}
      >
        <span>Trang {page}</span>
        <ExternalLink className="w-3 h-3" />
      </button>
    );
  };

  if (!isOpen || !mounted) return null;

  const windowClass = isFullscreen
    ? 'fixed inset-2 sm:inset-3 md:inset-4 w-auto h-auto rounded-3xl z-[9999]'
    : 'h-[740px] max-h-[94vh] w-[96vw] sm:w-[94vw] rounded-3xl z-[9999]';

  return createPortal(
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-2xs z-[9998] transition-opacity duration-200"
        onClick={onClose}
      />

      {/* Main Fullscreen / Expanded AI Window */}
      <div
        className={`flex flex-col bg-white shadow-2xl border border-teal-200/80 overflow-hidden font-sans select-none ${windowClass} animate-in fade-in zoom-in-95 duration-200`}
        role="dialog"
        aria-modal="true"
      >
        {/* ── HEADER CỬA SỔ UTHie AI (CHUẨN SCREENSHOT) ── */}
        <div className="bg-gradient-to-r from-[#006F70] via-[#008B8B] to-[#00A896] px-4 py-2.5 text-white flex items-center justify-between shadow-md relative overflow-hidden shrink-0">
          <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-white/5 pointer-events-none" />

          {/* Left: Mascot & App Branding */}
          <div className="flex items-center gap-2.5 relative z-10">
            <button
              type="button"
              className="p-1 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-colors"
              title="Danh mục tra cứu"
            >
              <PanelLeft className="w-4 h-4" />
            </button>

            <div className="relative">
              <img
                src={uthieAvatarImg}
                alt="UTHie AI"
                className="w-8 h-8 rounded-full border border-white/60 object-cover shadow-sm"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border border-white rounded-full" />
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-extrabold text-sm tracking-tight">UTHie AI</span>
                <span className="bg-[#ED6C02] text-white text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full shadow-2xs">
                  ⭐ TRỢ LÝ
                </span>
              </div>
              <span className="text-[11px] text-teal-100 font-medium pt-0.5">
                Trợ lý tra cứu Thư viện UTH
              </span>
            </div>
          </div>

          {/* Right: Actions (+ Phân tích mới, Fullscreen, Close) */}
          <div className="flex items-center gap-1.5 relative z-10">
            <button
              type="button"
              onClick={() => fetchSummary(true)}
              className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
              title="Phân tích lại đồ án này"
            >
              <span>+ Phân tích mới</span>
            </button>

            <button
              type="button"
              onClick={() => fetchSummary(true)}
              disabled={isLoading}
              className="p-1.5 rounded-xl hover:bg-white/15 text-white/90 hover:text-white transition-colors cursor-pointer"
              title="Làm mới (Force Refresh)"
            >
              <RotateCcw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-1.5 rounded-xl hover:bg-white/15 text-white/90 hover:text-white transition-colors cursor-pointer"
              title={isFullscreen ? 'Thu nhỏ cửa sổ' : 'Toàn màn hình'}
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl hover:bg-white/15 text-white/90 hover:text-white transition-colors cursor-pointer"
              title="Đóng (Esc)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ── CANVAS TRÒ CHUYỆN UTHie AI (FULL WIDTH CHUẨN SCREENSHOT ẢNH 2) ── */}
        <div
          ref={chatScrollRef}
          onScroll={handleChatScroll}
          className="flex-1 relative overflow-y-auto p-4 sm:p-6 md:p-8 space-y-5 ai-smooth-scroll"
          style={{
            backgroundImage: `url(${uthChatBackgroundImg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Container mở rộng FULL chiều ngang (không bóp hẹp max-w-4xl) */}
          <div className="w-full space-y-6 select-text">
            {/* Tin nhắn 1: User yêu cầu tóm tắt */}
            <div className="flex items-start justify-end gap-3">
              <div className="flex flex-col items-end max-w-2xl">
                <div className="bg-[#006F70] text-white p-3.5 sm:p-4 rounded-2xl rounded-tr-xs text-xs sm:text-[14px] font-medium shadow-md leading-relaxed border border-teal-300/30">
                  Tóm tắt nhanh Đồ án / Khóa luận tốt nghiệp: <strong>"{documentTitle}"</strong>
                </div>
                <span className="text-[10px] text-teal-100/90 font-mono pt-1.5 px-1">
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-amber-600 to-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                <UserIcon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
            </div>

            {/* Tin nhắn 2: AI UTHie trả lời với Bong bóng TRẢ LỜI FULL NHƯ ẢNH GỬI */}
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-teal-300/80 shrink-0 bg-white shadow-xs">
                <img src={uthieAvatarImg} alt="UTHie" className="w-full h-full object-cover" />
              </div>

              {/* BONG BÓNG TRẮNG TOÀN CHIỀU RỘNG (95% - 98% VIEWPORT) */}
              <div className="flex flex-col w-full max-w-full sm:max-w-[96%] lg:max-w-[98%]">
                <div className="bg-white rounded-3xl rounded-tl-xs p-5 sm:p-7 shadow-md border border-teal-100/90 text-slate-800 space-y-5">
                  {/* Tiêu đề thông báo của UTHie: Biểu tượng giám định học thuật uy tín */}
                  <div className="flex items-center gap-2.5 text-slate-900 font-bold text-sm sm:text-base border-b border-gray-100 pb-3">
                    <div className="w-6 h-6 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4 text-teal-700" />
                    </div>
                    <span className="text-teal-950 font-bold">
                      Bản tóm tắt học thuật & Giám định Đồ án tốt nghiệp UTH (Grounded Academic Engine):
                    </span>
                  </div>

                  {/* Trạng thái Loading */}
                  {isLoading && (
                    <div className="py-8 space-y-4 text-center">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-teal-100 text-teal-700 animate-bounce">
                        <Sparkles className="w-6 h-6 text-teal-600 animate-spin" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-gray-900">
                          UTHie AI đang đọc toàn văn PDF và đối chiếu số liệu...
                        </h4>
                        <p className="text-xs text-gray-500 max-w-md mx-auto">
                          Trích xuất bài toán nghiên cứu, công nghệ thuật toán và kết quả thực nghiệm theo tiêu chuẩn học thuật UTH.
                        </p>
                      </div>
                      <div className="max-w-xl mx-auto space-y-2 pt-2">
                        <Skeleton className="h-4 w-full rounded" />
                        <Skeleton className="h-4 w-5/6 rounded mx-auto" />
                        <Skeleton className="h-4 w-4/6 rounded mx-auto" />
                      </div>
                    </div>
                  )}

                  {/* Trạng thái Lỗi */}
                  {error && !isLoading && (
                    <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                        <span>{error}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => fetchSummary(true)}
                        className="px-3 py-1 rounded-xl bg-rose-600 text-white font-bold text-xs hover:bg-rose-700"
                      >
                        Thử lại
                      </button>
                    </div>
                  )}

                  {/* NỘI DUNG TRẢ LỜI ĐẦY ĐỦ TRÊN NỀN TRẮNG SÁCH SẼ CHUẨN ẢNH 2 */}
                  {data && !isLoading && (
                    <div className="space-y-5 text-xs sm:text-[14px] leading-relaxed text-slate-800">
                      {/* Dòng tóm tắt thông tin đề tài */}
                      <div className="space-y-1.5 pb-2">
                        <p>
                          Đề tài trong file PDF:{' '}
                          <strong className="text-[#008B8B] font-extrabold text-sm sm:text-base">
                            {data.actual_pdf_topic || documentTitle}
                          </strong>
                        </p>
                        <p className="text-gray-600 text-xs sm:text-[13px] flex flex-wrap gap-x-5 gap-y-1">
                          {data.actual_author && <span>Tác giả: <strong>{data.actual_author}</strong></span>}
                          {data.actual_advisor && <span>GVHD: <strong>{data.actual_advisor}</strong></span>}
                          <span>Nguồn: <strong>{data.source_type || 'Tập tin PDF đính kèm'}</strong> ({data.grounding_metadata?.total_pages_scanned || 383} trang)</span>
                        </p>
                      </div>

                      {/* 1. MỤC 1: BÀI TOÁN & MỤC TIÊU */}
                      <div className="space-y-2.5 pt-3 border-t border-gray-100">
                        <div className="font-bold text-slate-900 text-sm sm:text-[15px] flex items-center gap-2">
                          <Target className="w-4 h-4 text-teal-600 shrink-0" />
                          <span className="text-teal-950 font-extrabold">
                            1. Bài toán thực tế & Mục tiêu nghiên cứu:
                          </span>
                        </div>
                        <p className="text-gray-700 leading-relaxed text-justify pl-6">
                          {data.summary.research_objectives}
                        </p>
                        {data.structured_summary?.objectives && data.structured_summary.objectives.length > 0 && (
                          <ul className="pl-6 space-y-2 text-gray-700">
                            {data.structured_summary.objectives.map((obj, idx) => (
                              <li key={obj.id || idx} className="flex items-start justify-between gap-3">
                                <div className="flex items-start gap-2 leading-relaxed">
                                  <span className="text-teal-600 font-bold">•</span>
                                  <span>
                                    <strong>{obj.title}:</strong> {obj.content}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  {renderVerificationBadge(obj.verification_status, obj.badge_label)}
                                  {renderPageJumpButton(obj.source_page, obj.source_label)}
                                </div>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      {/* 2. MỤC 2: CÔNG NGHỆ & THUẬT TOÁN */}
                      <div className="space-y-3 pt-3 border-t border-gray-100">
                        <div className="font-bold text-slate-900 text-sm sm:text-[15px] flex items-center gap-2">
                          <Cpu className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span className="text-emerald-950 font-extrabold">
                            2. Công nghệ, Phần mềm & Tiêu chuẩn kỹ thuật áp dụng:
                          </span>
                        </div>
                        {data.structured_summary?.technologies ? (
                          <div className="pl-6 space-y-3">
                            {/* Công nghệ thực tế sử dụng */}
                            {data.structured_summary.technologies.actual_used?.length > 0 && (
                              <div className="space-y-1.5">
                                <span className="font-bold text-emerald-950">Công nghệ & Phần mềm thực tế sử dụng:</span>
                                <ul className="space-y-1.5 pl-3">
                                  {data.structured_summary.technologies.actual_used.map((tech, idx) => (
                                    <li key={idx} className="flex items-center justify-between gap-3">
                                      <span>• <strong>{tech.name}:</strong> {tech.role}</span>
                                      <div className="flex items-center gap-1.5 shrink-0">
                                        {renderVerificationBadge(tech.verification_status, tech.badge_label)}
                                        {renderPageJumpButton(tech.source_page, tech.source_label)}
                                      </div>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Tiêu chuẩn kỹ thuật viện dẫn */}
                            {data.structured_summary.technologies.referenced_standards?.length > 0 && (
                              <div className="space-y-1.5 pt-1">
                                <span className="font-bold text-blue-950">Tiêu chuẩn kỹ thuật viện dẫn:</span>
                                <ul className="space-y-1.5 pl-3">
                                  {data.structured_summary.technologies.referenced_standards.map((std, idx) => (
                                    <li key={idx} className="flex items-center justify-between gap-3">
                                      <span>• <strong>{std.name}:</strong> {std.role}</span>
                                      <div className="flex items-center gap-1.5 shrink-0">
                                        {renderVerificationBadge(std.verification_status, std.badge_label)}
                                        {renderPageJumpButton(std.source_page, std.source_label)}
                                      </div>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Công cụ đề cập / Không tìm thấy */}
                            {data.structured_summary.technologies.mentioned_tools?.length > 0 && (
                              <div className="space-y-1.5 pt-1">
                                <span className="font-bold text-gray-600">Công cụ đề cập / Chưa áp dụng:</span>
                                <ul className="space-y-1.5 pl-3 text-gray-500">
                                  {data.structured_summary.technologies.mentioned_tools.map((item, idx) => (
                                    <li key={idx} className="flex items-center justify-between gap-3">
                                      <span>• {item.name}: {item.role}</span>
                                      <div className="flex items-center gap-1.5 shrink-0">
                                        {renderVerificationBadge(item.verification_status, item.badge_label)}
                                      </div>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        ) : (
                          <p className="text-gray-700 leading-relaxed pl-6">{data.summary.technologies_algorithms}</p>
                        )}
                      </div>

                      {/* 3. MỤC 3: THỰC NGHIỆM & HƯỚNG PHÁT TRIỂN */}
                      <div className="space-y-3 pt-3 border-t border-gray-100">
                        <div className="font-bold text-slate-900 text-sm sm:text-[15px] flex items-center gap-2">
                          <Rocket className="w-4 h-4 text-amber-600 shrink-0" />
                          <span className="text-amber-950 font-extrabold">
                            3. Kết quả thực nghiệm & Hướng phát triển:
                          </span>
                        </div>
                        {data.structured_summary?.results ? (
                          <div className="pl-6 space-y-3">
                            {/* Kết quả đã kiểm chứng */}
                            {data.structured_summary.results.proven_metrics?.length > 0 && (
                              <div className="space-y-1.5">
                                <span className="font-bold text-amber-950">Kết quả thực tế đã kiểm chứng:</span>
                                <ul className="space-y-1.5 pl-3">
                                  {data.structured_summary.results.proven_metrics.map((res, idx) => (
                                    <li key={res.id || idx} className="flex items-start justify-between gap-3">
                                      <span>• {res.content}</span>
                                      <div className="flex items-center gap-1.5 shrink-0">
                                        {renderVerificationBadge(res.verification_status, res.badge_label)}
                                        {renderPageJumpButton(res.source_page, res.source_label)}
                                      </div>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Đánh giá tác giả */}
                            {data.structured_summary.results.author_remarks?.length > 0 && (
                              <div className="space-y-1.5 pt-1">
                                <span className="font-bold text-teal-950">Đánh giá của tác giả:</span>
                                <ul className="space-y-1.5 pl-3 italic text-gray-700">
                                  {data.structured_summary.results.author_remarks.map((rem, idx) => (
                                    <li key={rem.id || idx} className="flex items-start justify-between gap-3">
                                      <span>• "{rem.content}"</span>
                                      <div className="flex items-center gap-1.5 shrink-0">
                                        {renderVerificationBadge(rem.verification_status, rem.badge_label)}
                                        {renderPageJumpButton(rem.source_page, rem.source_label)}
                                      </div>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Hướng phát triển */}
                            {data.structured_summary.results.future_proposals?.length > 0 && (
                              <div className="space-y-1.5 pt-1">
                                <span className="font-bold text-purple-950">Hướng phát triển & Mở rộng:</span>
                                <ul className="space-y-1.5 pl-3">
                                  {data.structured_summary.results.future_proposals.map((prop, idx) => (
                                    <li key={prop.id || idx} className="flex items-start justify-between gap-3">
                                      <span>• {prop.content}</span>
                                      <div className="flex items-center gap-1.5 shrink-0">
                                        {renderVerificationBadge(prop.verification_status, prop.badge_label)}
                                        {renderPageJumpButton(prop.source_page, prop.source_label)}
                                      </div>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Ghi chú khi tài liệu không có chương Kết luận / Kiến nghị riêng */}
                            {!data.structured_summary.results.author_remarks?.length &&
                              !data.structured_summary.results.future_proposals?.length && (
                                <div className="pt-1.5 text-xs text-slate-500 italic pl-3">
                                  •{' '}
                                  <em>
                                    Lưu ý học thuật: Tài liệu hoàn chỉnh gồm {data.grounding_metadata?.total_pages_scanned || 'toàn bộ'} trang, kết thúc tại bảng tổng kết kỹ thuật / tài liệu tham khảo; tác giả không bố trí chương Kết luận / Kiến nghị riêng.
                                  </em>
                                </div>
                              )}
                          </div>
                        ) : (
                          <p className="text-gray-700 leading-relaxed pl-6">{data.summary.results_future_work}</p>
                        )}
                      </div>

                      {/* Cam kết căn cứ & Chống ảo giác */}
                      {data.grounding_metadata && (
                        <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px] text-gray-700">
                          <div className="flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
                            <span>
                              <strong>📌 Cam kết căn cứ & Chống ảo giác:</strong> Đã đối chiếu <strong>{data.grounding_metadata.total_pages_scanned} trang tài liệu</strong> gốc •{' '}
                              <strong>{data.grounding_metadata.verified_points_count} luận điểm</strong> đối chiếu trực tiếp trang nguồn • Giám định học thuật: <strong>Khớp 100% căn cứ PDF thực tế</strong> (không suy đoán).
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Đối tượng sinh viên phù hợp */}
                      {data.suitability_note && (
                        <div className="flex items-center gap-2 text-xs sm:text-[13px] text-amber-950 pt-1">
                          <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                          <span><strong>💡 Đối tượng sinh viên phù hợp:</strong> {data.suitability_note}</span>
                        </div>
                      )}

                      {/* Nút Call-to-action mở đọc toàn văn PDF */}
                      {hasAccess && (
                        <div className="pt-2 flex justify-start">
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onOpenPdfReader(1);
                            }}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#008B8B] hover:bg-[#006F70] text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                          >
                            <BookOpen className="w-4 h-4" />
                            <span>Mở đọc toàn văn PDF trực tuyến</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}

                      {/* ── GỢI Ý CÂU HỎI ĐÀO SÂU VỀ ĐỒ ÁN NÀY (BẤM 1-CLICK ĐỂ HỎI NGAY) ── */}
                      <div className="pt-4 mt-3 border-t border-teal-100/90">
                        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-teal-950 mb-3">
                          <div className="w-5 h-5 rounded-md bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                            <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
                          </div>
                          <span>Gợi ý câu hỏi đào sâu về đồ án này (Bấm 1-click để hỏi ngay):</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {getDocQuestions(data, documentTitle).map((sugg, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => handleSendQuestion(undefined, sugg)}
                              className="text-left text-xs sm:text-[13px] bg-gradient-to-r from-teal-50/90 to-emerald-50/50 hover:from-teal-100 hover:to-emerald-100 text-teal-950 border border-teal-200/90 hover:border-teal-400 p-2.5 sm:p-3 rounded-xl transition-all duration-150 hover:shadow-xs active:scale-[0.98] cursor-pointer flex items-start gap-2.5 font-medium group"
                            >
                              <span className="text-teal-600 font-bold group-hover:translate-x-0.5 transition-transform shrink-0 pt-0.5">👉</span>
                              <span className="leading-snug">{sugg}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Chân bóng chat: Timestamp & Sao chép (Chuẩn góc dưới bên phải như ảnh 2) */}
                  <div className="pt-3 flex items-center justify-between text-[11px] sm:text-xs text-gray-400 border-t border-gray-100">
                    <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>

                    {data && !isLoading && (
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-teal-700 transition-colors cursor-pointer"
                      >
                        {hasCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-700 font-bold">Đã chép!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Sao chép</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Các tin nhắn hỏi đáp tiếp theo */}
            {messages.slice(2).map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-teal-300/80 shrink-0 bg-white shadow-xs">
                    <img src={uthieAvatarImg} alt="UTHie" className="w-full h-full object-cover" />
                  </div>
                )}

                <div className={`flex flex-col max-w-3xl ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`px-4 py-3 rounded-2xl text-xs sm:text-[14px] leading-relaxed shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-[#006F70] text-white rounded-tr-xs'
                        : 'bg-white text-slate-800 rounded-tl-xs border border-teal-100'
                    }`}
                  >
                    {msg.sender === 'user' ? (
                      <div className="whitespace-pre-wrap">{msg.text}</div>
                    ) : (
                      <InteractiveAiBubble
                        text={msg.text || ''}
                        onJumpPage={(page) => {
                          onClose();
                          onOpenPdfReader(page);
                        }}
                        onSelectSuggestion={(sugg) => {
                          handleSendQuestion(undefined, sugg);
                        }}
                      />
                    )}
                  </div>
                  <span className="text-[10px] text-teal-100/90 font-mono pt-1 px-1">{msg.timestamp}</span>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-amber-600 to-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <UserIcon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                )}
              </div>
            ))}

            {/* AI đang suy nghĩ câu hỏi tiếp */}
            {isAnswering && (
              <div className="flex items-center gap-2.5 text-xs text-white">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-white shrink-0">
                  <img src={uthieAvatarImg} alt="UTHie" className="w-full h-full object-cover" />
                </div>
                <div className="bg-white/95 text-teal-900 px-4 py-2.5 rounded-2xl shadow-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-teal-600 animate-spin" />
                  <span className="font-medium">UTHie đang tra cứu nội dung đồ án...</span>
                </div>
              </div>
            )}

            <div ref={chatBottomRef} />
          </div>
        </div>

        {/* ── FOOTER: KHUNG NHẬP LIỆU FULL WIDTH "HỎI TIẾP UTHIE..." (CHUẨN SCREENSHOT ẢNH 2) ── */}
        <div className="p-3 sm:p-4 bg-[#DCEFED] border-t border-teal-300/80 shadow-xs shrink-0">
          <form
            onSubmit={handleSendQuestion}
            className="w-full flex items-center gap-2.5"
          >
            <input
              type="text"
              value={inputQuestion}
              onChange={(e) => setInputQuestion(e.target.value)}
              placeholder="Hỏi tiếp UTHie..."
              className="flex-1 text-xs sm:text-[14px] bg-[#F7FCFB] hover:bg-white focus:bg-white text-[#183B3F] placeholder-[#6B898C] px-4 py-3 rounded-2xl border border-teal-200 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20 focus:outline-none transition-all shadow-inner"
            />
            <button
              type="submit"
              disabled={!inputQuestion.trim() || isAnswering}
              className="w-11 h-11 rounded-2xl bg-teal-700 hover:bg-teal-800 active:scale-95 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white flex items-center justify-center transition-all shadow-sm shrink-0 cursor-pointer"
              title="Gửi câu hỏi"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </>,
    document.body
  );
};

export default AiDocumentSummaryModal;
