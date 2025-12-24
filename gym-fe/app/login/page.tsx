"use client";

import { authApi } from "@/lib/auth";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("폼 제출됨");

    setError("");
    setLoading(true);

    try {
      const response = await authApi.login({ email, password });

      authApi.saveToken(response.accessToken);
      authApi.saveUser(response.user);

      router.push("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "로그인에 실패하셨습니다");
    } finally {
      setLoading(false);
    }
  };

  // 페이지 작업

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow-md">
        {/* 로고 타이틀 */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            체육관 관리 시스템
          </h2>
          <p className="mt-2 text-sm text-gray-600">로그인하여 시작하세요</p>
        </div>
        {/* 로그인 폼 */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {/* 에러 메시지 */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div className="space-y-4">
            {/* 이메일 */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                이메일
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="admin@gym.com"
              ></input>
            </div>
            {/* 비밀번호 */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                비밀번호
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="••••••••"
              ></input>
            </div>
          </div>
          {/* 로그인 버튼 */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 horver:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? "로그인 중..." : "로그인"}
          </button>
        </form>
        {/* 테스트 계정 안내 */}
        <div className="mt-4 p-4 bg-gray-50 rounded border border-gray-200">
          <p className="text-xs text-gray-600 text-center">
            테스트 계정: admin@gym.com / password123
          </p>
        </div>
      </div>
    </div>
  );
}
