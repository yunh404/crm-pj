import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAttendanceDto } from './dto/created-attendance.dto';
import { QueryAttendanceDto } from './dto/query-attendance.dto';
import { throwError } from 'rxjs';
import { start } from 'repl';

@Injectable()
export class AttendanceService {
  constructor(private prisma: PrismaService) {}

  // 출석 체크
  async checkIn(createAttendanceDto: CreateAttendanceDto) {
    const { memberId, ptSessionId, type = 'FREE', note } = createAttendanceDto;

    const member = await this.prisma.member.findUnique({
      where: { id: memberId },
    });

    if (!member) {
      throw new NotFoundException('회원을 찾을 수 없습니다.');
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);

    tomorrow.setDate(tomorrow.getDate() + 1);

    const existingAttendance = await this.prisma.attendance.findFirst({
      where: {
        memberId,
        checkInAt: {
          gte: today,
          lt: tomorrow,
        },
        type: type,
      },
    });

    if (existingAttendance) {
      throw new ConflictException('이미 오늘 출석체크 하였습니다');
    }

    // 출석 등록
    const attendance = await this.prisma.attendance.create({
      data: {
        memberId,
        ptSessionId,
        type,
        note,
      },
      include: {
        member: {
          select: {
            id: true,
            name: true,
            phone: true,
          },
        },
      },
    });
    return attendance;
  }

  async findAll(query: QueryAttendanceDto) {
    const { memberId, date, page = 1, limit = 50 } = query;
    const where: any = {};

    if (memberId) {
      where.memberId = memberId;
    }

    // 날짜별 필터
    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);

      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);

      where.checkInAt = {
        gte: startDate,
        lte: endDate,
      };

      const skip = (page - 1) * limit;

      const [attendance, total] = await Promise.all([
        this.prisma.attendance.findMany({
          where,
          skip,
          take: limit,
          orderBy: { checkInAt: 'desc' },
          include: {
            member: {
              select: {
                id: true,
                name: true,
                phone: true,
              },
            },
          },
        }),
        this.prisma.attendance.count({ where }),
      ]);
      return {
        data: attendance,
        meta: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      };
    }
  }

  // 오늘 출석 현황
  async getTodayAttendance() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const attendance = await this.prisma.attendance.findMany({
      where: {
        checkInAt: {
          gte: today,
          lte: tomorrow,
        },
      },
      orderBy: { checkInAt: 'desc' },
      include: {
        member: {
          select: {
            id: true,
            name: true,
            phone: true,
          },
        },
      },
    });
    return {
      date: today.toISOString().split('T')[0],
      count: attendance.length,
      attendance,
    };
  }

  // 출석 상세
  async findOne(id: string) {
    const attendance = await this.prisma.attendance.findUnique({
      where: { id },
      include: {
        member: true,
      },
    });
    if (!attendance) {
      throw new NotFoundException('출석 기록을 찾을 수 없습니다.');
    }
    return attendance;
  }

  // 출석 취소
  async remove(id: string) {
    await this.findOne(id);

    await this.prisma.attendance.delete({
      where: { id },
    });
    return { message: '출석이 취소되었습니다.' };
  }

  // 회원별 출석 통계
  async getMemberStats(memberId: string, month?: string) {
    const member = await this.prisma.member.findUnique({
      where: { id: memberId },
    });

    if (!member) {
      throw new NotFoundException('회원을 찾을 수 없습니다.');
    }

    // 기간 설정 (월별 또는 전체)
    let startDate: Date;
    let endDate: Date;

    if (month) {
      // YYYY-MM 형식
      startDate = new Date(month + '-01');
      endDate = new Date(startDate);
      endDate.setMonth(endDate.getMonth() + 1);
    } else {
      // 전체 기간
      startDate = new Date(member.joinedAt);
      endDate = new Date();
    }

    const attendance = await this.prisma.attendance.findMany({
      where: {
        memberId,
        checkInAt: {
          gte: startDate,
          lte: endDate,
        },
      },
      orderBy: { checkInAt: 'desc' },
    });
    return {
      memberId,
      memberName: member.name,
      period: {
        start: startDate.toISOString().split('T')[0],
        end: endDate.toISOString().split('T')[0],
      },
      totalCount: attendance.length,
      attendance,
    };
  }
}
