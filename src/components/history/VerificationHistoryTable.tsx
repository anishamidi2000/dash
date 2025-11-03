"use client";

import React, { useMemo, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Badge from "@/components/ui/badge/Badge";
import { Download, Eye, Trash2, FileText, Search, Filter, ArrowUpDown } from "lucide-react";

/**
 * Practical Verification History table
 * - Search, filter (status), sorting (toggle asc/desc), pagination
 * - View modal (details)
 * - Delete row (local)
 * - Download single run CSV (generates small CSV from row)
 *
 * Replace `mockData` with your API fetch when ready.
 */

// ------------------------- Types -------------------------
type Status = "Completed" | "In Progress" | "Failed";

type HistoryRow = {
  id: string;
  name: string;
  total: number;
  validPct: number;
  riskyPct: number;
  bouncedPct: number;
  date: string; // ISO or YYYY-MM-DD
  status: Status;
  source?: string;
  duration?: string;
};

// ------------------------- Mock data -------------------------
const mockData: HistoryRow[] = [
  {
    id: "h-001",
    name: "subscribers_list.csv",
    total: 5000,
    validPct: 94,
    riskyPct: 3,
    bouncedPct: 1.7,
    date: "2025-10-19",
    status: "Completed",
    source: "CSV Upload",
    duration: "2m 34s",
  },
  {
    id: "h-002",
    name: "campaign_A.csv",
    total: 3200,
    validPct: 91,
    riskyPct: 4,
    bouncedPct: 2.5,
    date: "2025-10-15",
    status: "Completed",
    source: "Manual Paste",
    duration: "1m 50s",
  },
  {
    id: "h-003",
    name: "newsletter_oct.csv",
    total: 1200,
    validPct: 86,
    riskyPct: 8,
    bouncedPct: 6,
    date: "2025-09-30",
    status: "Failed",
    source: "API",
    duration: "—",
  },
  {
    id: "h-004",
    name: "test_data.csv",
    total: 2400,
    validPct: 78,
    riskyPct: 10,
    bouncedPct: 11,
    date: "2025-10-12",
    status: "In Progress",
    source: "API",
    duration: "—",
  },
];

// ------------------------- Helpers -------------------------
const formatDate = (iso: string) => {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString();
  } catch {
    return iso;
  }
};

