import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateMemberDto } from './dto/create-member.dto';
import { QueryMemberDto } from './dto/query-member.dto';
import { contains } from 'class-validator';
import { NotFoundError } from 'rxjs';
import { UpdateMemberDto } from './dto/update-member.dto';

@Injectable()
export class MembersService {
  constructor(private prisma: PrismaService) {}

  // 회원등록
  async create(createMemberDto: CreateMemberDto) {
    //전화번호 중복 체크
    const existingMember = await this.prisma.member.findUnique({
      where: { phone: createMemberDto.phone },
    });

    if (existingMember) {
      throw new ConflictException('이미 등록된 전화번호 입니다.');
    }

    return this.prisma.member.create({
      data: createMemberDto,
    });
  }

  // 회원 목록 조회
  async findAll(query: QueryMemberDto) {
    const { status, search, page = 1, limit = 20 } = query;

    const where: any = {};

    if (status) {
      where.status = status;
    }

    if (search) {
      where.OR = [
        { name: { contains: search } }, // 이름에 검색어 포함
        { phone: { contains: search } }, // 또는 전화번호에 검색어 포함
      ];
    }

    // 페이지 계산
    const skip = (page - 1) * limit;

    // 데이터 조회 및 개수 조회(병력 처리)
    const [members, total] = await Promise.all([
      this.prisma.member.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          memberships: {
            where: { status: 'ACTIVE' },
            orderBy: { endDate: 'desc' },
            take: 1,
            include: {
              product: true,
            },
          },
          ptPackages: {
            where: { status: 'ACTIVE' },
            take: 1,
            include: {
              product: true,
              trainer: {
                select: {
                  name: true,
                },
              },
            },
          },
        },
      }),
      this.prisma.member.count({ where }),
    ]);

    return {
      data: members,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // 상세 회원정보 조회
  async findOne(id: string) {
    const member = await this.prisma.member.findUnique({
      where: { id },
      include: {
        memberships: {
          orderBy: { createdAt: 'desc' },
          include: {
            product: true,
          },
        },
        ptPackages: {
          orderBy: { createdAt: 'desc' },
          include: {
            product: true,
            trainer: {
              select: {
                name: true,
              },
            },
          },
        },
        attendances: {
          orderBy: { checkInAt: 'desc' },
          take: 30,
        },
      },
    });
    if (!member) {
      throw new NotFoundException('회원을 찾을 수 없습니다.');
    }
    return member;
  }

  async update(id: string, updateMemberDto: UpdateMemberDto) {
    const memberId = String(id);
    await this.findOne(memberId);

    if (updateMemberDto.phone) {
      const existingMember = await this.prisma.member.findUnique({
        where: { phone: updateMemberDto.phone },
      });

      if (existingMember && existingMember.id !== id) {
        throw new ConflictException('이미 사용중인 전화번호 입니다.');
      }
    }
    return this.prisma.member.update({
      where: { id },
      data: updateMemberDto,
    });
  }

  // 회원 삭제
  async remove(id: string) {
    await this.findOne(id);

    await this.prisma.member.delete({
      where: { id },
    });
    return { message: '회원이 삭제되었습니다.' };
  }
}
