import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Receipt,
  Search,
  DollarSign,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  RotateCw,
  ScanLine,
  X,
  XCircle,
  Layers,
  Clock,
  Sparkles,
  QrCode,
  BookOpen,
  Printer,
} from 'lucide-react';
import { api, formatApiError } from '@/lib/api';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Card, CardContent } from '@/components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { ActionMenu } from '@/components/ui/ActionMenu';
import { Modal, ModalBody, ModalFooter } from '@/components/ui/Modal';
import { Pagination } from '@/components/ui/Pagination';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { QRFinePaymentModal } from '@/components/ui/QRFinePaymentModal';
import { ReceiptPrintModal, ReceiptData } from '@/pages/admin/students/ReceiptPrintModal';
import { formatCurrencyVND, formatDateVN, isDateToday, cn } from '@/lib/utils';
import { DateFilter, DatePreset } from '@/components/ui/DateFilter';
import { toast } from '@/components/ui/Toast';
import { useRealtimeSync, broadcastRealtimeSync } from '@/lib/realtime';
import { getFineCollectionEntryMode } from './fineCollectionPresentation';

interface FineRecord {
  id: number;
  patron_name: string;
  patron_card_code: string;
  patron_role?: string;
  patron_avatar?: string;
  book_title?: string;
  book_cover_image?: string;
  category_name?: string;
  copy_barcode?: string;
  type: string;
  amount: number;
  paid_amount: number;
  remaining_amount: number;
  status: string;
  damage_level?: string;
  note?: string;
  waive_reason?: string;
  created_at: string;
}

