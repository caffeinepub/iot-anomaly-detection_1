import { useNavigate } from "@tanstack/react-router";
import { Loader2, Network, Percent, Shield, TriangleAlert } from "lucide-react";
import { useEffect, useState } from "react";
import { StatCard } from "../components/StatCard";
import { analysisResults } from "../mockData";

export function ResultsPage() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#0f1419] to-[#0a0e1a] flex items-center justify-center">
        <div
          data-ocid="results.loading_state"
          className="flex flex-col items-center space-y-4"
        >
          <Loader2 className="w-12 h-12 text-blue-400 animate-spin" />
          <p className="text-gray-400 text-lg">Processing your data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#0f1419] to-[#0a0e1a] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white mb-2">
            Analysis Results
          </h1>
          <p className="text-gray-400">Processing complete</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard
            icon={Network}
            title="Total Analyzed"
            value={analysisResults.totalAnalyzed}
            iconColor="text-blue-400"
            iconBg="bg-blue-500/10"
          />
          <StatCard
            icon={Shield}
            title="Normal Traffic"
            value={analysisResults.normalTraffic}
            iconColor="text-green-400"
            iconBg="bg-green-500/10"
          />
          <StatCard
            icon={TriangleAlert}
            title="Anomalies Detected"
            value={analysisResults.anomaliesDetected}
            iconColor="text-red-400"
            iconBg="bg-red-500/10"
          />
          <StatCard
            icon={Percent}
            title="Anomaly Rate"
            value={`${analysisResults.anomalyRate}%`}
            iconColor="text-yellow-400"
            iconBg="bg-yellow-500/10"
          />
        </div>

        <div className="text-center">
          <button
            type="button"
            data-ocid="results.view_analysis.button"
            onClick={() => navigate({ to: "/analysis" })}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-all"
          >
            View Detailed Analysis
          </button>
        </div>
      </div>
    </div>
  );
}
