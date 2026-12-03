import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  BookmarkCheck,
  Clock,
  ArrowUpCircle,
  Search,
  AlertCircle,
  CheckCircle2,
  BookOpen,
  RotateCw,
  ScanLine,
  X,
  XCircle,
  Layers,
  Barcode as BarcodeIcon,
  Printer,
  Copy,
  MoreVertical,
  MapPin,
  Eye,
  Calendar,
} from 'lucide-react';
import { api } from '@/lib/api';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent } from '@/components/ui/Card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { Pagination } from '@/components/ui/Pagination';
import { EmptyState } from '@/components/ui/EmptyState';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Modal, ModalBody, ModalFooter } from '@/components/ui/Modal';
import { Barcode } from '@/components/ui/Barcode';
import { ActionMenu } from '@/components/ui/ActionMenu';
import { toast } from '@/components/ui/Toast';
import { useRealtimeSync, broadcastRealtimeSync } from '@/lib/realtime';
import { DateFilter, DatePreset } from '@/components/ui/DateFilter';
import { cn, formatDateVN, isDateToday } from '@/lib/utils';

interface ReservationItem {
  id: number;
  book?: {
    id: number;
    title: string;
    isbn?: string;
    cover_image?: string;
  };
  book_title?: string;
  book_cover?: string;
  book_isbn?: string;
  copy?: {
    id?: number;
    barcode: string;
    shelf_location?: string;
  };
  copy_barcode?: string;
  shelf_location?: string;
  user?: {
    id: number;
    full_name: string;
    card_code: string;
    role?: string;
    department?: string;
    avatar?: string;
  };
  patron_name?: string;
  patron_card_code?: string;
  patron_role?: string;
  patron_avatar?: string;
  status: 'ready' | 'pending' | 'fulfilled' | 'expired' | 'cancelled';
  status_display: string;
  queue_position?: number;
  created_at: string;
  ready_at?: string;
  hold_expires_at?: string;
  is_placed_at_desk?: boolean;
  desk_placed_at?: string;
}

