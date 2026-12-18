
import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  Employee,
  EmployeeService
} from '../../services/employee';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeListComponent {

  employees: Employee[] = [];

  constructor(
    private employeeService: EmployeeService
  ) {

    this.loadEmployees();

  }

  loadEmployees(): void {

    this.employees = this.employeeService.getEmployees();

  }

  addEmployee(): void {

    const name = prompt('Enter employee name');

    if (!name || !name.trim()) {
      return;
    }

    const email = prompt('Enter employee email');

    if (!email || !email.trim()) {
      return;
    }

    const department = prompt('Enter department');

    if (!department || !department.trim()) {
      return;
    }

    const designation = prompt('Enter designation');

    if (!designation || !designation.trim()) {
      return;
    }

    const newEmployee: Employee = {

      id: Math.max(0, ...this.employees.map(e => e.id)) + 1,

      name: name.trim(),

      email: email.trim(),

      department: department.trim(),

      designation: designation.trim()

    };

    this.employeeService.addEmployee(newEmployee);

    this.loadEmployees();

  }

  editEmployee(employee: Employee): void {

    const name = prompt('Enter new employee name', employee.name);

    if (!name || !name.trim()) {
      return;
    }

    const updatedEmployee: Employee = {

      ...employee,

      name: name.trim()

    };

    this.employeeService.updateEmployee(
      employee.id,
      updatedEmployee
    );

    this.loadEmployees();

  }

  deleteEmployee(id: number): void {

    const confirmDelete = confirm(
      'Are you sure you want to delete this employee?'
    );

    if (confirmDelete) {

      this.employeeService.deleteEmployee(id);

      this.loadEmployees();

    }

  }
}
