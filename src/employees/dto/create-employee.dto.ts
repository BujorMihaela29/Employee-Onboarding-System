import { IsDateString, IsNotEmpty, IsString } from 'class-validator';

export class CreateEmployeeDto {
  @IsString()
  @IsNotEmpty()
  fullName!: string;

  @IsString()
  @IsNotEmpty()
  jobTitle!: string;

  @IsDateString()
  startDate!: Date;

  @IsString()
  hardwareTier!: string;
}