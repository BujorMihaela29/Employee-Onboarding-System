import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { Employee } from './entities/employee.entity';
import { CreateEmployeeDto } from './dto/create-employee.dto';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee)
    private employeeRepository: Repository<Employee>,
  ) {}

  async create(dto: CreateEmployeeDto) {
    const employee = this.employeeRepository.create({
      ...dto,
      status:
        dto.hardwareTier === 'PREMIUM'
          ? 'PENDING_FINANCE'
          : 'PENDING_MANAGER',
    });

    return this.employeeRepository.save(employee);
  }

  async managerApprove(id: number) {
  const employee = await this.employeeRepository.findOne({
    where: { id },
  });

  if (!employee) {
    throw new Error('Employee not found');
  }

  employee.status =
    employee.hardwareTier === 'PREMIUM'
      ? 'PENDING_FINANCE'
      : 'PENDING_IT';

  return this.employeeRepository.save(employee);
}

async managerReject(id: number) {
  const employee = await this.employeeRepository.findOne({
    where: { id },
  });

  if (!employee) {
    throw new Error('Employee not found');
  }

  employee.status = 'NEEDS_REWORK';

  return this.employeeRepository.save(employee);
}

async financeApprove(id: number) {
  const employee = await this.employeeRepository.findOne({
    where: { id },
  });

  if (!employee) {
    throw new Error('Employee not found');
  }

  employee.status = 'PENDING_IT';

  return this.employeeRepository.save(employee);
}
async financeReject(id: number) {
  const employee = await this.employeeRepository.findOne({
    where: { id },
  });

  if (!employee) {
    throw new Error('Employee not found');
  }

  employee.status = 'NEEDS_REWORK';

  return this.employeeRepository.save(employee);
}

async itApprove(id: number) {
  const employee = await this.employeeRepository.findOne({
    where: { id },
  });

  if (!employee) {
    throw new Error('Employee not found');
  }

  employee.status = 'COMPLETED';

  return this.employeeRepository.save(employee);
}
  findAll() {
    return this.employeeRepository.find();
  }


  async itReject(id: number) {
  const employee = await this.employeeRepository.findOne({
    where: { id },
  });

  if (!employee) {
    throw new Error('Employee not found');
  }

  employee.status = 'NEEDS_REWORK';

  return this.employeeRepository.save(employee);
}
  findOne(id: number) {
    return this.employeeRepository.findOne({
      where: { id },
    });
  }
}