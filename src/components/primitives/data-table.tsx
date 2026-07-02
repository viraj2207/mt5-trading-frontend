import { type ReactNode } from "react";
import { cls } from "@/lib/format";

export function DataTable<T>({
  rows, columns, empty, dense = false, onRowClick,
}: {
  rows: T[];
  columns: { key: string; header: ReactNode; cell: (r: T) => ReactNode; className?: string; headClass?: string }[];
  empty?: ReactNode;
  dense?: boolean;
  onRowClick?: (r: T) => void;
}) {
  if (!rows.length) return <div className="py-12 text-center text-sm text-muted-foreground">{empty || "No data"}</div>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-separate border-spacing-0">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} className={cls("border-b border-border px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wider text-muted-foreground", c.headClass)}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} onClick={() => onRowClick?.(r)} className={cls("ticker-row transition-colors", onRowClick && "cursor-pointer")}>
              {columns.map((c) => (
                <td key={c.key} className={cls("border-b border-border/60 px-3 text-sm", dense ? "py-2" : "py-3", c.className)}>
                  {c.cell(r)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
