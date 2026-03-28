import { useNavigate } from "@tanstack/react-router";
import {
  Download,
  Network,
  Percent,
  Printer,
  RefreshCw,
  Shield,
  TriangleAlert,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { StatCard } from "../components/StatCard";
import {
  attackDistributionData,
  timeSeriesData,
  trafficClassificationData,
} from "../mockData";

const tooltipStyle = {
  contentStyle: {
    backgroundColor: "#1a1f2e",
    border: "1px solid #374151",
    borderRadius: "8px",
    color: "#fff",
  },
  labelStyle: { color: "#9ca3af" },
};

export function AnalysisPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#0f1419] to-[#0a0e1a] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-start mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Analysis Results</h1>
            <p className="text-gray-400 mt-1">
              Detailed traffic classification and attack distribution
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              type="button"
              data-ocid="analysis.print.button"
              className="bg-[#1a1f2e] text-gray-300 px-4 py-2 rounded-lg border border-gray-700 hover:border-gray-600 transition-all flex items-center space-x-2"
            >
              <Printer className="w-4 h-4" />
              <span>Print Report</span>
            </button>
            <button
              type="button"
              data-ocid="analysis.export.button"
              className="bg-[#1a1f2e] text-gray-300 px-4 py-2 rounded-lg border border-gray-700 hover:border-gray-600 transition-all flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              data-ocid="analysis.new_analysis.button"
              onClick={() => navigate({ to: "/upload" })}
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-all flex items-center space-x-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>New Analysis</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={Network}
            title="Total Traffic"
            value={81}
            iconColor="text-blue-400"
            iconBg="bg-blue-500/10"
          />
          <StatCard
            icon={Shield}
            title="Normal Traffic"
            value={71}
            iconColor="text-green-400"
            iconBg="bg-green-500/10"
          />
          <StatCard
            icon={TriangleAlert}
            title="Anomalies"
            value={10}
            iconColor="text-red-400"
            iconBg="bg-red-500/10"
          />
          <StatCard
            icon={Percent}
            title="Anomaly Rate"
            value="12.35%"
            iconColor="text-yellow-400"
            iconBg="bg-yellow-500/10"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-[#1a1f2e] rounded-xl p-6 border border-gray-800">
            <h2 className="text-white font-semibold text-lg mb-4">
              Traffic Classification
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={trafficClassificationData}
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {trafficClassificationData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip {...tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-4 mt-4">
              {trafficClassificationData.map((entry) => (
                <div key={entry.name} className="flex items-center space-x-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-gray-300 text-sm">
                    {entry.name} ({entry.value})
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#1a1f2e] rounded-xl p-6 border border-gray-800">
            <h2 className="text-white font-semibold text-lg mb-4">
              Attack Distribution
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={attackDistributionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis
                  dataKey="name"
                  stroke="#6b7280"
                  tick={{ fill: "#9ca3af" }}
                />
                <YAxis stroke="#6b7280" tick={{ fill: "#9ca3af" }} />
                <Tooltip {...tooltipStyle} />
                <Bar dataKey="value">
                  {attackDistributionData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-[#1a1f2e] rounded-xl p-6 border border-gray-800 mb-8">
          <h2 className="text-white font-semibold text-lg mb-4">
            Traffic Timeline
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis
                dataKey="time"
                stroke="#6b7280"
                tick={{ fill: "#9ca3af" }}
              />
              <YAxis stroke="#6b7280" tick={{ fill: "#9ca3af" }} />
              <Tooltip {...tooltipStyle} />
              <Legend wrapperStyle={{ color: "#9ca3af" }} />
              <Bar dataKey="normal" name="Normal" fill="#10b981" />
              <Bar dataKey="anomaly" name="Anomaly" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Detailed Table */}
        <div className="bg-[#1a1f2e] rounded-xl border border-gray-800 overflow-hidden mb-12">
          <div className="p-6 border-b border-gray-800">
            <h2 className="text-white font-semibold text-lg">
              Detailed Results
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#0f1419]">
                  {[
                    "Time",
                    "Normal Traffic",
                    "Anomalies",
                    "Total",
                    "Status",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left py-3 px-6 text-gray-400 text-sm font-medium"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timeSeriesData.map((row, i) => (
                  <tr
                    key={row.time}
                    data-ocid={`analysis.table.item.${i + 1}`}
                    className="border-t border-gray-700 hover:bg-[#0f1419]/50 transition-colors"
                  >
                    <td className="py-3 px-6 text-gray-300">{row.time}</td>
                    <td className="py-3 px-6 text-gray-300">{row.normal}</td>
                    <td className="py-3 px-6 text-gray-300">{row.anomaly}</td>
                    <td className="py-3 px-6 text-gray-300">
                      {row.normal + row.anomaly}
                    </td>
                    <td className="py-3 px-6">
                      {row.anomaly > 1 ? (
                        <span className="bg-red-500/10 text-red-400 text-xs px-2 py-1 rounded-full border border-red-500/20">
                          Alert
                        </span>
                      ) : (
                        <span className="bg-green-500/10 text-green-400 text-xs px-2 py-1 rounded-full border border-green-500/20">
                          Normal
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-gray-500 text-sm pb-4">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noreferrer"
            className="text-blue-400 hover:text-blue-300"
          >
            caffeine.ai
          </a>
        </footer>
      </div>
    </div>
  );
}
