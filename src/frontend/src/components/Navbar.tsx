import { Link, useRouterState } from "@tanstack/react-router";
import { BarChart2, House, Info, Shield, Upload } from "lucide-react";

const navLinks = [
  { to: "/", label: "Dashboard", icon: House },
  { to: "/upload", label: "Upload", icon: Upload },
  { to: "/results", label: "Results", icon: BarChart2 },
  { to: "/about", label: "About", icon: Info },
];

export function Navbar() {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <nav className="bg-[#0f1419] border-b border-gray-800 h-16 flex items-center px-6 sticky top-0 z-50">
      <div className="flex items-center space-x-3 flex-1">
        <Shield className="w-7 h-7 text-blue-500" />
        <span className="text-white font-semibold text-lg">
          IoT Anomaly Detection
        </span>
      </div>
      <div className="flex items-center space-x-1">
        {navLinks.map(({ to, label, icon: Icon }) => {
          const isActive =
            currentPath === to || (to !== "/" && currentPath.startsWith(to));
          return (
            <Link
              key={to}
              to={to}
              data-ocid={`nav.${label.toLowerCase()}.link`}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive
                  ? "text-blue-400 bg-gray-800"
                  : "text-gray-300 hover:text-white hover:bg-gray-800"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
