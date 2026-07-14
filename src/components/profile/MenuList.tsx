import Link from "next/link";
import { ChevronRight, BookOpen, History, Download, Settings, LogOut } from "lucide-react";

interface MenuItem {
  href: string;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  danger?: boolean;
}

const learningItems: MenuItem[] = [
  { href: "#", label: "My Wordbank", Icon: BookOpen, badge: "128 NEW" },
  { href: "#", label: "History", Icon: History },
  { href: "#", label: "Offline Downloads", Icon: Download },
];

const accountItems: MenuItem[] = [
  { href: "#", label: "Settings", Icon: Settings },
  { href: "#", label: "Logout", Icon: LogOut, danger: true },
];

export function MenuList() {
  return (
    <section className="space-y-6">
      {/* My Learning */}
      <div>
        <h3 className="text-sm font-medium text-gray-500 px-1 mb-2 uppercase tracking-wider">
          My Learning
        </h3>
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          {learningItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 group"
            >
              <div className="flex items-center gap-3">
                <item.Icon className="w-5 h-5 text-gray-500 group-hover:text-indigo-900" />
                <span className="text-base text-gray-800">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.badge && (
                  <span className="bg-indigo-100 text-indigo-900 text-xs px-2 py-0.5 rounded-full font-bold">
                    {item.badge}
                  </span>
                )}
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Account */}
      <div>
        <h3 className="text-sm font-medium text-gray-500 px-1 mb-2 uppercase tracking-wider">
          Account
        </h3>
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          {accountItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 group ${
                item.danger ? "text-red-600" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <item.Icon
                  className={`w-5 h-5 ${
                    item.danger ? "text-red-600" : "text-gray-500"
                  } group-hover:text-indigo-900`}
                />
                <span>{item.label}</span>
              </div>
              {!item.danger && <ChevronRight className="w-5 h-5 text-gray-400" />}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
