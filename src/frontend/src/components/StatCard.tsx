import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  title: string;
  value: string | number;
  iconColor: string;
  iconBg: string;
}

export function StatCard({
  icon: Icon,
  title,
  value,
  iconColor,
  iconBg,
}: StatCardProps) {
  return (
    <div className="bg-[#1a1f2e] rounded-lg p-6 border border-gray-800 hover:border-gray-700 transition-all">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm mb-2">{title}</p>
          <p className="text-white text-3xl font-bold">{value}</p>
        </div>
        <div className={`${iconBg} p-3 rounded-lg`}>
          <Icon className={`w-8 h-8 ${iconColor}`} />
        </div>
      </div>
    </div>
  );
}
