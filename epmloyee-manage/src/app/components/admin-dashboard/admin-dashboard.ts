
import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { RouterLink } from '@angular/router';

import { AuthService } from '../../services/auth';

import { EmployeeService } from '../../services/employee';

import { EmployeeListComponent } from '../employee-list/employee-list';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    EmployeeListComponent
  ],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {

  constructor(
    public authService: AuthService,
    public employeeService: EmployeeService
  ) {}

  get totalEmployees(): number {

    return this.employeeService.getEmployees().length;

  }

}
