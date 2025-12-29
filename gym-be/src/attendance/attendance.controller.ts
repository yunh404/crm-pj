import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { CreateAttendanceDto } from './dto/created-attendance.dto';
import { QueryAttendanceDto } from './dto/query-attendance.dto';

@Controller('attendance')
@UseGuards(JwtAuthGuard)
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  // 출석체크
  @Post()
  checkIn(@Body() createAttendanceDto: CreateAttendanceDto) {
    return this.attendanceService.checkIn(createAttendanceDto);
  }

  // 출석 목록
  @Get()
  findAll(@Query() query: QueryAttendanceDto) {
    return this.attendanceService.findAll(query);
  }

  // 오늘 출석 현황
  @Get('today')
  getTodayAttendance() {
    return this.attendanceService.getTodayAttendance();
  }

  // 회원별 출석통계
  @Get('state/:memberId')
  getMemberState(@Param('memberId') memberId: string, @Query() month?: string) {
    return this.attendanceService.getMemberStats(memberId, month);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.attendanceService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.attendanceService.remove(id);
  }
}
