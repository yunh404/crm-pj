// app/dashboard/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/auth";
import { User } from "@/types";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // 로그인 확인
    if (!authApi.isAuthenticated()) {
      router.push("/login");
      return;
    }

    // 사용자 정보 가져오기
    const userData = authApi.getUser();
    setUser(userData);
  }, [router]);

  const handleLogout = () => {
    authApi.logout();
  };

  if (!user) {
    return <div>로딩 중...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white shadow rounded-lg p-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">대시보드</h1>

            <div className="space-y-2">
              <p className="text-gray-600">
                환영합니다, <span className="font-semibold">{user.name}</span>
                님!
              </p>
              <p className="text-sm text-gray-500">이메일: {user.email}</p>
              <p className="text-sm text-gray-500">권한: {user.role}</p>
            </div>

            <button
              onClick={handleLogout}
              className="mt-6 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              로그아웃
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
