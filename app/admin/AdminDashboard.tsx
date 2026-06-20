"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Row = {
  id: string;
  store_name: string;
  owner_name: string;
  whatsapp: string;
  store_type: string;
  city: string;
  created_at: string;
};

const STORE_TYPE_LABELS: Record<string, string> = {
  pharmacy: "Pharmacy",
  supermarket: "Supermarket",
  boutique: "Boutique",
  other: "Other",
};

export default function AdminDashboard() {
  const router = useRouter();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/admin/signups")
      .then(async (r) => {
        if (r.status === 401) {
          router.replace("/admin/login");
          return;
        }
        if (!r.ok) throw new Error("Failed to load signups");
        setRows(await r.json());
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [router]);

  async function handleSignOut() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-bold text-lg text-gray-900">
            adepa<span className="text-[#1D9E75]">.</span>
          </span>
          <span className="text-gray-400 text-sm">/ Admin</span>
        </div>
        <button
          onClick={handleSignOut}
          className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          Sign out
        </button>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Waitlist Signups</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {loading ? "Loading…" : `${rows.length} submission${rows.length !== 1 ? "s" : ""}`}
            </p>
          </div>
          <a
            href="/"
            className="text-sm text-[#1D9E75] hover:text-[#178a63] font-medium"
          >
            ← Back to site
          </a>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-700 mb-6">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20 text-gray-400 text-sm">
            Loading signups…
          </div>
        ) : rows.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-xl text-center py-16 text-gray-400 text-sm">
            No signups yet. Share the site to get started.
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="text-left px-4 py-3 font-semibold text-gray-600">#</th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-600">Store</th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-600">Owner</th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-600">WhatsApp</th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-600">Type</th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-600">City</th>
                    <th className="text-left px-4 py-3 font-semibold text-gray-600">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => (
                    <tr key={row.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-400">{i + 1}</td>
                      <td className="px-4 py-3 font-medium text-gray-900">{row.store_name}</td>
                      <td className="px-4 py-3 text-gray-700">{row.owner_name}</td>
                      <td className="px-4 py-3">
                        <a
                          href={`https://wa.me/${row.whatsapp.replace(/\D/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#1D9E75] hover:text-[#178a63] font-mono"
                        >
                          {row.whatsapp}
                        </a>
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {STORE_TYPE_LABELS[row.store_type] ?? row.store_type}
                      </td>
                      <td className="px-4 py-3 text-gray-600">{row.city}</td>
                      <td className="px-4 py-3 text-gray-400 whitespace-nowrap">
                        {new Date(row.created_at).toLocaleDateString("en-NG", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Quick actions */}
        {rows.length > 0 && (
          <div className="mt-4 text-sm text-gray-400 text-right">
            <button
              onClick={() => {
                const csv = [
                  "Store Name,Owner Name,WhatsApp,Store Type,City,Date",
                  ...rows.map((r) =>
                    [r.store_name, r.owner_name, r.whatsapp, r.store_type, r.city,
                      new Date(r.created_at).toISOString()]
                      .map((v) => `"${v.replace(/"/g, '""')}"`)
                      .join(",")
                  ),
                ].join("\n");
                const blob = new Blob([csv], { type: "text/csv" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "adepa-waitlist.csv";
                a.click();
              }}
              className="text-[#1D9E75] hover:text-[#178a63] font-medium"
            >
              Export CSV
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