export const AdminReservationsPage: React.FC = () => {
  const [reservations, setReservations] = useState<ReservationItem[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('ready');
  const [roleFilter, setRoleFilter] = useState<string>('');
  const [search, setSearch] = useState<string>('');
  const [appliedSearch, setAppliedSearch] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(5);
  const [totalRecords, setTotalRecords] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [counts, setCounts] = useState<{ [key: string]: number }>({
    all: 0,
    ready: 0,
    pending: 0,
    fulfilled: 0,
    expired: 0,
  });
  const [dateFilter, setDateFilter] = useState<{ preset: DatePreset; customDate?: string }>({
    preset: 'all',
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [advancingId, setAdvancingId] = useState<number | null>(null);

  // Checkout & Cancel reservation states
  const [checkoutTarget, setCheckoutTarget] = useState<ReservationItem | null>(null);
  const [cancelTarget, setCancelTarget] = useState<ReservationItem | null>(null);
  const [isActionLoading, setIsActionLoading] = useState<boolean>(false);

  // Barcode detail modal
  const [barcodeModalItem, setBarcodeModalItem] = useState<ReservationItem | null>(null);
  const [isExpiring, setIsExpiring] = useState<boolean>(false);
  const [confirmingDeskId, setConfirmingDeskId] = useState<number | null>(null);

  const handleConfirmDesk = async (reservationId: number) => {
    try {
      setConfirmingDeskId(reservationId);
      const res = await api.post(`/reservations/${reservationId}/confirm-desk`);
      toast.success(res.data?.detail || 'Đã xác nhận sách đã có tại quầy! Bắt đầu tính thời hạn giữ sách 3 ngày.');
      fetchReservations(true);
      broadcastRealtimeSync('reservations');
      broadcastRealtimeSync('notifications');
      broadcastRealtimeSync('dashboard');
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Lỗi khi xác nhận đem sách ra quầy.');
    } finally {
      setConfirmingDeskId(null);
    }
  };

  const handleExpireStale = async () => {
    try {
      setIsExpiring(true);
      const res = await api.post('/reservations/expire-stale');
      toast.success(res.data?.detail || 'Đã quét và xử lý thành công.');
      fetchReservations();
      broadcastRealtimeSync('reservations');
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Lỗi khi quét xử lý chờ nhận sách quá hạn.');
    } finally {
      setIsExpiring(false);
    }
  };

  const fetchReservations = useCallback(async (isBackground = false) => {
    try {
      if (!isBackground) setIsLoading(true);
      let url = `/reservations/all?page=${page}&page_size=${pageSize}`;
      if (statusFilter) url += `&status=${statusFilter}`;
      if (roleFilter) url += `&role=${roleFilter}`;
      if (dateFilter.preset !== 'all') url += `&date_preset=${dateFilter.preset}`;
      if (dateFilter.customDate) url += `&date=${dateFilter.customDate}`;
      if (appliedSearch.trim()) url += `&search=${encodeURIComponent(appliedSearch.trim())}`;

      const res = await api.get(url);
      setReservations(res.data?.data || []);
      setTotalRecords(res.data?.meta?.total || 0);
      setTotalPages(res.data?.meta?.total_pages || 1);
      if (res.data?.counts) {
        setCounts(res.data.counts);
      }
    } catch (err) {
      if (!isBackground) {
        console.error('Failed to fetch admin reservations', err);
      }
    } finally {
      setIsLoading(false);
    }
  }, [page, pageSize, statusFilter, roleFilter, dateFilter, appliedSearch]);

  useEffect(() => {
    fetchReservations();
  }, [fetchReservations]);

  const handleDateFilterChange = (newVal: { preset: DatePreset; customDate?: string }) => {
    setDateFilter(newVal);
    setPage(1);
  };

  // Realtime synchronization: updates live when holds/reservations change
  useRealtimeSync('reservations', () => {
    fetchReservations(true);
  }, 5000);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedSearch(search);
    setPage(1);
  };

  const handleClearSearch = () => {
    setSearch('');
    setAppliedSearch('');
    setPage(1);
  };

  const handleAdvance = async (resId: number) => {
    try {
      setAdvancingId(resId);
      await api.post(`/reservations/${resId}/advance`);
      toast.success('Đã ưu tiên chuyển yêu cầu lên vị trí #1 hàng chờ.');
      fetchReservations(true);
      broadcastRealtimeSync('reservations');
      broadcastRealtimeSync('notifications');
      broadcastRealtimeSync('dashboard');
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Không thể điều chỉnh vị trí hàng chờ.');
    } finally {
      setAdvancingId(null);
    }
  };

  const handleConfirmCheckout = async () => {
    if (!checkoutTarget) return;
    const barcode = checkoutTarget.copy?.barcode || checkoutTarget.copy_barcode;
    if (!barcode) {
      toast.error('Yêu cầu chờ nhận sách này chưa có mã vạch bản sao để xuất mượn.');
      return;
    }

    try {
      setIsActionLoading(true);
      await api.post('/loans/from-reservation', {
        reservation_id: checkoutTarget.id,
        barcode: barcode.trim(),
      });
      const patronName = checkoutTarget.user?.full_name || checkoutTarget.patron_name || 'bạn đọc';
      const bookTitle = checkoutTarget.book?.title || checkoutTarget.book_title || 'sách';
      toast.success(`Đã xuất mượn thành công sách "${bookTitle}" cho ${patronName}!`);
      setCheckoutTarget(null);
      fetchReservations(true);
      broadcastRealtimeSync('loans');
      broadcastRealtimeSync('reservations');
      broadcastRealtimeSync('books');
      broadcastRealtimeSync('notifications');
      broadcastRealtimeSync('dashboard');
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Không thể xuất mượn từ yêu cầu chờ nhận sách này.');
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleConfirmCancel = async () => {
    if (!cancelTarget) return;
    try {
      setIsActionLoading(true);
      await api.delete(`/reservations/${cancelTarget.id}`);
      toast.success('Đã hủy yêu cầu chờ nhận sách. Bản sao đã được chuyển cho bạn đọc tiếp theo (nếu có)!');
      setCancelTarget(null);
      fetchReservations(true);
      broadcastRealtimeSync('reservations');
      broadcastRealtimeSync('notifications');
      broadcastRealtimeSync('dashboard');
    } catch (err: any) {
      toast.error(err.response?.data?.detail || 'Không thể hủy yêu cầu mượn sách.');
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleCopyBarcode = (barcode: string) => {
    navigator.clipboard.writeText(barcode);
    toast.success(`Đã sao chép mã vạch: ${barcode}`);
  };

  const cleanPatronName = (name: string) => {
    return name.replace(/\s*\([^)]*\)\s*$/, '').trim();
  };

  const getRoleBadge = (role?: string) => {
    const r = (role || '').toLowerCase();
    if (r.includes('lecturer') || r.includes('giảng') || r.includes('teacher')) {
      return { label: 'Giảng viên', className: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    }
    if (r.includes('admin') || r.includes('quản') || r.includes('librarian') || r.includes('thủ thư')) {
      return { label: 'Quản trị viên', className: 'bg-purple-50 text-purple-700 border-purple-200' };
    }
    return { label: 'Sinh viên', className: 'bg-blue-50 text-blue-700 border-blue-200' };
  };

  return (
    <div className="space-y-5 pb-12 animate-page-enter">
      {/* Hero Header */}
      <div className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center space-x-3.5">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-brand flex items-center justify-center shrink-0 shadow-2xs">
            <BookmarkCheck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#008B8B] tracking-tight flex items-center">
              <span className="text-orange-500 font-bold mr-2 select-none">&gt;</span>
              <span>Hàng chờ Đặt trước sách</span>
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Theo dõi sách đang giữ tại quầy (quy định 3 ngày), tiến độ chuẩn bị sách ra quầy và điều phối thứ tự hàng chờ của bạn đọc
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <button
            onClick={handleExpireStale}
            disabled={isExpiring || isLoading}
            className="text-xs h-9 px-3.5 border border-amber-300 text-amber-800 hover:bg-amber-100/70 rounded-xl bg-amber-50/70 transition-colors inline-flex items-center gap-1.5 shadow-2xs font-semibold cursor-pointer disabled:opacity-50 shrink-0"
            title="Tự động hủy các yêu cầu chờ nhận sách quá hạn 3 ngày và chuyển tiếp bản sao cho bạn đọc kế tiếp"
          >
            <Clock className={cn('w-3.5 h-3.5 text-amber-600', isExpiring && 'animate-spin')} />
            <span>Quét hết hạn (3 ngày)</span>
          </button>
          <button
            onClick={() => fetchReservations()}
            disabled={isLoading}
            className="text-xs h-9 px-3.5 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-xl bg-white transition-colors inline-flex items-center gap-1.5 shadow-2xs disabled:opacity-50 font-medium"
            title="Tải lại dữ liệu"
          >
            <RotateCw className={cn('w-3.5 h-3.5 text-gray-500', isLoading && 'animate-spin')} />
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
                  key: 'ready',
                  label: 'Chờ nhận tại quầy',
                  icon: Clock,
                  activeCls: 'bg-teal-50 text-teal-800 border-teal-300 shadow-2xs font-bold',
                  inactiveCls: 'bg-teal-50/50 text-teal-700 border-teal-200/80 hover:bg-teal-100/70',
                  iconCls: 'text-teal-600',
                },
                {
                  key: 'pending',
                  label: 'Hàng chờ đặt trước',
                  icon: AlertCircle,
                  activeCls: 'bg-amber-50 text-amber-800 border-amber-300 shadow-2xs font-bold',
                  inactiveCls: 'bg-amber-50/60 text-amber-700 border-amber-200/80 hover:bg-amber-100/70',
                  iconCls: 'text-amber-600',
                },
                {
                  key: 'fulfilled',
                  label: 'Đã nhận sách',
                  icon: CheckCircle2,
                  activeCls: 'bg-emerald-50 text-emerald-800 border-emerald-300 shadow-2xs font-bold',
                  inactiveCls: 'bg-emerald-50/60 text-emerald-700 border-emerald-200/80 hover:bg-emerald-100/70',
                  iconCls: 'text-emerald-600',
                },
                {
                  key: 'expired',
                  label: 'Hết hạn nhận',
                  icon: XCircle,
                  activeCls: 'bg-red-50 text-red-700 border-red-300 shadow-2xs font-bold',
                  inactiveCls: 'bg-red-50/60 text-red-600 border-red-200/80 hover:bg-red-100/70',
                  iconCls: 'text-red-600',
                },
                {
                  key: '',
                  label: 'Tất cả',
                  icon: Layers,
                  activeCls: 'bg-slate-100 text-slate-800 border-slate-300 shadow-2xs font-bold',
                  inactiveCls: 'bg-slate-50/70 text-slate-600 border-slate-200/80 hover:bg-slate-100/80',
                  iconCls: 'text-slate-500',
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
                    <span>{tab.label} ({counts[tab.key || 'all'] ?? 0})</span>
                  </button>
                );
              })}
            </div>

            {/* Date Filter */}
            <DateFilter value={dateFilter} onChange={handleDateFilterChange} />
          </div>

          {/* Search Controls & Pagination Limit */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2 flex-1">
              <form onSubmit={handleSearchSubmit} className="relative flex-1 min-w-[240px] max-w-md flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <Input
                  placeholder="Tìm theo mã thẻ, bạn đọc, tên tài liệu, mã vạch..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 pr-8 w-full text-xs h-9 rounded-xl border-gray-200 focus:border-brand bg-white"
                />
                {search && (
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

            {/* Role Filter Pills */}
            <div className="inline-flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg border border-slate-200 shrink-0">
              {[
                { key: '', label: 'Tất cả bạn đọc' },
                { key: 'student', label: 'Sinh viên' },
                { key: 'lecturer', label: 'Giảng viên' },
              ].map((rf) => (
                <button
                  key={rf.key}
                  type="button"
                  onClick={() => {
                    setRoleFilter(rf.key);
                    setPage(1);
                  }}
                  className={cn(
                    'px-2.5 py-1 text-xs rounded-md font-semibold transition-all cursor-pointer whitespace-nowrap select-none',
                    roleFilter === rf.key
                      ? 'bg-white text-brand shadow-2xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  )}
                >
                  {rf.label}
                </button>
              ))}
            </div>
            </div>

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
      {isLoading ? (
        <div className="p-16 text-center text-xs text-gray-500 bg-white border border-gray-200/80 rounded-2xl shadow-xs space-y-2">
          <RotateCw className="w-6 h-6 animate-spin text-brand mx-auto mb-2" />
          <p className="font-semibold text-gray-700">Đang tải danh sách mượn sách...</p>
          <p className="text-[11px] text-gray-400">Đang đồng bộ tình trạng chờ nhận sách tại quầy</p>
        </div>
      ) : reservations.length === 0 ? (
        <EmptyState
          title="Không có yêu cầu mượn sách nào"
          description={appliedSearch ? `Không có bản ghi nào khớp với từ khóa "${appliedSearch}".` : 'Hiện không có yêu cầu mượn sách nào trong mục này.'}
        />
      ) : (
        <Card className="shadow-xs border-gray-200/80">
          <div className="overflow-x-auto min-h-[320px]">
            <Table containerClassName="border-0 shadow-none rounded-none">
              <TableHeader>
                <TableRow className="bg-slate-50/90 text-slate-500 text-[11px] font-semibold uppercase tracking-wider border-b border-gray-200">
                  <TableHead className="w-28 pl-4 whitespace-nowrap">Mã</TableHead>
                  <TableHead className="min-w-[190px] whitespace-nowrap">Bạn đọc</TableHead>
                  <TableHead className="min-w-[240px]">Tài liệu &amp; Vị trí kệ</TableHead>
                  <TableHead className="min-w-[210px] text-center whitespace-nowrap">Bản sao / Mã vạch</TableHead>
                  <TableHead className="min-w-[190px] text-center whitespace-nowrap">Trạng thái &amp; Hạn giữ</TableHead>
                  <TableHead className="w-32 text-center pr-4 whitespace-nowrap">Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reservations.map((r, index) => {
                  const bookTitle = r.book?.title || r.book_title || 'Tài liệu Thư viện';
                  const rawPatronName = r.user?.full_name || r.patron_name || 'Bạn đọc UTH';
                  const patronName = cleanPatronName(rawPatronName);
                  const patronCard = r.user?.card_code || r.patron_card_code || '—';
                  const patronRole = r.user?.role || r.patron_role || 'student';
                  const roleBadge = getRoleBadge(patronRole);
                  const firstChar = patronName.trim().charAt(0).toUpperCase() || 'U';
                  const copyBarcode = r.copy?.barcode || r.copy_barcode;
                  const shelfLoc = r.copy?.shelf_location || r.shelf_location;

                  return (
                    <TableRow key={r.id} className="hover:bg-teal-50/20 transition-colors border-b border-gray-100">
                      {/* ID & Date: Keep straight on 1 row */}
                      <TableCell className="pl-4 py-3.5 whitespace-nowrap">
                        <div className="flex items-center gap-1.5 whitespace-nowrap">
                          <span className="font-mono text-xs font-semibold text-slate-700">#{r.id}</span>
                          {isDateToday(r.created_at) ? (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-teal-50 text-teal-700 border border-teal-200/90 whitespace-nowrap shrink-0">
                              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
                              Hôm nay
                            </span>
                          ) : (
                            <span className="text-[10.5px] text-slate-400 whitespace-nowrap">
                              {formatDateVN(r.created_at)}
                            </span>
                          )}
                        </div>
                      </TableCell>

                      {/* Patron: Clean avatar + name + role */}
                      <TableCell className="py-3.5 whitespace-nowrap min-w-[190px]">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-full bg-teal-50 text-brand font-semibold text-xs flex items-center justify-center shrink-0 border border-teal-200/70 overflow-hidden shadow-2xs">
                            {(r.patron_avatar || r.user?.avatar) ? (
                              <img
                                src={r.patron_avatar || r.user?.avatar}
                                alt={patronName}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  (e.currentTarget as HTMLElement).style.display = 'none';
                                }}
                              />
                            ) : null}
                            <span className={(r.patron_avatar || r.user?.avatar) ? 'hidden' : ''}>{firstChar}</span>
                          </div>
                          <div className="min-w-0 flex-1 whitespace-nowrap">
                            <p className="font-semibold text-slate-800 text-xs sm:text-[13px] truncate leading-snug whitespace-nowrap" title={patronName}>
                              {patronName}
                            </p>
                            <div className="flex items-center gap-1.5 mt-0.5 whitespace-nowrap">
                              <span className="font-mono text-[11px] text-slate-500 font-medium whitespace-nowrap shrink-0">
                                {patronCard}
                              </span>
                              <span className={cn('px-1.5 py-0.5 rounded text-[10px] font-semibold border select-none whitespace-nowrap shrink-0', roleBadge.className)}>
                                {roleBadge.label}
                              </span>
                            </div>
                          </div>
                        </div>
                      </TableCell>

                      {/* Book & Shelf Location */}
                      <TableCell className="py-3.5 min-w-[220px] max-w-sm">
                        <div className="flex items-start gap-2.5">
                          <div className="w-9 h-12 rounded bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center shadow-2xs relative mt-0.5">
                            {(r.book_cover || r.book?.cover_image) ? (
                              <img
                                src={r.book_cover || r.book?.cover_image}
                                alt={bookTitle}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  const target = e.currentTarget;
                                  target.onerror = null;
                                  target.style.display = 'none';
                                  const fallback = target.parentElement?.querySelector('.book-fallback-icon');
                                  if (fallback) fallback.classList.remove('hidden');
                                }}
                              />
                            ) : null}
                            <div className={cn('book-fallback-icon flex items-center justify-center', (r.book_cover || r.book?.cover_image) ? 'hidden' : '')}>
                              <BookOpen className="w-3.5 h-3.5 text-slate-300" />
                            </div>
                          </div>

                          <div className="min-w-0 flex-1 space-y-0.5">
                            {r.book?.id ? (
                              <Link
                                to={`/books/${r.book.id}`}
                                className="font-semibold text-slate-800 hover:text-brand transition-colors text-xs sm:text-[13px] line-clamp-1 leading-snug block"
                                title={bookTitle}
                              >
                                {bookTitle}
                              </Link>
                            ) : (
                              <p className="font-semibold text-slate-800 text-xs sm:text-[13px] line-clamp-1 leading-snug" title={bookTitle}>
                                {bookTitle}
                              </p>
                            )}

                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px]">
                              {(r.book_isbn || r.book?.isbn) && (
                                <span className="font-mono text-slate-400 whitespace-nowrap">
                                  ISBN: {r.book_isbn || r.book?.isbn}
                                </span>
                              )}
                              {shelfLoc && (
                                <span className="inline-flex items-center gap-0.5 text-teal-700 font-semibold whitespace-nowrap">
                                  <MapPin className="w-3 h-3 text-teal-600 shrink-0" />
                                  <span>{shelfLoc}</span>
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </TableCell>

                      {/* Barcode: Monospace chip + eye trigger - Guaranteed 1 straight line */}
                      <TableCell className="py-3.5 text-center min-w-[210px] whitespace-nowrap">
                        {copyBarcode ? (
                          <div className="inline-flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200/90 rounded-lg px-3 py-1 transition-colors shadow-2xs whitespace-nowrap shrink-0">
                            <BarcodeIcon className="w-3.5 h-3.5 text-brand shrink-0" />
                            <span className="font-mono text-xs font-semibold text-slate-700 tracking-normal whitespace-nowrap select-all break-keep">
                              {copyBarcode}
                            </span>
                            <button
                              onClick={() => setBarcodeModalItem(r)}
                              className="text-slate-400 hover:text-brand transition-colors p-0.5 rounded cursor-pointer ml-0.5 shrink-0"
                              title="Xem tem nhãn mã vạch Code128"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <span className="text-gray-400 text-xs italic whitespace-nowrap">Chờ xếp bản</span>
                        )}
                      </TableCell>

                      {/* Status & Deadline (Merged column, eliminating redundancy) */}
                      <TableCell className="py-3.5 text-center min-w-[190px] whitespace-nowrap">
                        {r.status === 'ready' ? (
                          <div className="flex flex-col items-center justify-center gap-1 whitespace-nowrap">
                            {r.is_placed_at_desk ? (
                              <>
                                <Badge variant="ready" size="sm" hasDot className="bg-emerald-50 text-emerald-800 border-emerald-300 shadow-2xs font-bold whitespace-nowrap">
                                  Đã sẵn sàng tại quầy
                                </Badge>
                                <span className="text-[11px] font-semibold text-rose-600 inline-flex items-center justify-center gap-1 whitespace-nowrap">
                                  <Clock className="w-3 h-3 text-rose-500 shrink-0" />
                                  <span>Hạn: {r.hold_expires_at ? formatDateVN(r.hold_expires_at) : '3 ngày'}</span>
                                </span>
                              </>
                            ) : (
                              <>
                                <Badge variant="pending" size="sm" hasDot className="bg-amber-50 text-amber-800 border-amber-300 shadow-2xs font-bold whitespace-nowrap">
                                  Chờ chuyển ra quầy
                                </Badge>
                                <span className="text-[10.5px] text-slate-400 inline-block font-medium whitespace-nowrap">
                                  Chưa tính hạn 3 ngày
                                </span>
                              </>
                            )}
                          </div>
                        ) : r.status === 'pending' ? (
                          <div className="flex flex-col items-center justify-center gap-1 whitespace-nowrap">
                            <Badge variant="neutral" size="sm" className="bg-amber-50 text-amber-800 border-amber-200 shadow-2xs font-bold whitespace-nowrap">
                              Hàng chờ #{r.queue_position || 1}
                            </Badge>
                            <span className="text-[10.5px] text-slate-400 inline-block whitespace-nowrap">Đang đợi hoàn trả</span>
                          </div>
                        ) : r.status === 'fulfilled' ? (
                          <div className="inline-flex items-center justify-center whitespace-nowrap">
                            <Badge variant="fulfilled" size="sm" hasDot className="whitespace-nowrap">
                              Đã nhận sách
                            </Badge>
                          </div>
                        ) : r.status === 'expired' ? (
                          <div className="flex flex-col items-center justify-center gap-1 whitespace-nowrap">
                            <Badge variant="expired" size="sm" className="whitespace-nowrap">
                              Hết hạn nhận
                            </Badge>
                            <span className="text-[10.5px] text-rose-500 inline-block font-semibold whitespace-nowrap">Quá hạn 3 ngày</span>
                          </div>
                        ) : (
                          <div className="inline-flex items-center justify-center whitespace-nowrap">
                            <Badge variant="cancelled" size="sm" className="whitespace-nowrap">
                              Đã hủy
                            </Badge>
                          </div>
                        )}
                      </TableCell>

                      {/* Actions */}
                      <TableCell className="py-3.5 text-center w-32 pr-4 whitespace-nowrap">
                        {r.status === 'ready' ? (
                          <div className="flex items-center justify-center gap-1.5">
                            {!r.is_placed_at_desk ? (
                              <Button
                                size="xs"
                                variant="primary"
                                onClick={() => handleConfirmDesk(r.id)}
                                disabled={confirmingDeskId === r.id}
                                isLoading={confirmingDeskId === r.id}
                                leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                                className="h-7 px-2.5 text-xs font-semibold shadow-2xs whitespace-nowrap bg-brand hover:bg-brand-dark"
                                title="Xác nhận đã tìm thấy sách và đem ra quầy lưu thông cho sinh viên"
                              >
                                Đã ra quầy
                              </Button>
                            ) : (
                              <Button
                                size="xs"
                                variant="outline"
                                onClick={() => setCheckoutTarget(r)}
                                leftIcon={<BookOpen className="w-3.5 h-3.5 text-brand" />}
                                className="h-7 px-2.5 text-xs font-semibold border-brand text-brand hover:bg-teal-50 shadow-2xs whitespace-nowrap"
                                title="Thực hiện quét phát sách mượn cho bạn đọc"
                              >
                                Phát sách
                              </Button>
                            )}

                            <ActionMenu
                              title={`Thao tác #${r.id}`}
                              statusDot="success"
                              isNearBottom={index >= reservations.length - 2 && reservations.length > 2}
                              items={[
                                ...(!r.is_placed_at_desk ? [{
                                  label: 'Xác nhận đã để tại quầy',
                                  icon: <CheckCircle2 className="w-3.5 h-3.5 text-brand" />,
                                  variant: 'primary' as const,
                                  disabled: confirmingDeskId === r.id,
                                  onClick: () => handleConfirmDesk(r.id),
                                }] : []),
                                {
                                  label: 'Phát sách cho bạn đọc',
                                  icon: <BookOpen className="w-3.5 h-3.5" />,
                                  variant: 'primary' as const,
                                  onClick: () => setCheckoutTarget(r),
                                },
                                ...(copyBarcode ? [{
                                  label: 'Xem tem nhãn mã vạch',
                                  icon: <BarcodeIcon className="w-3.5 h-3.5" />,
                                  variant: 'default' as const,
                                  onClick: () => setBarcodeModalItem(r),
                                }] : []),
                                {
                                  label: 'Hủy yêu cầu đặt trước',
                                  icon: <XCircle className="w-3.5 h-3.5 text-rose-500" />,
                                  variant: 'danger' as const,
                                  isDividerBefore: true,
                                  onClick: () => setCancelTarget(r),
                                },
                              ]}
                            />
                          </div>
                        ) : r.status === 'pending' ? (
                          <div className="flex items-center justify-center gap-1.5">
                            <Button
                              size="xs"
                              variant="outline"
                              onClick={() => handleAdvance(r.id)}
                              disabled={advancingId === r.id}
                              isLoading={advancingId === r.id}
                              leftIcon={<ArrowUpCircle className="w-3.5 h-3.5 text-amber-600" />}
                              className="h-7 px-2.5 text-xs font-semibold border-amber-300 text-amber-700 hover:bg-amber-50 shadow-2xs whitespace-nowrap"
                            >
                              Ưu tiên #1
                            </Button>

                            <ActionMenu
                              title={`Thao tác #${r.id}`}
                              statusDot="warning"
                              isNearBottom={index >= reservations.length - 2 && reservations.length > 2}
                              items={[
                                {
                                  label: 'Ưu tiên lên vị trí #1',
                                  icon: <ArrowUpCircle className="w-3.5 h-3.5" />,
                                  variant: 'primary' as const,
                                  disabled: advancingId === r.id,
                                  onClick: () => handleAdvance(r.id),
                                },
                                {
                                  label: 'Hủy hàng chờ đặt trước',
                                  icon: <XCircle className="w-3.5 h-3.5 text-rose-500" />,
                                  variant: 'danger' as const,
                                  isDividerBefore: true,
                                  onClick: () => setCancelTarget(r),
                                },
                              ]}
                            />
                          </div>
                        ) : (
                          <div className="flex items-center justify-center">
                            <span className="text-gray-300 select-none font-bold">—</span>
                          </div>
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
              Hiển thị trang <strong>{page}</strong> / <strong>{totalPages}</strong> (Tổng <strong>{totalRecords}</strong> yêu cầu mượn sách, giới hạn <strong>{pageSize}</strong>/trang)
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

      {/* Barcode Detail Modal */}
      <Modal
        isOpen={Boolean(barcodeModalItem)}
        onClose={() => setBarcodeModalItem(null)}
        title="Tem nhãn Mã vạch Bản sao Sách UTH"
        description="Mã vạch chuẩn Code128 phục vụ nhận sách mượn sách tại Quầy lưu thông"
        size="md"
      >
        {barcodeModalItem && (
          <>
            <ModalBody className="p-5">
              <div
                id="barcode-print-modal-area"
                className="p-4 bg-white border-2 border-dashed border-gray-300 rounded-xl space-y-3 text-center shadow-2xs"
              >
                <div className="flex items-center justify-center space-x-2 border-b border-gray-200 pb-2">
                  <img src="/uth-logo.png" alt="UTH Logo" className="h-5 object-contain" />
                  <span className="text-[11px] uppercase font-semibold text-brand tracking-wide">
                    Thư viện ĐH Giao thông vận tải TP.HCM
                  </span>
                </div>

                <div className="py-2 flex justify-center overflow-hidden">
                  <Barcode
                    value={barcodeModalItem.copy?.barcode || barcodeModalItem.copy_barcode || ''}
                    height={55}
                    barWidth={1.6}
                    showText={true}
                    className="w-full max-w-full"
                  />
                </div>

                <div className="border-t border-gray-200 pt-2.5 text-left space-y-1.5 text-xs">
                  <p className="font-semibold text-gray-800 truncate" title={barcodeModalItem.book?.title || barcodeModalItem.book_title}>
                    {barcodeModalItem.book?.title || barcodeModalItem.book_title}
                  </p>
                  <div className="text-[11px] text-gray-500 space-y-0.5">
                    <p className="flex justify-between">
                      <span>Vị trí giữ: <strong className="text-gray-700">{barcodeModalItem.copy?.shelf_location || barcodeModalItem.shelf_location || 'Quầy lưu thông A'}</strong></span>
                      <span className="font-mono text-brand font-bold">{barcodeModalItem.copy?.barcode || barcodeModalItem.copy_barcode}</span>
                    </p>
                    <p className="flex justify-between">
                      <span>Bạn đọc đặt: <strong className="text-gray-700">{barcodeModalItem.user?.full_name || barcodeModalItem.patron_name}</strong></span>
                      <span>Hạn nhận: <strong className="text-red-600">{barcodeModalItem.hold_expires_at ? formatDateVN(barcodeModalItem.hold_expires_at) : '3 ngày'}</strong></span>
                    </p>
                  </div>
                </div>
              </div>
            </ModalBody>

            <ModalFooter>
              <button
                onClick={() => handleCopyBarcode(barcodeModalItem.copy?.barcode || barcodeModalItem.copy_barcode || '')}
                className="h-8 px-3 text-xs font-medium rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors inline-flex items-center shadow-2xs"
              >
                <Copy className="w-3.5 h-3.5 mr-1.5 text-gray-500" />
                Sao chép mã
              </button>
              <button
                onClick={() => setBarcodeModalItem(null)}
                className="h-8 px-3.5 text-xs font-medium rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors inline-flex items-center shadow-2xs"
              >
                Đóng
              </button>
            </ModalFooter>
          </>
        )}
      </Modal>

      {/* Confirm Checkout Dialog */}
      <ConfirmDialog
        isOpen={Boolean(checkoutTarget)}
        title="Xác nhận phát sách chờ nhận sách"
        message={
          checkoutTarget
            ? `Bạn có muốn hoàn tất thủ tục xuất mượn sách "${checkoutTarget.book?.title || checkoutTarget.book_title}" (Mã vạch: ${checkoutTarget.copy?.barcode || checkoutTarget.copy_barcode}) cho bạn đọc ${checkoutTarget.user?.full_name || checkoutTarget.patron_name} (${checkoutTarget.user?.card_code || checkoutTarget.patron_card_code})?`
            : ''
        }
        confirmText="Xác nhận phát sách"
        cancelText="Đóng"
        variant="primary"
        isLoading={isActionLoading}
        onConfirm={handleConfirmCheckout}
        onClose={() => setCheckoutTarget(null)}
      />

      {/* Confirm Cancel Dialog */}
      <ConfirmDialog
        isOpen={Boolean(cancelTarget)}
        title="Xác nhận hủy yêu cầu chờ nhận sách / mượn sách"
        message={
          cancelTarget
            ? `Hủy yêu cầu #${cancelTarget.id} của bạn đọc ${cancelTarget.user?.full_name || cancelTarget.patron_name}? Sách sẽ tự động được chuyển cho bạn đọc tiếp theo trong hàng chờ (nếu có) hoặc trả về kệ sẵn sàng.`
            : ''
        }
        confirmText="Xác nhận hủy"
        cancelText="Không"
        variant="danger"
        isLoading={isActionLoading}
        onConfirm={handleConfirmCancel}
        onClose={() => setCancelTarget(null)}
      />
    </div>
  );
};