const downloadCSV = (row: HistoryRow) => {
  // generate a tiny CSV describing the run (placeholder)
  const headers = ["name", "total", "validPct", "riskyPct", "bouncedPct", "date", "status"];
  const values = [
    row.name,
    String(row.total),
    String(row.validPct),
    String(row.riskyPct),
    String(row.bouncedPct),
    row.date,
    row.status,
  ];
  const csv = [headers.join(","), values.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${row.name || "verification-run"}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};

// mapping for progress bar colors (tailwind classes)
const pctColorClass = (key: "validPct" | "riskyPct" | "bouncedPct") => {
  if (key === "validPct") return "bg-emerald-500 text-emerald-600";
  if (key === "riskyPct") return "bg-amber-500 text-amber-500";
  return "bg-rose-500 text-rose-500";
};

// ------------------------- Component -------------------------
export default function VerificationHistoryTable() {
  // data state (local, so delete affects only UI until you hook to DB)
  const [data, setData] = useState<HistoryRow[]>(() => mockData.slice());
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"All" | Status | "All">("All");
  const [sortKey, setSortKey] = useState<keyof HistoryRow | null>("date");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const pageSize = 8;
  const [selected, setSelected] = useState<HistoryRow | null>(null);

  // derived: filtered + searched + sorted
  const processed = useMemo(() => {
    let items = data.slice();

    // filter
    if (filter !== "All") {
      items = items.filter((r) => r.status === filter);
    }

    // search
    if (search.trim()) {
      const s = search.toLowerCase();
      items = items.filter(
        (r) =>
          r.name.toLowerCase().includes(s) ||
          (r.source ?? "").toLowerCase().includes(s)
      );
    }

    // sort
    if (sortKey) {
      items.sort((a, b) => {
        const av = a[sortKey];
        const bv = b[sortKey];
        // date sort
        if (sortKey === "date") {
          return sortDir === "asc"
            ? new Date(String(av)).getTime() - new Date(String(bv)).getTime()
            : new Date(String(bv)).getTime() - new Date(String(av)).getTime();
        }
        // numeric sort
        if (typeof av === "number" && typeof bv === "number") {
          return sortDir === "asc" ? av - bv : bv - av;
        }
        // fallback
        return 0;
      });
    }

    return items;
  }, [data, filter, search, sortKey, sortDir]);

  const pageCount = Math.max(1, Math.ceil(processed.length / pageSize));
  const pageData = processed.slice((page - 1) * pageSize, page * pageSize);

  const avgValid = processed.length
    ? Math.round(processed.reduce((s, r) => s + r.validPct, 0) / processed.length)
    : 0;

  // handlers
  const toggleSort = (key: keyof HistoryRow) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this verification run? This action cannot be undone (local only).")) return;
    setData((prev) => prev.filter((r) => r.id !== id));
    // adjust page if needed
    const newProcessed = processed.filter((r) => r.id !== id);
    const newPageCount = Math.max(1, Math.ceil(newProcessed.length / pageSize));
    if (page > newPageCount) setPage(newPageCount);
  };

  const handleDownload = (row: HistoryRow) => {
    downloadCSV(row);
  };

  const handleView = (row: HistoryRow) => {
    setSelected(row);
  };

  return (
    <div className="space-y-5">
      {/* Header / controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="rounded-md p-3 border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
            <div className="text-sm text-gray-500 dark:text-gray-300">Total Runs</div>
            <div className="text-lg font-semibold text-gray-900 dark:text-white">{data.length}</div>
          </div>

          <div className="rounded-md p-3 border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
            <div className="text-sm text-gray-500 dark:text-gray-300">Avg Valid</div>
            <div className="text-lg font-semibold text-emerald-600">{avgValid}%</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* search */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search filename or source..."
              className="pl-9 pr-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-transparent focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* filter */}
          <div className="relative">
            <Filter className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
            <select
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value as any);
                setPage(1);
              }}
              className="pl-9 pr-6 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-transparent focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="All">All</option>
              <option value="Completed">Completed</option>
              <option value="In Progress">In Progress</option>
              <option value="Failed">Failed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-gray-100 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-900">
        <Table className="min-w-full">
          <TableHeader>
            <TableRow>
              <TableCell
                isHeader
                className="px-5 py-3 text-start text-theme-xs text-gray-500 dark:text-gray-400 uppercase"
              >
                <div className="flex items-center gap-2">
                  <div className="cursor-pointer" onClick={() => toggleSort("name")}>
                    List <ArrowUpDown className="inline w-3 h-3 opacity-50 ml-1" />
                  </div>
                </div>
              </TableCell>

              <TableCell
                isHeader
                className="px-5 py-3 text-start text-theme-xs text-gray-500 dark:text-gray-400 uppercase"
              >
                <div className="cursor-pointer" onClick={() => toggleSort("total")}>
                  Total <ArrowUpDown className="inline w-3 h-3 opacity-50 ml-1" />
                </div>
              </TableCell>

              <TableCell isHeader className="px-5 py-3 text-start text-theme-xs text-gray-500 dark:text-gray-400 uppercase">
                <div className="cursor-pointer" onClick={() => toggleSort("validPct")}>
                  Valid % <ArrowUpDown className="inline w-3 h-3 opacity-50 ml-1" />
                </div>
              </TableCell>

              <TableCell isHeader className="px-5 py-3 text-start text-theme-xs text-gray-500 dark:text-gray-400 uppercase">
                Risky %
              </TableCell>

              <TableCell isHeader className="px-5 py-3 text-start text-theme-xs text-gray-500 dark:text-gray-400 uppercase">
                Bounced %
              </TableCell>

              <TableCell isHeader className="px-5 py-3 text-start text-theme-xs text-gray-500 dark:text-gray-400 uppercase">
                <div className="cursor-pointer" onClick={() => toggleSort("date")}>
                  Date <ArrowUpDown className="inline w-3 h-3 opacity-50 ml-1" />
                </div>
              </TableCell>

              <TableCell isHeader className="px-5 py-3 text-start text-theme-xs text-gray-500 dark:text-gray-400 uppercase">Status</TableCell>

              <TableCell isHeader className="px-5 py-3 text-start text-theme-xs text-gray-500 dark:text-gray-400 uppercase">Actions</TableCell>
            </TableRow>
          </TableHeader>

          <TableBody>
            {pageData.map((row) => (
              <TableRow key={row.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                {/* name */}
                <TableCell className="px-5 py-3 text-sm">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-gray-400" />
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-900 dark:text-white truncate max-w-[280px]">{row.name}</span>
                      <small className="text-xs text-gray-500 dark:text-gray-400">{row.source ?? "—"}</small>
                    </div>
                  </div>
                </TableCell>

                {/* total */}
                <TableCell className="px-5 py-3 text-sm text-gray-600 dark:text-gray-300">
                  {row.total.toLocaleString()}
                </TableCell>

                {/* validPct */}
                <TableCell className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-24 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-2 bg-emerald-500" style={{ width: `${row.validPct}%` }} />
                    </div>
                    <span className="text-sm font-semibold text-emerald-600">{row.validPct}%</span>
                  </div>
                </TableCell>

                {/* riskyPct */}
                <TableCell className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-24 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-2 bg-amber-500" style={{ width: `${row.riskyPct}%` }} />
                    </div>
                    <span className="text-sm font-semibold text-amber-500">{row.riskyPct}%</span>
                  </div>
                </TableCell>

                {/* bouncedPct */}
                <TableCell className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-24 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-2 bg-rose-500" style={{ width: `${row.bouncedPct}%` }} />
                    </div>
                    <span className="text-sm font-semibold text-rose-500">{row.bouncedPct}%</span>
                  </div>
                </TableCell>

                {/* date */}
                <TableCell className="px-5 py-3 text-sm text-gray-500 dark:text-gray-400">
                  {formatDate(row.date)}
                </TableCell>

                {/* status */}
                <TableCell className="px-5 py-3">
                  <Badge
                    size="sm"
                    variant="light"
                    color={row.status === "Completed" ? "success" : row.status === "In Progress" ? "info" : "error"}
                  >
                    {row.status}
                  </Badge>
                </TableCell>

                {/* actions */}
                <TableCell className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      title="View"
                      onClick={() => handleView(row)}
                      className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-white/[0.04]"
                    >
                      <Eye className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                    </button>

                    <button
                      title="Download CSV"
                      onClick={() => handleDownload(row)}
                      className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-white/[0.04]"
                    >
                      <Download className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                    </button>

                    <button
                      title="Delete"
                      onClick={() => handleDelete(row.id)}
                      className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-white/[0.04]"
                    >
                      <Trash2 className="w-4 h-4 text-rose-500" />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}

            {pageData.length === 0 && (
              <TableRow>
                <TableCell className="px-5 py-6 text-center" isHeader={false} colSpan={8 as any}>
                  <div className="text-sm text-gray-500">No history rows found.</div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between gap-4">
        <div className="text-sm text-gray-600 dark:text-gray-300">
          Showing <span className="font-medium">{(page - 1) * pageSize + 1}</span> -
          <span className="font-medium"> {Math.min(page * pageSize, processed.length)}</span> of <span className="font-medium">{processed.length}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            className="px-3 py-1 rounded border disabled:opacity-50"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </button>
          <div className="px-3 py-1 rounded border bg-gray-50 dark:bg-gray-800">
            Page {page} / {pageCount}
          </div>
          <button
            className="px-3 py-1 rounded border disabled:opacity-50"
            disabled={page >= pageCount}
            onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
          >
            Next
          </button>
        </div>
      </div>

      {/* Modal (simple) */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg w-full max-w-lg p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{selected.name}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">{selected.source}</p>
              </div>
              <div>
                <button
                  onClick={() => setSelected(null)}
                  className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-gray-700 dark:text-gray-300">
              <div>
                <div className="text-xs text-gray-500">Total</div>
                <div className="font-medium">{selected.total.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500">Duration</div>
                <div className="font-medium">{selected.duration ?? "—"}</div>
              </div>

              <div>
                <div className="text-xs text-gray-500">Valid</div>
                <div className="font-medium">{selected.validPct}%</div>
              </div>

              <div>
                <div className="text-xs text-gray-500">Risky</div>
                <div className="font-medium">{selected.riskyPct}%</div>
              </div>

              <div>
                <div className="text-xs text-gray-500">Bounced</div>
                <div className="font-medium">{selected.bouncedPct}%</div>
              </div>

              <div>
                <div className="text-xs text-gray-500">Status</div>
                <Badge
                  size="sm"
                  variant="light"
                  color={selected.status === "Completed" ? "success" : selected.status === "In Progress" ? "info" : "error"}
                >
                  {selected.status}
                </Badge>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => {
                  handleDownload(selected);
                }}
                className="px-3 py-2 rounded-md bg-blue-600 text-white"
              >
                Download CSV
              </button>
              <button onClick={() => setSelected(null)} className="px-3 py-2 rounded-md border">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
