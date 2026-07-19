import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';

import { EmployeesService } from './employees.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { Patch } from '@nestjs/common';

@Controller('employees')
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  @Post()
  create(@Body() dto: CreateEmployeeDto) {
    return this.employeesService.create(dto);
  }

  @Get()
  findAll() {
    return this.employeesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.employeesService.findOne(id);
  }
  @Patch(':id/manager-approve')
managerApprove(@Param('id', ParseIntPipe) id: number) {
  return this.employeesService.managerApprove(id);
}
@Patch(':id/manager-reject')
managerReject(@Param('id', ParseIntPipe) id: number) {
  return this.employeesService.managerReject(id);
}

@Patch(':id/finance-approve')
financeApprove(@Param('id', ParseIntPipe) id: number) {
  return this.employeesService.financeApprove(id);
}

@Patch(':id/finance-reject')
financeReject(@Param('id', ParseIntPipe) id: number) {
  return this.employeesService.financeReject(id);
}
@Patch(':id/it-approve')
itApprove(@Param('id', ParseIntPipe) id: number) {
  return this.employeesService.itApprove(id);
}
@Patch(':id/it-reject')
itReject(@Param('id', ParseIntPipe) id: number) {
  return this.employeesService.itReject(id);
}
}