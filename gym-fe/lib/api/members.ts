import api from "../api";

export interface Member {
  id: string;
  name: string;
  phone: string;
  status: "ACTIVE" | "INACTIVE" | "EXPIRED";
  note?: string;
  joinedAt: string;
  createdAt: string;
  updatedAt: string;
  memberships?: any[];
  ptPackages?: any[];
}

export interface memberResponse {
  data: Member[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface CreateMemberDto {
  name: string;
  phone: string;
  status?: "ACTIVE" | "INACTIVE" | "EXPIRED";
  node?: string;
}

export const membersApi = {
  // 회원 목록
  async getMembers(params?: {
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<memberResponse> {
    const { data } = await api.get("/members", { params });

    return data;
  },

  // 회원 상세
  async getMember(id: string): Promise<Member> {
    const { data } = await api.get(`/members/${id}`);
    return data;
  },

  // 회원 등록
  async createMember(memberData: CreateMemberDto): Promise<Member> {
    const { data } = await api.post("/members", memberData);
    return data;
  },

  // 회원 수정
  async updateMember(
    id: string,
    memberData: Partial<CreateMemberDto> //optional
  ): Promise<Member> {
    const { data } = await api.put(`/members/${id}`, memberData);
    return data;
  },

  // 회원삭제
  async deleteMember(id: string): Promise<void> {
    await api.delete(`/members/${id}`);
  },

  // 통계
  async getStats() {
    const { data } = await api.get("/members/stats");
    return data;
  },
};
