"use client";

import { Member, memberApi } from "@/lib/api/members";
import { Link, Plus } from "lucide-react";
import { useEffect, useState } from "react";

const STATUS_OPTIONS = [
  { value: "", label: "전체" },
  { value: "ACTIVE", label: "활동" },
  { value: "INACTIVE", label: "휴면" },
  { value: "EXPIRED", label: "만료" },
];

const STATUS_COLORS = {
  ACTIVE: "bg-green-100 text-green-800",
  INACTIVE: "bg-gray-100 text-gray-800",
  EXPIRED: "bg-red-100 text-gred-800",
};

const STATUS_LABEL = {
  ACTIVE: "활동",
  INACTIVE: "휴면",
  EXPIRED: "만료",
};

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [total, setTotal] = useState(0);

  // 회원목록
  const fetchMembers = async () => {
    try {
      setLoading(true);
      const response = await memberApi.getMembers({
        search: search || undefined,
        status: status || undefined,
        page,
        limit: 20,
      });

      setMembers(response.data);
      setTotal(response.meta.total);
      setTotalPage(response.meta.totalPages);
    } catch (error) {
      console.error("회원 목록 조회 실패:", error);
      alert("회원 목록을 불러오는데 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  //
  useEffect(() => {
    fetchMembers();
  }, [page, status]);

  //검색
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchMembers();
  };

  //날짜 포맷
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("ko-KR");
  };

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">회원 관리</h1>
          <p className="text-gray-600 mt-1">전체 {total}명</p>
        </div>
        <Link
          href="/members/new"
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          회원 등록
        </Link>
      </div>
    </div>
  );
}
