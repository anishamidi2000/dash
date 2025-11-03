"use client";
import React, { useState } from "react";
import {
  Check,
  Loader2,
  KeyRound,
  PlusCircle,
  Trash2,
  ClipboardCopy,
  FileJson,
  Mail,
  Info,
} from "lucide-react";

export default function LiveCheckHub() {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<"table" | "json">("table");
  const [apiKeys, setApiKeys] = useState<
    { id: string; key: string; status: "active" | "revoked" }[]
  >([]);
  const [creatingKey, setCreatingKey] = useState(false);
  const [apiTesting, setApiTesting] = useState(false);
  const [apiTestResponse, setApiTestResponse] = useState<any>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // --- EMAIL VERIFY ---
  const handleVerify = async () => {
    if (!email.trim()) return;
    setLoading(true);
    setResult(null);
    await new Promise((res) => setTimeout(res, 1500));

    const fakeData =
      Math.random() > 0.5
        ? {
            email,
            status: "Valid",
            domain: email.split("@")[1],
            mxRecords: true,
            disposable: false,
            smtpCheck: true,
            deliverable: true,
            message: "Email address exists and can receive messages.",
          }
        : {
            email,
            status: "Invalid",
            domain: email.split("@")[1],
            mxRecords: false,
            disposable: false,
            smtpCheck: false,
            deliverable: false,
            message: "Email address does not exist or cannot receive messages.",
          };

    setResult(fakeData);
    setLoading(false);
  };

  // --- API KEYS ---
  const handleCreateApiKey = async () => {
    setCreatingKey(true);
    await new Promise((res) => setTimeout(res, 1000));
    const newKey = {
      id: Math.random().toString(36).substring(2, 9),
      key: "demo_" + Math.random().toString(36).slice(2, 12),
      status: "active" as const,
    };
    setApiKeys([...apiKeys, newKey]);
    setCreatingKey(false);
  };

  const handleRevokeKey = (id: string) => {
    setApiKeys(
      apiKeys.map((k) =>
        k.id === id ? { ...k, status: "revoked" } : { ...k }
      )
    );
  };

  const handleCopyKey = async (key: string) => {
    await navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  const handleTestApi = async () => {
    setApiTesting(true);
    await new Promise((res) => setTimeout(res, 2000));
    setApiTestResponse({
      success: true,
      status: 200,
      message: "API connection successful",
      checked: "support@example.com",
    });
    setApiTesting(false);
  };

  const cardBase =
    "bg-white dark:bg-gray-900 border border-gray-200/40 dark:border-gray-800/50 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300";
  const fixedHeight = "min-h-[360px] flex flex-col justify-between";
  const textBase = "text-[0.94rem]"; // slightly larger text

  const getColorClass = (val: any) => {
    if (typeof val === "boolean") return val ? "text-emerald-500" : "text-red-500";
    if (typeof val === "string") {
      if (val.toLowerCase().includes("valid")) return "text-emerald-500";
      if (val.toLowerCase().includes("invalid")) return "text-red-500";
      if (val.toLowerCase().includes("warn")) return "text-yellow-500";
    }
    return "text-gray-800 dark:text-gray-100";
  };

  return (
    <div className="w-full h-full px-3 md:px-6 py-6 md:py-8 scale-[0.97] relative -top-[5px] -left-[14px]">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* GRID SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {/* LEFT BOX */}
          <div className={`${cardBase} ${fixedHeight}`}>
            <div className="flex flex-col gap-6">
              <div>
                <label className="text-[1rem] font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2 mb-2">
                  <Mail className="w-5 h-5 text-blue-500" />
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="user@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-[0.94rem] focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
                <p className="text-[0.82rem] text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-1.5">
                  <Info className="w-3.5 h-3.5" /> Enter a valid email to check instantly.
                </p>

                {/* ✅ Brief Result Display */}
                {result && (
                  <div
                    className={`mt-2 text-[0.9rem] font-medium ${
                      result.status === "Valid"
                        ? "text-emerald-500"
                        : "text-red-500"
                    }`}
                  >
                    {result.status === "Valid"
                      ? "✅ This email appears to be valid."
                      : "❌ This email appears to be invalid."}
                  </div>
                )}
              </div>

              <div className="flex justify-end mt-auto">
                <button
                  onClick={handleVerify}
                  disabled={loading || !email.trim()}
                  className={`px-5 py-3 rounded-md text-[0.84rem] font-semibold text-white transition-all ${
                    loading || !email.trim()
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700 shadow hover:shadow-md"
                  }`}
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin inline-block mr-2" />
                  ) : (
                    <Check className="w-4 h-4 inline-block mr-2" />
                  )}
                  {loading ? "Verifying..." : "Verify"}
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT BOX */}
          <div className={`${cardBase} ${fixedHeight}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex gap-2">
                <button
                  onClick={() => setTab("table")}
                  className={`px-3 py-1.5 text-[0.84rem] font-medium rounded-md transition-all ${
                    tab === "table"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700"
                  }`}
                >
                  Table
                </button>
                <button
                  onClick={() => setTab("json")}
                  className={`px-3 py-1.5 text-[0.84rem] font-medium rounded-md transition-all ${
                    tab === "json"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700"
                  }`}
                >
                  JSON
                </button>
              </div>
            </div>

            <div className="flex-grow overflow-hidden text-[0.94rem] min-h-[240px]">
              {tab === "table" ? (
                <table className="w-full border-collapse">
                  <tbody>
                    {result ? (
                      Object.entries(result).map(([key, val]) => (
                        <tr
                          key={key}
                          className="border-b border-gray-200 dark:border-gray-800 last:border-0"
                        >
                          <td
                            className={`py-2 font-semibold capitalize ${textBase} text-gray-800 dark:text-gray-200`}
                          >
                            {key}
                          </td>
                          <td
                            className={`py-2 text-right font-semibold ${textBase} ${getColorClass(val)}`}
                          >
                            {String(val)}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={2}
                          className="py-3 text-center text-gray-600 dark:text-gray-400 text-[0.9rem]"
                        >
                          No data yet — verify an email to display results.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              ) : (
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 text-[0.84rem] overflow-x-auto h-full">
                  {result ? (
                    <pre className="text-gray-800 dark:text-gray-100 whitespace-pre-wrap">
                      {JSON.stringify(result, null, 2)}
                    </pre>
                  ) : (
                    <p className="text-gray-600 dark:text-gray-400 text-center">
                      JSON output will appear here once an email is verified.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* API KEY SECTION */}
        <div className={`${cardBase} relative`}>
          <div className="flex flex-col mb-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[1.05rem] font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-blue-500" />
                API Keys
              </h2>
              <button
                onClick={handleCreateApiKey}
                disabled={creatingKey}
                className={`px-4 py-2.5 rounded-md flex items-center text-[0.84rem] font-medium text-white ${
                  creatingKey
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 shadow hover:shadow-md"
                } transition-all`}
              >
                {creatingKey ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-1" />
                ) : (
                  <PlusCircle className="w-4 h-4 mr-1" />
                )}
                {creatingKey ? "Creating..." : "New Key"}
              </button>
            </div>
            <div className="w-full h-[1px] bg-gray-200 dark:bg-gray-700"></div>
          </div>

          <div className="space-y-3 text-[0.94rem]">
            {apiKeys.length === 0 ? (
              <div className="text-gray-600 dark:text-gray-400">
                No API keys yet. Click “New Key” to generate one.
              </div>
            ) : (
              apiKeys.map((k) => (
                <div
                  key={k.id}
                  className="flex items-center justify-between rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-3"
                >
                  <div className="flex items-center gap-3 font-mono text-gray-800 dark:text-gray-200 text-[0.84rem]">
                    <KeyRound className="w-4 h-4 text-gray-500" />
                    {k.key}
                    <span
                      className={`px-2 py-0.5 text-[10.5px] rounded-md ${
                        k.status === "active"
                          ? "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300"
                          : "bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300"
                      }`}
                    >
                      {k.status}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => void handleCopyKey(k.key)}
                      className="text-[0.74rem] px-3 py-1 rounded-md bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
                    >
                      {copiedKey === k.key ? (
                        "Copied"
                      ) : (
                        <div className="flex items-center gap-1">
                          <ClipboardCopy className="w-3.5 h-3.5" /> Copy
                        </div>
                      )}
                    </button>
                    <button
                      onClick={() => handleRevokeKey(k.id)}
                      className="text-[0.74rem] px-3 py-1 rounded-md bg-red-50 dark:bg-red-900/30 text-red-600 hover:bg-red-100 dark:hover:bg-red-800/50 transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5 inline-block mr-1" />
                      Revoke
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-6">
            <button
              onClick={() => void handleTestApi()}
              disabled={apiTesting}
              className={`px-4 py-2.5 rounded-md font-semibold text-[0.84rem] text-white transition-all duration-150 ${
                apiTesting
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-emerald-600 hover:bg-emerald-700 shadow hover:shadow-md"
              }`}
            >
              {apiTesting ? (
                <Loader2 className="w-4 h-4 animate-spin inline-block mr-2" />
              ) : (
                <FileJson className="w-4 h-4 inline-block mr-2" />
              )}
              {apiTesting ? "Testing..." : "Test API Key"}
            </button>

            {apiTestResponse && (
              <div className="mt-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-[0.84rem] overflow-x-auto">
                <pre className="text-gray-800 dark:text-gray-100 whitespace-pre-wrap">
                  {JSON.stringify(apiTestResponse, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
