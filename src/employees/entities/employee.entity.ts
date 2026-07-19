import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('employees')
export class Employee {
@PrimaryGeneratedColumn()
id!: number;

@Column({ name: 'full_name' })
fullName!: string;

@Column({ name: 'job_title' })
jobTitle!: string;

@Column({ name: 'start_date', type: 'date' })
startDate!: Date;

@Column({ name: 'hardware_tier' })
hardwareTier!: string;

@Column()
status!: string;

@CreateDateColumn({ name: 'created_at' })
createdAt!: Date;
}