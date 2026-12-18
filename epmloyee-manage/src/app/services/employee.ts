
import { Injectable } from '@angular/core';

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  designation: string;
}

export interface Task {
  id: number;
  title: string;
  status: 'Pending' | 'In Progress' | 'Completed';
}

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  employees: Employee[] = [
    {
      id: 1,
      name: 'Rahul',
      email: 'rahul@gmail.com',
      department: 'IT',
      designation: 'Developer'
    },
    {
      id: 2,
      name: 'Priya',
      email: 'priya@gmail.com',
      department: 'HR',
      designation: 'HR Manager'
    },
    {
      id: 3,
      name: 'Kiran',
      email: 'kiran@gmail.com',
      department: 'IT',
      designation: 'Tester'
    },
    {
      id: 4,
      name: 'Suresh',
      email: 'suresh@gmail.com',
      department: 'Finance',
      designation: 'Accountant'
    },
    {
      id: 5,
      name: 'Anjali',
      email: 'anjali@gmail.com',
      department: 'IT',
      designation: 'Designer'
    }
  ];

  tasks: Task[] = [
    {
      id: 1,
      title: 'Complete Angular Project',
      status: 'In Progress'
    },
    {
      id: 2,
      title: 'Prepare Documentation',
      status: 'Pending'
    },
    {
      id: 3,
      title: 'Submit Daily Report',
      status: 'Completed'
    }
  ];

  getEmployees(): Employee[] {
    return this.employees;
  }

  getTasks(): Task[] {
    return this.tasks;
  }

  addEmployee(employee: Employee): void {
    this.employees.push(employee);
  }

  updateEmployee(id: number, updatedEmployee: Employee): void {

    const index = this.employees.findIndex(e => e.id === id);

    if (index !== -1) {
      this.employees[index] = updatedEmployee;
    }
  }

  deleteEmployee(id: number): void {

    this.employees = this.employees.filter(
      e => e.id !== id
    );
  }
}