export const FinesManagementPage: React.FC = () => {
  const location = useLocation();
  const collectionEntryMode = getFineCollectionEntryMode(location.search);
  const cardInputRef = useRef<HTMLInputElement>(null);
  const [fines, setFines] = useState<FineRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [cardCode, setCardCode] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(5);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [counts, setCounts] = useState<{ [key: string]: number }>({
    all: 0,
    unpaid: 0,
    partial: 0,
    paid: 0,
    waived: 0,
  });
  const [dateFilter, setDateFilter] = useState<{ preset: DatePreset; customDate?: string }>({
    preset: 'all',
  });

  // Collect modal
  const [collectTarget, setCollectTarget] = useState<FineRecord | null>(null);
  const [collectAmount, setCollectAmount] = useState<string>('');
  const [collectNote, setCollectNote] = useState<string>('');
  const [collectLoading, setCollectLoading] = useState(false);

  // Waive modal
  const [waiveTarget, setWaiveTarget] = useState<FineRecord | null>(null);
  const [waiveReason, setWaiveReason] = useState<string>('');
  const [waiveLoading, setWaiveLoading] = useState(false);

  // VietQR modal for librarian / desk
  const [qrTarget, setQrTarget] = useState<FineRecord | null>(null);

  // Official Receipt Print Modal
  const [selectedReceipt, setSelectedReceipt] = useState<ReceiptData | null>(null);

  const handleOpenReceipt = (f: FineRecord) => {
    const typeDisplay =
      f.type === 'overdue'
        ? 'Phạt trễ hạn trả tài liệu'
        : f.type === 'damage'
          ? `Bồi thường hư hại tài liệu (${f.damage_level || 'Hư hỏng'})`
          : 'Bồi thường làm mất tài liệu';

    const data: ReceiptData = {
      receipt_code: `BL-PHAT-${String(f.id).padStart(6, '0')}`,
      transaction_code: `GD-FINE-${f.id}-${Date.now().toString().slice(-4)}`,
      amount: f.paid_amount > 0 ? f.paid_amount : f.amount,
      payment_method: 'cash',
      payment_method_display: 'Tiền mặt tại Quầy lưu thông Thư viện UTH',
      payer_name: f.patron_name,
      student_code: f.patron_card_code,
      department: 'Trường Đại học Giao thông Vận tải TP.HCM',
      collected_by_name: 'Thủ thư Quầy Lưu thông UTH',
      collected_at: f.created_at || new Date().toISOString(),
      title: 'BIÊN LAI THU TIỀN PHẠT THƯ VIỆN',
      fee_item_name: typeDisplay,
      fee_item_detail: f.book_title
        ? `Tài liệu: ${f.book_title}${f.copy_barcode ? ` (${f.copy_barcode})` : ''}`
        : 'Vi phạm quy chế lưu thông Thư viện UTH',
    };
    setSelectedReceipt(data);
  };


  const fetchFines = useCallback(async (isBackground = false) => {
    if (!isBackground) setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (statusFilter) params.append('status', statusFilter);
      if (typeFilter) params.append('type', typeFilter);
      if (appliedSearch.trim()) params.append('search', appliedSearch.trim());
      if (dateFilter.preset !== 'all') params.append('date_preset', dateFilter.preset);
      if (dateFilter.customDate) params.append('date', dateFilter.customDate);
      params.append('page', page.toString());
      params.append('page_size', pageSize.toString());

      const res = await api.get<{ data: FineRecord[]; meta: { total: number; total_pages: number }; counts?: { [key: string]: number } }>(
        `/fines?${params.toString()}`
      );
      setFines(res.data.data);
      setTotalRecords(res.data.meta.total);
      setTotalPages(res.data.meta.total_pages);
      if (res.data.counts) {
        setCounts(res.data.counts);
      }
    } catch (err) {
      if (!isBackground) {
        setError(formatApiError(err));
      }
    } finally {
      setLoading(false);
    }
  }, [statusFilter, typeFilter, appliedSearch, dateFilter, page, pageSize]);

  useEffect(() => {
    fetchFines();
  }, [fetchFines]);

  useEffect(() => {
    if (!collectionEntryMode.shouldFocusCardInput) return;
    const focusTimer = window.setTimeout(() => cardInputRef.current?.focus(), 100);
    return () => window.clearTimeout(focusTimer);
  }, [collectionEntryMode.shouldFocusCardInput]);

  // Realtime synchronization: updates live when fines are incurred, paid, or waived
  useRealtimeSync('fines', () => fetchFines(true), 5000);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedSearch(cardCode);
    setPage(1);
  };

  const handleClearSearch = () => {
    setCardCode('');
    setAppliedSearch('');
    setPage(1);
  };

  const handleOpenCollect = (f: FineRecord) => {
    setCollectTarget(f);
    setCollectAmount(f.remaining_amount.toString());
    setCollectNote('');
  };

  const handleOpenWaive = (f: FineRecord) => {
    setWaiveTarget(f);
    setWaiveReason('');
  };

  const handleConfirmCollect = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!collectTarget) return;

    setCollectLoading(true);
    try {
      const amountVal = parseInt(collectAmount, 10);
      await api.post(`/fines/${collectTarget.id}/collect`, {
        amount: amountVal,
        note: collectNote,
      });
      toast.success(`Đã thu ${formatCurrencyVND(amountVal)} thành công!`);
      const targetCopy = {
        ...collectTarget,
        paid_amount: (collectTarget.paid_amount || 0) + amountVal,
        remaining_amount: Math.max(0, collectTarget.remaining_amount - amountVal),
      };
      setCollectTarget(null);
      fetchFines();
      handleOpenReceipt(targetCopy);
      broadcastRealtimeSync('fines');
      broadcastRealtimeSync('notifications');
      broadcastRealtimeSync('dashboard');
      window.dispatchEvent(new CustomEvent('uth-refresh-notifications'));
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setCollectLoading(false);
    }
  };

  const handleConfirmWaive = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!waiveTarget) return;

    if (!waiveReason.trim()) {
      toast.warning('Bắt buộc phải nhập lý do miễn giảm.');
      return;
    }

    setWaiveLoading(true);
    try {
      await api.post(`/fines/${waiveTarget.id}/waive`, {
        reason: waiveReason.trim(),
      });
      toast.success(`Đã miễn giảm khoản phạt cho bạn đọc ${waiveTarget.patron_name}.`);
      setWaiveTarget(null);
      fetchFines();
      broadcastRealtimeSync('fines');
      broadcastRealtimeSync('notifications');
      broadcastRealtimeSync('dashboard');
      window.dispatchEvent(new CustomEvent('uth-refresh-notifications'));
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setWaiveLoading(false);
    }
  };

  const getRoleAbbr = (role?: string) => {
    if (!role) return 'SV';
    const r = role.toLowerCase();
    if (r.includes('lecturer') || r.includes('giảng') || r.includes('teacher')) return 'GV';
    if (r.includes('admin') || r.includes('quản') || r.includes('librarian') || r.includes('thủ thư')) return 'AD';
    return 'SV';
  };

  return (
    <div className="space-y-5 pb-12 animate-page-enter">
      {/* Hero Header */}
      <div className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center space-x-3.5">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-brand flex items-center justify-center shrink-0 shadow-2xs">
            <Receipt className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#008B8B] tracking-tight flex items-center">
              <span className="text-orange-500 font-bold mr-2 select-none">&gt;</span>
              <span>Quản lý Tiền phạt & Công nợ</span>
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Thu tiền phạt trễ hạn, đền bù tài liệu hư hỏng hoặc làm mất sách theo biểu phí quy định của Thư viện UTH
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <button
            onClick={() => fetchFines()}
            disabled={loading}
            className="text-xs h-9 px-3.5 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-xl bg-white transition-colors inline-flex items-center gap-1.5 shadow-2xs disabled:opacity-50 font-medium"
            title="Tải lại dữ liệu"
          >
            <RotateCw className={cn('w-3.5 h-3.5 text-gray-500', loading && 'animate-spin')} />
            <span>Làm mới</span>
          </button>
          <Link
            to="/admin/circulation"
            className="inline-flex items-center justify-center text-xs font-semibold h-9 px-4 rounded-xl border border-brand text-brand hover:bg-teal-50/70 transition-all bg-white shadow-2xs shrink-0"
          >
            <ScanLine className="w-3.5 h-3.5 mr-1.5 text-brand" />
            Mở Quầy lưu thông
          </Link>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <Card className="shadow-xs border-gray-200/80">
        <CardContent className="p-4 space-y-3">
          {/* Filter Pill Tabs & Date Filter */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2 border-b border-gray-100 pb-3">
            <div className="flex items-center gap-1.5 overflow-x-auto min-w-0">
              {[
                {
                  key: '',
                  label: 'Tất cả',
                  icon: Layers,
                  count: counts.all,
                  activeCls: 'bg-slate-100 text-slate-800 border-slate-300 shadow-2xs font-bold',
                  inactiveCls: 'bg-slate-50/70 text-slate-600 border-slate-200/80 hover:bg-slate-100/80',
                  iconCls: 'text-slate-500',
                },
                {
                  key: 'unpaid',
                  label: 'Chưa thanh toán',
                  icon: AlertCircle,
                  count: counts.unpaid,
                  activeCls: 'bg-red-50 text-red-700 border-red-300 shadow-2xs font-bold',
                  inactiveCls: 'bg-red-50/60 text-red-600 border-red-200/80 hover:bg-red-100/70',
                  iconCls: 'text-red-600',
                },
                {
                  key: 'partial',
                  label: 'Nộp một phần',
                  icon: Clock,
                  count: counts.partial,
                  activeCls: 'bg-amber-50 text-amber-800 border-amber-300 shadow-2xs font-bold',
                  inactiveCls: 'bg-amber-50/60 text-amber-700 border-amber-200/80 hover:bg-amber-100/70',
                  iconCls: 'text-amber-600',
                },
                {
                  key: 'paid',
                  label: 'Đã thanh toán đủ',
                  icon: CheckCircle2,
                  count: counts.paid,
                  activeCls: 'bg-emerald-50 text-emerald-800 border-emerald-300 shadow-2xs font-bold',
                  inactiveCls: 'bg-emerald-50/60 text-emerald-700 border-emerald-200/80 hover:bg-emerald-100/70',
                  iconCls: 'text-emerald-600',
                },
                {
                  key: 'waived',
                  label: 'Được miễn giảm',
                  icon: Sparkles,
                  count: counts.waived,
                  activeCls: 'bg-purple-50 text-purple-800 border-purple-300 shadow-2xs font-bold',
                  inactiveCls: 'bg-purple-50/60 text-purple-700 border-purple-200/80 hover:bg-purple-100/70',
                  iconCls: 'text-purple-600',
                },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = statusFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setStatusFilter(tab.key);
                      setPage(1);
                    }}
                    className={cn(
                      'h-7 px-2.5 text-[11px] font-semibold rounded-full border transition-all duration-150 inline-flex items-center gap-1 cursor-pointer select-none whitespace-nowrap shrink-0',
                      isActive ? tab.activeCls : tab.inactiveCls
                    )}
                  >
                    <Icon className={cn('w-3 h-3 shrink-0', tab.iconCls)} />
                    <span>{tab.label} ({tab.count})</span>
                  </button>
                );
              })}
            </div>

            {/* Date Filter */}
            <DateFilter
              value={dateFilter}
              onChange={(newVal) => {
                setDateFilter(newVal);
                setPage(1);
              }}
            />
          </div>

          {/* Search Controls & Pagination Limit */}
          {collectionEntryMode.shouldFocusCardInput && (
            <div className="flex items-center gap-2 rounded-xl border border-teal-200 bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-900">
              <ScanLine className="h-4 w-4 shrink-0 text-brand" />
              <span>Chế độ thu phạt tại quầy: {collectionEntryMode.helperText}.</span>
            </div>
          )}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
            <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-xl flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <Input
                  ref={cardInputRef}
                  aria-label="Mã thẻ bạn đọc cần thu phạt"
                  placeholder={collectionEntryMode.helperText}
                  value={cardCode}
                  onChange={(e) => setCardCode(e.target.value)}
                  className="pl-9 pr-8 w-full text-xs h-9 rounded-xl border-gray-200 focus:border-brand bg-white"
                />
                {cardCode && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600"
                    title="Xóa tìm kiếm"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="h-9 px-3.5 rounded-xl text-xs font-semibold shrink-0 border border-brand text-brand hover:bg-teal-50 bg-white transition-colors flex items-center gap-1.5 shadow-2xs"
              >
                <Search className="w-3.5 h-3.5 text-brand" />
                <span>Tìm kiếm</span>
              </button>
            </form>

            <div className="flex items-center gap-2.5 shrink-0 text-xs text-gray-500">
              <span className="text-[11px] text-gray-500">Hiển thị:</span>
              <div className="inline-flex rounded-lg border border-gray-200 p-0.5 bg-gray-50/60">
                {[5, 10, 20].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setPageSize(size);
                      setPage(1);
                    }}
                    className={cn(
                      'px-2.5 py-1 text-[11px] font-semibold rounded-md transition-all',
                      pageSize === size
                        ? 'bg-white text-brand shadow-2xs border border-gray-200'
                        : 'text-gray-500 hover:text-gray-800'
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>

              {appliedSearch && (
                <div className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-100 px-2.5 py-1 rounded-lg">
                  <span>"{appliedSearch}"</span>
                  <button
                    onClick={handleClearSearch}
                    className="text-gray-400 hover:text-gray-700 font-bold ml-1"
                    title="Bỏ lọc tìm kiếm"
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Table */}
      {loading ? (
        <div className="p-16 text-center text-xs text-gray-500 bg-white border border-gray-200/80 rounded-2xl shadow-xs space-y-2">
          <RotateCw className="w-6 h-6 animate-spin text-brand mx-auto mb-2" />
          <p className="font-semibold text-gray-700">Đang tải danh sách khoản phạt...</p>
          <p className="text-[11px] text-gray-400">Đang đồng bộ tình trạng công nợ bạn đọc</p>
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => fetchFines()} />
      ) : fines.length === 0 ? (
        <EmptyState
          title="Không có khoản phạt nào"
          description={appliedSearch ? `Không có bản ghi nào khớp với từ khóa "${appliedSearch}".` : 'Hệ thống không ghi nhận khoản phạt nào phù hợp với bộ lọc.'}
        />
      ) : (
        <Card className="shadow-xs border-gray-200/80">
          <div className="overflow-x-auto min-h-[320px]">
            <Table containerClassName="border-0 shadow-none rounded-none">
              <TableHeader>
                <TableRow className="bg-gray-50/90 text-gray-500 text-[11px] font-semibold uppercase tracking-wider">
                  <TableHead className="w-16 whitespace-nowrap">Mã</TableHead>
                  <TableHead className="w-56 whitespace-nowrap">Bạn đọc</TableHead>
                  <TableHead className="whitespace-nowrap min-w-[200px]">Loại phạt / Ghi chú</TableHead>
                  <TableHead className="w-32 whitespace-nowrap">Tổng phạt</TableHead>
                  <TableHead className="w-32 whitespace-nowrap">Đã nộp</TableHead>
                  <TableHead className="w-32 whitespace-nowrap">Còn nợ</TableHead>
                  <TableHead className="w-32 text-center whitespace-nowrap">Trạng thái</TableHead>
                  <TableHead className="w-32 text-center whitespace-nowrap">Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {fines.map((f, index) => {
                  const roleAbbr = getRoleAbbr(f.patron_role);
                  const firstChar = f.patron_name?.trim()?.charAt(0)?.toUpperCase() || 'U';

                  return (
                    <TableRow key={f.id} className="hover:bg-teal-50/15 transition-colors">
                      {/* ID */}
                      <TableCell className="font-mono text-gray-400 text-xs whitespace-nowrap pl-4">
                        #{f.id}
                      </TableCell>

                      {/* Patron: Re-formatted with role badge at the outer edge */}
                      <TableCell className="whitespace-nowrap min-w-[200px]">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-7 h-7 rounded-full bg-teal-50 text-brand font-bold text-xs flex items-center justify-center shrink-0 border border-teal-200/70 overflow-hidden">
                              {f.patron_avatar ? (
                                <img
                                  src={f.patron_avatar}
                                  alt={f.patron_name}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                  onError={(e) => {
                                    (e.currentTarget as HTMLElement).style.display = 'none';
                                  }}
                                />
                              ) : null}
                              <span className={f.patron_avatar ? 'hidden' : ''}>{firstChar}</span>
                            </div>
                            <div className="min-w-0">
                              <p className="font-medium text-gray-800 text-xs truncate max-w-[130px]" title={f.patron_name}>
                                {f.patron_name}
                              </p>
                              <p className="font-mono text-[11px] text-gray-500 mt-0.5">
                                {f.patron_card_code}
                              </p>
                            </div>
                          </div>
                          <span
                            className={cn(
                              'px-2 py-0.5 rounded-full text-[10px] font-bold border shrink-0 select-none shadow-2xs whitespace-nowrap break-keep',
                              roleAbbr === 'GV'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                                : roleAbbr === 'AD'
                                  ? 'bg-purple-50 text-purple-700 border-purple-300'
                                  : 'bg-blue-50 text-blue-700 border-blue-300'
                            )}
                            title={roleAbbr === 'GV' ? 'Giảng viên' : roleAbbr === 'AD' ? 'Quản trị viên' : 'Sinh viên'}
                          >
                            {roleAbbr}
                          </span>
                        </div>
                      </TableCell>

                      {/* Type & Note with Book Cover */}
                      <TableCell className="min-w-[220px] max-w-md">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-11 rounded bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center shadow-2xs relative">
                            {f.book_cover_image ? (
                              <img
                                src={f.book_cover_image}
                                alt={f.book_title || 'Tài liệu'}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  const target = e.currentTarget;
                                  target.onerror = null;
                                  target.style.display = 'none';
                                  const fallback = target.parentElement?.querySelector('.fine-fallback-icon');
                                  if (fallback) fallback.classList.remove('hidden');
                                }}
                              />
                            ) : null}
                            <div className={cn('fine-fallback-icon flex items-center justify-center', f.book_cover_image ? 'hidden' : '')}>
                              {f.book_title ? (
                                <BookOpen className="w-3.5 h-3.5 text-slate-300" />
                              ) : (
                                <Receipt className="w-3.5 h-3.5 text-slate-300" />
                              )}
                            </div>
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="font-semibold text-gray-800 text-xs whitespace-nowrap">
                              {f.type === 'overdue' ? 'Phạt trễ hạn' : f.type === 'damage' ? 'Bồi thường hỏng sách' : 'Bồi thường mất sách'}
                            </p>
                            {f.book_title ? (
                              <p className="text-[11px] text-gray-700 font-medium truncate max-w-sm mt-0.5" title={f.book_title}>
                                {f.book_title}
                              </p>
                            ) : null}
                            {f.note && (
                              <p className="text-[10.5px] text-gray-400 italic mt-0.5 line-clamp-1">{f.note}</p>
                            )}
                          </div>
                        </div>
                      </TableCell>

                      {/* Total Amount */}
                      <TableCell className="font-mono font-medium text-gray-800 text-xs whitespace-nowrap min-w-[110px]">
                        {formatCurrencyVND(f.amount)}
                      </TableCell>

                      {/* Paid */}
                      <TableCell className="font-mono text-emerald-700 font-medium text-xs whitespace-nowrap min-w-[110px]">
                        {formatCurrencyVND(f.paid_amount)}
                      </TableCell>

                      {/* Remaining */}
                      <TableCell className="whitespace-nowrap min-w-[110px]">
                        <span className={cn('font-mono font-bold text-xs whitespace-nowrap inline-block', f.remaining_amount > 0 ? 'text-red-600' : 'text-gray-400')}>
                          {formatCurrencyVND(f.remaining_amount)}
                        </span>
                      </TableCell>

                      {/* Status */}
                      <TableCell className="text-center whitespace-nowrap min-w-[120px]">
                        <Badge
                          variant={
                            f.status === 'paid'
                              ? 'success'
                              : f.status === 'partial'
                                ? 'warning'
                                : f.status === 'waived'
                                  ? 'default'
                                  : 'danger'
                          }
                          size="sm"
                          hasDot
                          className="whitespace-nowrap break-keep inline-flex items-center"
                        >
                          {f.status === 'paid'
                            ? 'Đã nộp đủ'
                            : f.status === 'partial'
                              ? 'Nộp một phần'
                              : f.status === 'waived'
                                ? 'Được miễn'
                                : 'Chưa nộp'}
                        </Badge>
                      </TableCell>

                      {/* Actions: ActionMenu */}
                      <TableCell className="text-center whitespace-nowrap min-w-[100px] relative">
                        {f.remaining_amount > 0 && f.status !== 'waived' ? (
                          <ActionMenu
                            title={`Khoản phạt #${f.id}`}
                            statusDot={f.status === 'partial' ? 'warning' : 'danger'}
                            isNearBottom={index >= fines.length - 2 && fines.length > 2}
                            items={[
                              {
                                label: 'Hiện mã VietQR thanh toán',
                                icon: <QrCode className="w-3.5 h-3.5" />,
                                variant: 'info',
                                onClick: () => setQrTarget(f),
                              },
                              {
                                label: 'Thu tiền phạt tại quầy',
                                icon: <DollarSign className="w-3.5 h-3.5" />,
                                variant: 'primary',
                                onClick: () => handleOpenCollect(f),
                              },
                              ...(f.paid_amount > 0
                                ? [
                                  {
                                    label: 'In biên lai thu tiền',
                                    icon: <Printer className="w-3.5 h-3.5" />,
                                    variant: 'default' as const,
                                    onClick: () => handleOpenReceipt(f),
                                  },
                                ]
                                : []),
                              {
                                label: 'Miễn giảm khoản phạt',
                                icon: <ShieldCheck className="w-3.5 h-3.5" />,
                                variant: 'purple',
                                isDividerBefore: true,
                                onClick: () => handleOpenWaive(f),
                              },
                            ]}
                          />
                        ) : f.status === 'paid' || f.paid_amount > 0 ? (
                          <button
                            type="button"
                            onClick={() => handleOpenReceipt(f)}
                            className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#008B8B] hover:text-[#006F70] bg-teal-50 hover:bg-teal-100 px-3 py-1.5 rounded-xl border border-teal-200 transition-colors shadow-2xs whitespace-nowrap"
                            title="In biên lai thu tiền phạt cho bạn đọc"
                          >
                            <Printer className="w-3.5 h-3.5 text-[#008B8B] shrink-0" />
                            <span className="whitespace-nowrap font-medium">In biên lai</span>
                          </button>
                        ) : (
                          <span className="text-gray-300 select-none font-bold">—</span>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          {/* Pagination with Limit 5 */}
          <div className="p-3.5 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
            <div>
              Hiển thị trang <strong>{page}</strong> / <strong>{totalPages}</strong> (Tổng <strong>{totalRecords}</strong> khoản phạt, giới hạn <strong>{pageSize}</strong>/trang)
            </div>
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              totalRecords={totalRecords}
              onPageChange={(p) => setPage(p)}
            />
          </div>
        </Card>
      )}

      {/* Collect Modal */}
      <Modal
        isOpen={Boolean(collectTarget)}
        onClose={() => setCollectTarget(null)}
        title="Thu Tiền Phạt Lưu Thông UTH"
        description={`Bạn đọc: ${collectTarget?.patron_name} (${collectTarget?.patron_card_code})`}
        size="md"
      >
        <form onSubmit={handleConfirmCollect}>
          <ModalBody className="space-y-4">
            <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-500">Tổng khoản phạt:</span>
                <span className="font-bold text-gray-800">{formatCurrencyVND(collectTarget?.amount || 0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Đã nộp trước đó:</span>
                <span className="font-bold text-emerald-700">{formatCurrencyVND(collectTarget?.paid_amount || 0)}</span>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-1 text-red-600">
                <span className="font-semibold">Còn lại cần nộp:</span>
                <span className="font-bold text-sm">{formatCurrencyVND(collectTarget?.remaining_amount || 0)}</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Số tiền thu đợt này (VNĐ)</label>
              <Input
                type="number"
                value={collectAmount}
                onChange={(e) => setCollectAmount(e.target.value)}
                min="1000"
                max={collectTarget?.remaining_amount || 0}
                required
                className="w-full text-sm font-mono font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Ghi chú biên nhận (tùy chọn)</label>
              <Input
                type="text"
                placeholder="VD: Thu tiền mặt tại quầy A..."
                value={collectNote}
                onChange={(e) => setCollectNote(e.target.value)}
                className="w-full text-xs"
              />
            </div>
          </ModalBody>

          <ModalFooter>
            <button
              type="button"
              onClick={() => setCollectTarget(null)}
              className="h-8 px-3.5 text-xs font-medium rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors inline-flex items-center shadow-2xs"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              disabled={collectLoading}
              className="h-8 px-4 text-xs font-semibold rounded-lg border border-brand text-brand hover:bg-teal-50 bg-white transition-colors inline-flex items-center gap-1.5 shadow-2xs disabled:opacity-50"
            >
              <DollarSign className="w-3.5 h-3.5 text-brand" />
              <span>{collectLoading ? 'Đang thu...' : 'Xác nhận thu tiền'}</span>
            </button>
          </ModalFooter>
        </form>
      </Modal>

      {/* Waive Modal */}
      <Modal
        isOpen={Boolean(waiveTarget)}
        onClose={() => setWaiveTarget(null)}
        title="Miễn Giảm Khoản Phạt"
        description={`Bạn đọc: ${waiveTarget?.patron_name} (${waiveTarget?.patron_card_code})`}
        size="md"
      >
        <form onSubmit={handleConfirmWaive}>
          <ModalBody className="space-y-4">
            <div className="p-3 bg-purple-50/70 border border-purple-200 rounded-xl space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-purple-700">Khoản phạt:</span>
                <span className="font-bold text-purple-900">{formatCurrencyVND(waiveTarget?.remaining_amount || 0)}</span>
              </div>
              <p className="text-[11px] text-purple-600 mt-1">
                Lưu ý: Khoản phạt sau khi miễn giảm sẽ chuyển sang trạng thái "Được miễn" và không thể thu lại.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Lý do miễn giảm <span className="text-red-500">*</span>
              </label>
              <Input
                type="text"
                placeholder="VD: Lý do chính đáng có xác nhận của khoa..."
                value={waiveReason}
                onChange={(e) => setWaiveReason(e.target.value)}
                required
                className="w-full text-xs"
              />
            </div>
          </ModalBody>

          <ModalFooter>
            <button
              type="button"
              onClick={() => setWaiveTarget(null)}
              className="h-8 px-3.5 text-xs font-medium rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors inline-flex items-center shadow-2xs"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={waiveLoading}
              className="h-8 px-4 text-xs font-semibold rounded-lg border border-purple-400 text-purple-600 hover:bg-purple-50 bg-white transition-colors inline-flex items-center gap-1.5 shadow-2xs disabled:opacity-50"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
              <span>{waiveLoading ? 'Đang miễn...' : 'Xác nhận miễn giảm'}</span>
            </button>
          </ModalFooter>
        </form>
      </Modal>

      {/* VietQR Payment Modal for Desk / Admin */}
      <QRFinePaymentModal
        isOpen={!!qrTarget}
        onClose={() => setQrTarget(null)}
        fineId={qrTarget?.id}
        amount={qrTarget?.remaining_amount || 0}
        fineTypeDisplay={
          qrTarget?.type === 'overdue'
            ? 'Quá hạn trả tài liệu'
            : qrTarget?.type === 'damage'
              ? 'Hư hỏng tài liệu'
              : 'Làm mất tài liệu'
        }
        bookTitle={qrTarget?.book_title}
        patronCardCode={qrTarget?.patron_card_code || ''}
        patronName={qrTarget?.patron_name}
        onSuccess={() => fetchFines(true)}
      />

      {/* Official Receipt Printable Modal for Staff / Desk */}
      <ReceiptPrintModal
        isOpen={Boolean(selectedReceipt)}
        onClose={() => setSelectedReceipt(null)}
        receipt={selectedReceipt}
      />
    </div>
  );
};
