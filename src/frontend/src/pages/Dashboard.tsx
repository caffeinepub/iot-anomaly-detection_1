import { useNavigate } from "@tanstack/react-router";
import { Network, Percent, Shield, TriangleAlert, Upload } from "lucide-react";
import { StatCard } from "../components/StatCard";
import { initialStats } from "../mockData";

export function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#0f1419] to-[#0a0e1a]">
      <div className="pt-16 pb-12 px-4 text-center">
        <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-blue-600 mb-4">
          Temporal Anomaly Detection System
        </h1>
        <p className="text-gray-400 text-lg">
          Real-time IoT Network Traffic Analysis using Attention-Enhanced
          ConvLSTM
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={Network}
            title="Total Analyzed"
            value={initialStats.totalAnalyzed}
            iconColor="text-blue-400"
            iconBg="bg-blue-500/10"
          />
          <StatCard
            icon={Shield}
            title="Normal Traffic"
            value={initialStats.normalTraffic}
            iconColor="text-green-400"
            iconBg="bg-green-500/10"
          />
          <StatCard
            icon={TriangleAlert}
            title="Anomalies Detected"
            value={initialStats.anomaliesDetected}
            iconColor="text-red-400"
            iconBg="bg-red-500/10"
          />
          <StatCard
            icon={Percent}
            title="Anomaly Rate"
            value={`${initialStats.anomalyRate}%`}
            iconColor="text-yellow-400"
            iconBg="bg-yellow-500/10"
          />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 pb-16">
        <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700 rounded-2xl p-12 text-center shadow-2xl">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 p-4 rounded-full">
              <Upload className="w-10 h-10 text-white" />
            </div>
          </div>
          <h2 className="text-white text-3xl font-bold mb-4">Quick Analysis</h2>
          <p className="text-blue-100 text-lg mb-8">
            Upload your IoT network traffic CSV file for instant anomaly
            detection
          </p>
          <button
            type="button"
            data-ocid="dashboard.upload.primary_button"
            onClick={() => navigate({ to: "/upload" })}
            className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all transform hover:scale-105 flex items-center space-x-2 mx-auto"
          >
            <Upload className="w-5 h-5" />
            <span>Upload CSV File</span>
          </button>
        </div>
      </div>
    </div>
  );
}
