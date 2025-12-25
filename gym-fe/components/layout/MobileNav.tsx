// components/layout/MobileNav.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import {
  LayoutDashboard,
  Users,
  CheckSquare,
  CreditCard,
  Dumbbell,
  Settings,
} from "lucide-react";

const menuItems = [
  { name: "대시보드", href: "/dashboard", icon: LayoutDashboard },
  { name: "회원 관리", href: "/dashboard/members", icon: Users },
  { name: "출석 관리", href: "/dashboard/attendance", icon: CheckSquare },
  { name: "회원권 관리", href: "/dashboard/membership", icon: CreditCard },
  { name: "PT 관리", href: "/dashboard/pt", icon: Dumbbell },
  { name: "설정", href: "/dashboard/settings", icon: Settings },
];

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();

  if (!isOpen) return null;

  return (
    <>
      {/* 오버레이 */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
        onClick={onClose}
      />

      {/* 사이드바 */}
      <aside className="fixed inset-y-0 left-0 w-64 bg-gray-900 z-50 lg:hidden transform transition-transform">
        {/* 헤더 */}
        <div className="flex items-center justify-between h-16 px-4 bg-gray-800">
          <h1 className="text-xl font-bold text-white">체육관 관리</h1>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* 메뉴 */}
        <nav className="px-4 py-6 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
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
      </aside>
    </>
  );
}
