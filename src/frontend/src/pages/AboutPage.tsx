import { Lock, Shield, Target, Zap } from "lucide-react";

const features = [
  {
    icon: Shield,
    iconColor: "text-blue-400",
    iconBg: "bg-blue-500/10",
    title: "Real-time Detection",
    description:
      "Continuously monitors IoT network traffic streams to instantly identify anomalous patterns and potential security threats as they occur.",
  },
  {
    icon: Zap,
    iconColor: "text-yellow-400",
    iconBg: "bg-yellow-500/10",
    title: "Fast Processing",
    description:
      "Leverages optimized deep learning inference pipelines to analyze thousands of network packets per second with minimal latency.",
  },
  {
    icon: Target,
    iconColor: "text-green-400",
    iconBg: "bg-green-500/10",
    title: "High Accuracy",
    description:
      "Achieves over 98% detection accuracy on standard IoT anomaly benchmarks, dramatically reducing false positives and missed threats.",
  },
  {
    icon: Lock,
    iconColor: "text-purple-400",
    iconBg: "bg-purple-500/10",
    title: "Secure Analysis",
    description:
      "All traffic data is processed locally within your infrastructure, ensuring sensitive network information never leaves your environment.",
  },
];

export function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#0f1419] to-[#0a0e1a] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            About IoT Anomaly Detection
          </h1>
          <p className="text-gray-400 text-lg">
            Advanced machine learning for network security
          </p>
        </div>

        <div className="bg-[#1a1f2e] rounded-xl p-8 border border-gray-800 mb-10">
          <p className="text-gray-300 leading-relaxed text-lg">
            This system employs an{" "}
            <span className="text-blue-400 font-semibold">
              Attention-Enhanced ConvLSTM
            </span>{" "}
            architecture to detect anomalies in IoT network traffic. By
            combining convolutional layers for spatial feature extraction with
            LSTM units for temporal dependency modeling, and augmenting both
            with attention mechanisms, the model accurately identifies DDoS
            attacks, malware communication, and intrusion attempts in real time.
            The attention module enables the network to focus on the most
            relevant traffic segments, significantly improving detection
            sensitivity without increasing false positive rates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {features.map(
            ({ icon: Icon, iconColor, iconBg, title, description }) => (
              <div
                key={title}
                className="bg-[#1a1f2e] rounded-xl p-6 border border-gray-800 hover:border-gray-700 transition-all"
              >
                <div className={`${iconBg} p-3 rounded-lg inline-flex mb-4`}>
                  <Icon className={`w-6 h-6 ${iconColor}`} />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  {title}
                </h3>
                <p className="text-gray-400 leading-relaxed">{description}</p>
              </div>
            ),
          )}
        </div>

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
