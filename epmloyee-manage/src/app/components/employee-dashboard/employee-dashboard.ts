
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';
import { EmployeeService, Task } from '../../services/employee';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css'
})
export class EmployeeDashboardComponent implements OnInit {

  tasks: Task[] = [];

  constructor(
    public authService: AuthService,
    public employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    this.tasks = this.employeeService.getTasks();
  }

  get employeeName(): string {
    return this.authService.getUser()?.name || 'Employee';
  }
}
