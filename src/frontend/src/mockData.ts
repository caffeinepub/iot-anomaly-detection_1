export const initialStats = {
  totalAnalyzed: 0,
  normalTraffic: 0,
  anomaliesDetected: 0,
  anomalyRate: 0,
};
export const analysisResults = {
  totalAnalyzed: 81,
  normalTraffic: 71,
  anomaliesDetected: 10,
  anomalyRate: 12.35,
};
export const trafficClassificationData = [
  { name: "Normal", value: 71, color: "#10b981" },
  { name: "DDoS", value: 5, color: "#ef4444" },
  { name: "Malware", value: 3, color: "#f59e0b" },
  { name: "Intrusion", value: 2, color: "#8b5cf6" },
];
export const attackDistributionData = [
  { name: "DDoS", value: 5, color: "#6366f1" },
  { name: "Malware", value: 3, color: "#8b5cf6" },
  { name: "Intrusion", value: 2, color: "#a855f7" },
  { name: "Other", value: 0, color: "#c084fc" },
];
export const timeSeriesData = [
  { time: "00:00", normal: 12, anomaly: 2 },
  { time: "04:00", normal: 8, anomaly: 1 },
  { time: "08:00", normal: 15, anomaly: 3 },
  { time: "12:00", normal: 20, anomaly: 2 },
  { time: "16:00", normal: 10, anomaly: 1 },
  { time: "20:00", normal: 6, anomaly: 1 },
];
