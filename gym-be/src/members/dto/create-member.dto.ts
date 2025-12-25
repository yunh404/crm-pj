import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateMemberDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  @IsEnum(['ACTIVE', 'INACTIVE', 'EXPIRED'])
  @IsOptional()
  status: 'ACTIVE' | 'INACTIVE' | 'EXPIRED';

  @IsString()
  @IsOptional()
  note?: string;
}
