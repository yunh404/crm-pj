import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateAttendanceDto {
  @IsString()
  @IsNotEmpty()
  memberId: string;

  @IsString()
  @IsOptional()
  ptSessionId: string;

  @IsEnum(['FREE', 'PT'])
  @IsOptional()
  type?: 'FREE' | 'PT';

  @IsString()
  @IsOptional()
  note?: string;
}
