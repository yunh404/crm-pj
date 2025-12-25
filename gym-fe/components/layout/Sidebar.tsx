"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Users,
  CheckSquare,
  CreditCard,
  Dumbbell,
  Settings,
} from "lucide-react";

const menuItems = [
  {
    name: "대시보드",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    name: "회원",
    href: "/members",
    icon: Users,
  },
  {
    name: "출석",
    href: "/attendance",
    icon: CheckSquare,
  },
  {
    name: "회원권",
    href: "/membership",
    icon: CreditCard,
  },
  {
    name: "PT",
    href: "/pt",
    icon: Dumbbell,
  },
  {
    name: "설정",
    href: "/setting",
    icon: Settings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-gray-900">
      {/* 로고 */}
      <div className="flex items-center justify-center h-16 px-4 bg-gray-800">
        <h1 className="text-xl font-bold text-white">Gym management</h1>
      </div>
      {/* 메뉴 */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex item-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                isActive
                  ? "bg-gray-800 text-white"
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`}
            >
              <Icon className="w-5 h-5 mr-3" />
              {item.name}
            </Link>
          );
        })}
      </nav>
      {/* 하단 정보 */}
      <div className="p-4 border-t border-gray-800">
        <p className="text-xs text-gray-400 text-center">Version 1.0.0</p>
      </div>
    </aside>
  );
}
