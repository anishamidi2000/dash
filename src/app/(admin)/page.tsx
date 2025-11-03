"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  CloudUpload,
  Keyboard,
  Check,
  FileText,
  Loader2,
  Activity,
  Lightbulb,
  Download,
  Trash2,
  ArrowUpCircle,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = ["#22c55e", "#3b82f6", "#f59e0b", "#ef4444"];

export default function EmailVerificationDashboard() {
  const [tab, setTab] = useState<"import" | "paste">("import");
  const [file, setFile] = useState<File | null>(null);
  const [pasteText, setPasteText] = useState("");
  const [verified, setVerified] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Verification state
  const [isVerifying, setIsVerifying] = useState(false);
  const [progress, setProgress] = useState(0); // 0 - 100
  const intervalRef = useRef<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Detect dark mode (client-side)
  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      setIsDark(mq.matches);
      const handler = (e: MediaQueryListEvent) => setIsDark(e.matches);
      try {
        mq.addEventListener("change", handler);
      } catch {
        // Safari fallback
        // @ts-ignore
        mq.addListener(handler);
      }
      return () => {
        try {
          mq.removeEventListener("change", handler);
        } catch {
          // @ts-ignore
          mq.removeListener(handler);
        }
      };
    }
  }, []);

  const ready = tab === "import" ? !!file : pasteText.trim().length > 0;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    setFile(f);
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    const f = e.dataTransfer?.files?.[0] ?? null;
    if (f) setFile(f);
  };

  // Chart data (mock)
  const chartData = verified
    ? [
        { name: "Valid", value: 940 },
        { name: "Risky", value: 30 },
        { name: "Invalid", value: 20 },
        { name: "Bounced", value: 10 },
      ]
    : [
        { name: "Valid", value: 25 },
        { name: "Risky", value: 25 },
        { name: "Invalid", value: 25 },
        { name: "Bounced", value: 25 },
      ];

  const inactiveSliceColor = isDark ? "#d1d5db" : "#e5e7eb";

  const renderLabel = (props: any) => {
    const { cx, cy, midAngle, outerRadius, percent, index, name } = props;
    const RADIAN = Math.PI / 180;
    const radius = outerRadius + 26;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    const labelText = `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`;
    const fillColor = verified ? COLORS[index % COLORS.length] : inactiveSliceColor;

    return (
      <text
        x={x}
        y={y}
        fill={fillColor}
        fontSize={12}
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        style={{ pointerEvents: "none", fontWeight: 600 }}
      >
        {labelText}
      </text>
    );
  };

  const startVerification = () => {
    if (!ready || isVerifying) return;
    setIsVerifying(true);
    setProgress(0);
    setVerified(false);

    let current = 0;
    const start = Date.now();
    intervalRef.current = window.setInterval(() => {
      const elapsed = (Date.now() - start) / 1000;
      const k = 0.9;
      const eased = Math.min(99.5, Math.round((1 - Math.exp(-k * elapsed)) * 100));
      if (eased > current) {
        current = eased;
        setProgress(current);
      }
      if (elapsed > 12) {
        current = 99;
        setProgress(current);
      }
    }, 200);

    const finishDelay = 2500 + Math.floor(Math.random() * 3000);
    window.setTimeout(() => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setProgress(100);
      setTimeout(() => {
        setIsVerifying(false);
        setVerified(true);
      }, 600);
    }, finishDelay);
  };

  const handleDownload = () => {
    if (!verified) return;
    const total = chartData.reduce((s, item) => s + item.value, 0);
    const rows = [
      ["name", "value", "percent"],
      ...chartData.map((r) => [r.name, String(r.value), ((r.value / total) * 100).toFixed(2)]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    const now = new Date();
    const ts = now.toISOString().replace(/[:.]/g, "-");
    a.download = `verification-results-${ts}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pl-3 pr-6 md:pl-8 md:pr-16 py-6 -mt-6 -ml-6">

      {/* HEADER */}
      <div className="max-w-7xl mx-auto mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Start Verifying — Import & Clean ✅
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Upload a CSV/TXT file or paste emails to verify and clean your list efficiently.
        </p>
      </div>

      {/* MAIN UPLOAD + RESULTS */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT */}
        <div className="lg:col-span-7">
          <div className="relative rounded-2xl border border-gray-200 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm p-6 min-h-[500px] flex flex-col justify-between">
            <div>
              {/* Tabs */}
              <div className="flex items-center gap-3 mb-6">
                <button
                  onClick={() => setTab("import")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    tab === "import"
                      ? "bg-blue-600 text-white shadow"
                      : "bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300"
                  }`}
                >
                  <CloudUpload className="w-4 h-4" />
                  Import & Clean
                </button>

                <button
                  onClick={() => setTab("paste")}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    tab === "paste"
                      ? "bg-blue-600 text-white shadow"
                      : "bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300"
                  }`}
                >
                  <Keyboard className="w-4 h-4" />
                  Quick Paste
                </button>
              </div>

              {/* File Upload / Paste */}
              <div className="h-[320px]">
                {!isVerifying ? (
                  tab === "import" ? (
                    <label
                      onDrop={handleDrop}
                      onDragOver={(e) => e.preventDefault()}
                      htmlFor="email-file"
                      className="group flex flex-col items-center justify-center p-10 border-2 border-dashed rounded-xl cursor-pointer transition-colors border-gray-300 hover:border-blue-500 dark:border-gray-700 dark:hover:border-blue-400 bg-gray-50 hover:bg-gray-100 dark:bg-gray-800 w-full h-full"
                    >
                      <CloudUpload className="w-10 h-10 text-gray-500 mb-3 group-hover:text-blue-500 transition-colors" />
                      <div className="text-sm font-medium text-gray-800 dark:text-gray-100">
                        {file ? (
                          <div className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-emerald-500" />
                            <span>{file.name}</span>
                          </div>
                        ) : (
                          <>Drag & drop a CSV/TXT here or click to browse</>
                        )}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                        CSV or TXT · up to 5MB
                      </div>
                      <input
                        id="email-file"
                        ref={fileInputRef}
                        type="file"
                        accept=".csv,.txt"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  ) : (
                    <textarea
                      value={pasteText}
                      onChange={(e) => setPasteText(e.target.value)}
                      placeholder="Paste emails here — one per line"
                      className="w-full h-full p-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                    />
                  )
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-200 dark:border-blue-900 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
                      <div className="text-lg font-semibold text-gray-900 dark:text-white">
                        Verifying your emails — {progress}%
                      </div>
                    </div>
                    <div className="w-full max-w-xl">
                      <div className="relative h-4 rounded-full bg-gray-200 dark:bg-gray-800 overflow-hidden">
                        <div
                          className="absolute inset-0 bg-gradient-to-r from-transparent to-transparent"
                          style={{
                            backgroundImage:
                              "linear-gradient(90deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.03) 100%)",
                          }}
                        />
                        <div
                          className="h-full rounded-full transition-all duration-500 ease-out"
                          style={{
                            width: `${progress}%`,
                            background: "linear-gradient(90deg, #2563eb, #3b82f6)",
                            boxShadow: "0 6px 18px rgba(59,130,246,0.18)",
                          }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
                        <span>Syntax</span>
                        <span>Domain</span>
                        <span>SMTP</span>
                        <span>Finalizing</span>
                      </div>
                      <div className="mt-3 text-sm text-gray-600 dark:text-gray-300 text-center">
                        Analyzing email validity, syntax, and deliverability...
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Buttons area (Verify + Download beside each other) */}
            <div className="flex justify-between items-center mt-6">
              <button
                onClick={() => startVerification()}
                disabled={!ready || isVerifying}
                className={`px-6 py-2.5 rounded-lg font-semibold transition-all duration-150 ${
                  ready && !isVerifying
                    ? "bg-blue-600 text-white shadow hover:bg-blue-700"
                    : "bg-gray-200 text-gray-500 cursor-not-allowed dark:bg-gray-800 dark:text-gray-400"
                }`}
              >
                Verify Now
              </button>

              <button
                onClick={handleDownload}
                disabled={!verified}
                className={`px-6 py-2.5 rounded-lg font-semibold transition-all duration-150 ${
                  verified
                    ? "bg-blue-600 text-white shadow hover:bg-blue-700"
                    : "bg-gray-200 text-gray-500 cursor-not-allowed dark:bg-gray-800 dark:text-gray-400"
                }`}
                title={!verified ? "Available when verification is complete" : "Download results"}
              >
                Download Results
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT — Pie Chart + Text Results */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-gray-200 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm p-6 min-h-[500px] flex flex-col">
            <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">
              Verification Results
            </h2>

            <div className="w-full h-[260px] mb-4 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    dataKey="value"
                    labelLine={false}
                    label={renderLabel}
                  >
                    {chartData.map((entry, i) => (
                      <Cell
                        key={`cell-${i}`}
                        fill={verified ? COLORS[i % COLORS.length] : inactiveSliceColor}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2 text-sm border-t border-gray-200 dark:border-gray-700 pt-4">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">Total Verified:</span>
                <span className="font-semibold text-emerald-500">{verified ? "12,430" : "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">Valid Emails:</span>
                <span className="font-semibold text-blue-500">{verified ? "94%" : "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">Risky Emails:</span>
                <span className="font-semibold text-amber-500">{verified ? "3%" : "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">Bounced:</span>
                <span className="font-semibold text-red-500">{verified ? "1.7%" : "—"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CREDIT USAGE BELOW BOTH BOXES */}
      <div className="max-w-7xl mx-auto mt-8">
        <div className="rounded-2xl border border-gray-200 bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm p-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                Credits Remaining
              </h2>
              <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-3 overflow-hidden mb-2">
                <div
                  className="bg-blue-500 h-3 rounded-full transition-all"
                  style={{ width: "68%" }}
                />
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">
                6,800 / 10,000 credits remaining —{" "}
                <span className="text-blue-500 font-medium">68% left</span>
              </div>
            </div>
            <div className="flex-shrink-0 self-center">
              <button
                onClick={() => window.alert("Top up flow - wire this to billing.")}
                className="px-4 py-2 rounded-lg font-semibold transition-all duration-150 bg-blue-600 text-white shadow hover:bg-blue-700"
              >
                Top Up
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* RECENT ACTIVITY + QUICK TIPS */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {/* RECENT ACTIVITY */}
        <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 shadow-md p-6 transition-transform hover:scale-[1.01]">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">
              Recent Activity
            </h2>
          </div>
          <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-500" />
              Verified 5,000 emails from <span className="font-medium text-gray-900 dark:text-white">"subscribers_list.csv"</span>
            </li>
            <li className="flex items-center gap-2">
              <Download className="w-4 h-4 text-blue-500" />
              Downloaded report <span className="font-medium text-gray-900 dark:text-white">"campaign_A.csv"</span>
            </li>
            <li className="flex items-center gap-2">
              <Trash2 className="w-4 h-4 text-amber-500" />
              Cleaned 3,200 emails from pasted data
            </li>
            <li className="flex items-center gap-2">
              <ArrowUpCircle className="w-4 h-4 text-purple-500" />
              Updated billing plan to <span className="font-medium text-purple-600 dark:text-purple-400">Pro Tier</span>
            </li>
          </ul>
        </div>

        {/* QUICK TIPS */}
        <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-800 dark:to-gray-900 shadow-md p-6 transition-transform hover:scale-[1.01]">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-5 h-5 text-amber-500 dark:text-amber-400" />
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">
              Quick Tips
            </h2>
          </div>
          <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-green-500 mt-0.5" />
              Upload smaller batches for faster verification.
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-green-500 mt-0.5" />
              Remove duplicates before importing to save credits.
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-green-500 mt-0.5" />
              Risky emails often include catch-all domains.
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-green-500 mt-0.5" />
              Export verified lists to improve campaign deliverability.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
