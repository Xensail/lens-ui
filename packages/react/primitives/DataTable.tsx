import { useEffect, useState, type ReactNode } from 'react';
import { cx } from '../types';

export interface DataTableColumn<T> {
  key: string;
  header: ReactNode;
  render: (row: T, index: number) => ReactNode;
  align?: 'left' | 'right';
  nowrap?: boolean;
  numeric?: boolean;
}

export interface DataTableShellProps {
  toolbar?: ReactNode;
  footer?: ReactNode;
  dense?: boolean;
  stickyHeader?: boolean;
  ariaLabel?: string;
  children: ReactNode;
}

export function DataTableShell({
  toolbar,
  footer,
  dense = false,
  stickyHeader = false,
  ariaLabel,
  children,
}: DataTableShellProps) {
  return (
    <section
      className={cx('lg-dt-card', dense && 'is-dense', stickyHeader && 'has-sticky-head')}
      aria-label={ariaLabel}
    >
      {toolbar && <div className="lg-dt-toolbar">{toolbar}</div>}
      <div className="lg-dt-scroll">{children}</div>
      {footer && <div className="lg-dt-footer">{footer}</div>}
    </section>
  );
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T, index: number) => string;
  onRowClick?: (row: T) => void;
  emptyText?: string;
  toolbar?: ReactNode;
  footer?: ReactNode;
  dense?: boolean;
  pageSize?: number;
  pageSizeOptions?: number[];
  stickyHeader?: boolean;
  ariaLabel?: string;
}

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  onRowClick,
  emptyText = 'No records in current range',
  toolbar,
  footer,
  dense = false,
  pageSize,
  pageSizeOptions = [20, 50],
  stickyHeader,
  ariaLabel,
}: DataTableProps<T>) {
  const defaultSize = pageSize ?? (rows.length > 30 ? 20 : 0);
  const [size, setSize] = useState<number>(defaultSize);
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    if (pageSize !== undefined) setSize(pageSize);
    else if (rows.length > 30 && size === 0) setSize(20);
  }, [pageSize, rows.length, size]);

  const paginate = size > 0 && rows.length > size;
  const totalPages = paginate ? Math.max(1, Math.ceil(rows.length / size)) : 1;
  const safePage = Math.min(page, totalPages);
  const startIdx = paginate ? (safePage - 1) * size : 0;
  const visibleRows = paginate ? rows.slice(startIdx, startIdx + size) : rows;
  const showPager = size > 0 && rows.length > Math.min(...pageSizeOptions, size);

  const pagerBar = showPager ? (
    <div className="lg-dt-pager" aria-label="Table pagination">
      <span className="lg-tabular">
        {rows.length} items · {startIdx + 1}–{Math.min(rows.length, startIdx + visibleRows.length)}
      </span>
      <div className="lg-dt-pager-controls">
        <div className="lg-dt-size-pills" role="group" aria-label="Rows per page">
          {pageSizeOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              className={cx('lg-dt-size-btn', size === opt && 'is-active')}
              onClick={() => {
                setSize(opt);
                setPage(1);
              }}
            >
              {opt}/page
            </button>
          ))}
        </div>
        {totalPages > 1 && (
          <div className="lg-dt-size-pills">
            <button
              type="button"
              className="lg-dt-nav-btn"
              disabled={safePage <= 1}
              aria-label="Previous page"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              ‹
            </button>
            <span className="lg-tabular">{safePage} / {totalPages}</span>
            <button
              type="button"
              className="lg-dt-nav-btn"
              disabled={safePage >= totalPages}
              aria-label="Next page"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              ›
            </button>
          </div>
        )}
      </div>
    </div>
  ) : null;

  const combinedFooter =
    footer || pagerBar ? (
      <div>
        {footer}
        {pagerBar}
      </div>
    ) : undefined;

  return (
    <DataTableShell
      toolbar={toolbar}
      footer={combinedFooter}
      dense={dense}
      stickyHeader={stickyHeader ?? rows.length > 15}
      ariaLabel={ariaLabel}
    >
      <table className="lg-dt-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={cx(col.align === 'right' && 'is-right', col.nowrap && 'is-nowrap')}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visibleRows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="lg-dt-empty">
                {emptyText}
              </td>
            </tr>
          ) : (
            visibleRows.map((row, idx) => (
              <tr
                key={rowKey(row, startIdx + idx)}
                className={cx(onRowClick && 'is-clickable')}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={cx(
                      col.align === 'right' && 'is-right',
                      col.nowrap && 'is-nowrap',
                      col.numeric && 'is-numeric',
                    )}
                  >
                    {col.render(row, startIdx + idx)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </DataTableShell>
  );
}
