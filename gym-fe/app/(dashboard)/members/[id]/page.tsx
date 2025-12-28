"use client";

import { Member, membersApi } from "@/lib/api/members";
import {
  ArrowLeft,
  Calendar,
  CheckCircle,
  CreditCard,
  Dumbbell,
  Edit,
  Phone,
  Trash2,
  User,
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const STATUS_COLORS = {
  ACTIVE: "bg-green-100 text-green-800 border-green-200",
  INACTIVE: "bg-gray-100 text-gray-800 border-gray-200",
  EXPIRED: "bg-red-100 text-red-800 border-red-200",
};

const STATUS_LABELS = {
  ACTIVE: "활동",
  INACTIVE: "휴면",
  EXPIRED: "만료",
};

export default function MemberDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMember = async () => {
      try {
        const data = await membersApi.getMember(id);
        console.log("회원상세 데이터 ", data);
        setMember(data);
      } catch (error: any) {
        console.log("회원 조회 실패: ", error);
        alert(
          error.response?.data?.message || "회원 정보를 불러올 수 없습니다."
        );
        router.push("/members");
      } finally {
        setLoading(false);
      }
    };
    if (id) {
      fetchMember();
    }
  }, [id, router]);

  const handleDelete = async () => {
    if (!confirm("정말 삭제하시겠습니까?")) {
      return;
    }
    try {
      await membersApi.deleteMember(id);
      router.push("/members");
    } catch (error: any) {
      console.error("삭제 실패", error);
      alert(error.response?.data?.message || "삭제에 실패했습니다.");
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="flex item-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-gray-600">로딩중...</p>
        </div>
      </div>
    );
  }

  if (!member) {
    return null;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* 헤더 */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-cneter gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{member.name}</h1>
            <p className="text-gray-600 mt-1 flex items-center gap-2">
              <Phone className="w-4 h-4" />
              {member.phone}
            </p>
          </div>
        </div>

        {/*  */}
        <div className="flex gap-2">
          <button
            onClick={() => router.push(`/members/${id}/edit`)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Edit className="w-4 h-4" />
            수정
          </button>
          <button
            onClick={handleDelete}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            삭제
          </button>
        </div>
      </div>
      {/* 기본 정보 카드 */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-6">
          <User className="w-5 h-5 text-gray-600 " />
          <h2 className="text-lg font-semibold text-gray-900">기본정보</h2>
        </div>
        <div className="grid grid-cols:1 md:grid-cols-3 gap-6">
          {/* 상태 */}
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">
              상태
            </label>
            <span
              className={`inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-lg  border ${
                STATUS_COLORS[member.status]
              }`}
            >
              {STATUS_LABELS[member.status]}
            </span>
          </div>
          {/* 가입일 */}
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">
              가입일
            </label>
            <div className="flex items-center gap-2 text-gray-900">
              <Calendar className="w-4 h-4 text-gray-400" />
              {formatDate(member.joinedAt)}
            </div>
          </div>
          {/* 등록일 */}
          <div>
            <label className="block text-sm font-medium text-gray-500 mb2">
              등록일
            </label>
            <div className="text-gray-900">{formatDate(member.createdAt)}</div>
          </div>
        </div>
        {/* 비고 */}
        {member.note && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <label className="block text-sm font-medium text-gray-500 mb-2">
              비고
            </label>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-900 whitespace-pre-wrap">{member.note}</p>
            </div>
          </div>
        )}
      </div>
      {/* 회원권 정보*/}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">회원권</h2>
          </div>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            + 회원권 등록
          </button>
        </div>
        {member.memberships && member.memberships.length > 0 ? (
          <div className="space-y-3">
            {member.memberships.map((membership: any, index: number) => (
              <div
                key={index}
                className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start justify-between">
                    <div className="flex 1">
                      <h3 className="font-medium text-gray-900">
                        {membership.product?.name || "회원권"}
                      </h3>
                      <div className="mt-2 space-y-1 text-sm text-gray-600"></div>
                      <p>
                        기간:{" "}
                        {new Date(membership.startDate).toLocaleDateString()} ~{" "}
                        {new Date(membership.endDate).toLocaleDateString()}
                      </p>
                      <p>금액: {membership.price?.toLocaleString()}원</p>
                      <p>결제: {membership.paymentMethod || "-"}</p>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${
                      membership.status === "ACTIVE"
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {membership.status === "ACTIVE" ? "활성" : "만료"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <CreditCard className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">등록된 회원권이 없습니다.</p>
            <button className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
              회원권 등록하기
            </button>
          </div>
        )}
      </div>

      {/* PT 정보 */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">PT</h2>
          </div>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            + PT 등록
          </button>
        </div>

        {member.ptPackages && member.ptPackages.length > 0 ? (
          <div className="space-y-3">
            {member.ptPackages.map((pt: any, index: number) => (
              <div
                key={index}
                className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">
                      {pt.product?.name || "PT"}
                    </h3>
                    <div className="mt-2 space-y-1 text-sm text-gray-600">
                      <p className="font-medium text-blue-600">
                        남은 횟수: {pt.remainingCount} / {pt.totalCount}회
                      </p>
                      {pt.trainer && <p>담당 트레이너: {pt.trainer.name}</p>}
                      <p>금액: {pt.price?.toLocaleString()}원</p>
                      {pt.endDate && (
                        <p>
                          유효기간: {new Date(pt.endDate).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${
                      pt.status === "ACTIVE"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {pt.status === "ACTIVE" ? "진행중" : "완료"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Dumbbell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">등록된 PT가 없습니다.</p>
            <button className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
              PT 등록하기
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
