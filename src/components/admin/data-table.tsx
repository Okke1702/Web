"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { ArrowDown, ArrowUp, ChevronsUpDown, Inbox } from "lucide-react";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/input";
import { EmptyState } from "@/components/common/states";

export interface Column<T> {
  key: string;
  header: React.ReactNode;
  cell: (row: T) => React.ReactNode;
  sort?: (row: T) => string | number;
  className?: string;
  align?: "left" | "right" | "center";
  hideOnMobile?: boolean;
}

/**
 * Bảng dữ liệu dùng chung cho trang quản trị: sắp xếp, phân trang, chọn nhiều dòng.
 * Trên điện thoại, mỗi dòng hiển thị thành một thẻ (nhãn + giá trị).
 */
export function DataTable<T>({
  rows, columns, rowKey, selectable, bulkActions, onRowClick, pageSize: initial = 10, emptyText, toolbar,
}: {
  rows: T[];
  columns: Column<T>[];
  rowKey: (r: T) => string;
  selectable?: boolean;
  bulkActions?: (selected: string[], clear: () => void) => React.ReactNode;
  onRowClick?: (r: T) => void;
  pageSize?: number;
  emptyText?: string;
  toolbar?: React.ReactNode;
}) {
  const t = useTranslations("admin.table");
  const tc = useTranslations("common");
  const [sort, setSort] = React.useState<{ key: string; dir: 1 | -1 } | null>(null);
  const [page, setPage] = React.useState(1);
  const [size, setSize] = React.useState(initial);
  const [sel, setSel] = React.useState<string[]>([]);

  const sorted = React.useMemo(() => {
    if (!sort) return rows;
    const col = columns.find((c) => c.key === sort.key);
    if (!col?.sort) return rows;
    return [...rows].sort((a, b) => {
      const x = col.sort!(a), y = col.sort!(b);
      return (x < y ? -1 : x > y ? 1 : 0) * sort.dir;
    });
  }, [rows, sort, columns]);
  const pages = Math.max(1, Math.ceil(sorted.length / size));
  const cur = Math.min(page, pages);
  const shown = sorted.slice((cur - 1) * size, cur * size);
  const allOnPage = shown.length > 0 && shown.every((r) => sel.includes(rowKey(r)));
  React.useEffect(() => setPage(1), [rows.length]); // eslint-disable-line react-hooks/set-state-in-effect

  const align = (a?: string) => (a === "right" ? "text-right" : a === "center" ? "text-center" : "text-left");

  return (
    <div className="overflow-hidden rounded-md border border-border bg-surface">
      {toolbar && <div className="flex flex-wrap items-center gap-2 border-b border-border p-3">{toolbar}</div>}
      {selectable && sel.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 border-b border-border bg-primary-soft/50 px-4 py-2 text-small">
          <span className="font-medium text-primary-ink">{t("selected", { count: sel.length })}</span>
          {bulkActions?.(sel, () => setSel([]))}
          <button onClick={() => setSel([])} className="ml-auto text-ink-muted hover:text-ink">{t("clear")}</button>
        </div>
      )}
      {rows.length === 0 ? (
        <EmptyState compact icon={Inbox} title={emptyText ?? t("noMatch")} />
      ) : (
        <>
          <table className="hidden w-full text-small md:table">
            <thead className="bg-surface-muted text-caption text-ink-muted">
              <tr className="border-b border-border">
                {selectable && (
                  <th className="w-10 px-4 py-2.5">
                    <Checkbox aria-label={t("selectAllRows")} checked={allOnPage} onChange={(e) => setSel((s) => (e.target.checked ? [...new Set([...s, ...shown.map(rowKey)])] : s.filter((k) => !shown.some((r) => rowKey(r) === k))))} />
                  </th>
                )}
                {columns.map((c) => (
                  <th key={c.key} className={cn("px-4 py-2.5 font-medium", align(c.align), c.className)} aria-sort={sort?.key === c.key ? (sort.dir === 1 ? "ascending" : "descending") : undefined}>
                    {c.sort ? (
                      <button className={cn("inline-flex items-center gap-1 hover:text-ink", c.align === "right" && "flex-row-reverse")} onClick={() => setSort((s) => (s?.key === c.key ? (s.dir === 1 ? { key: c.key, dir: -1 } : null) : { key: c.key, dir: 1 }))}>
                        {c.header}
                        {sort?.key === c.key ? (sort.dir === 1 ? <ArrowUp className="size-3.5" /> : <ArrowDown className="size-3.5" />) : <ChevronsUpDown className="size-3.5 opacity-50" />}
                      </button>
                    ) : c.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => {
                const k = rowKey(r);
                return (
                  <tr key={k} onClick={onRowClick ? () => onRowClick(r) : undefined} className={cn("border-b border-border last:border-0 transition-colors", onRowClick && "cursor-pointer hover:bg-surface-muted", sel.includes(k) && "bg-primary-soft/30")}>
                    {selectable && (
                      <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                        <Checkbox aria-label={t("selectRow")} checked={sel.includes(k)} onChange={(e) => setSel((s) => (e.target.checked ? [...s, k] : s.filter((x) => x !== k)))} />
                      </td>
                    )}
                    {columns.map((c) => <td key={c.key} className={cn("px-4 py-3", align(c.align), c.className)}>{c.cell(r)}</td>)}
                  </tr>
                );
              })}
            </tbody>
          </table>
          <ul className="divide-y divide-border md:hidden">
            {shown.map((r) => {
              const k = rowKey(r);
              return (
                <li key={k} onClick={onRowClick ? () => onRowClick(r) : undefined} className={cn("flex gap-3 p-4", onRowClick && "cursor-pointer active:bg-surface-muted")}>
                  {selectable && <span onClick={(e) => e.stopPropagation()}><Checkbox aria-label={t("selectRow")} checked={sel.includes(k)} onChange={(e) => setSel((s) => (e.target.checked ? [...s, k] : s.filter((x) => x !== k)))} /></span>}
                  <dl className="grid min-w-0 flex-1 grid-cols-[minmax(0,auto)_minmax(0,1fr)] gap-x-3 gap-y-1.5 text-small">
                    {columns.filter((c) => !c.hideOnMobile).map((c, i) =>
                      i === 0 ? (
                        <dd key={c.key} className="col-span-2 mb-1">{c.cell(r)}</dd>
                      ) : (
                        <React.Fragment key={c.key}>
                          <dt className="text-caption text-ink-subtle">{c.header}</dt>
                          <dd className="text-right">{c.cell(r)}</dd>
                        </React.Fragment>
                      ),
                    )}
                  </dl>
                </li>
              );
            })}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 text-small text-ink-muted">
            <span>{tc("showing", { from: (cur - 1) * size + 1, to: Math.min(cur * size, sorted.length), total: sorted.length })}</span>
            <div className="flex items-center gap-2">
              <label className="hidden items-center gap-2 sm:flex">{t("rowsPerPage")}
                <Select value={size} onChange={(e) => { setSize(+e.target.value); setPage(1); }} className="h-8 w-auto py-0 text-small">
                  {[10, 20, 50].map((n) => <option key={n} value={n}>{n}</option>)}
                </Select>
              </label>
              <Button variant="secondary" size="sm" disabled={cur <= 1} onClick={() => setPage(cur - 1)}>{tc("previous")}</Button>
              <span className="tabular-nums">{tc("page", { page: cur, total: pages })}</span>
              <Button variant="secondary" size="sm" disabled={cur >= pages} onClick={() => setPage(cur + 1)}>{tc("nextPage")}</Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export function SearchInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label={placeholder}
      className="h-9 w-full min-w-48 flex-1 rounded-sm border border-border bg-surface px-3 text-small focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 sm:max-w-xs"
    />
  );
}

export function FilterChips<K extends string>({ value, onChange, options }: { value: K; onChange: (v: K) => void; options: { key: K; label: string; count?: number }[] }) {
  return (
    <div className="scrollbar-none flex gap-1 overflow-x-auto" role="tablist">
      {options.map((o) => (
        <button key={o.key} role="tab" aria-selected={value === o.key} onClick={() => onChange(o.key)} className={cn("h-9 shrink-0 rounded-sm px-3 text-small", value === o.key ? "bg-ink text-bg" : "text-ink-muted hover:bg-surface-sunken")}>
          {o.label}{o.count != null && <span className="ml-1 opacity-70">{o.count}</span>}
        </button>
      ))}
    </div>
  );
}
