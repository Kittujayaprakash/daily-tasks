
import { Injectable } from '@angular/core';

export interface User {
  email: string;
  password: string;
  role: 'ADMIN' | 'EMPLOYEE';
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private users: User[] = [
    {
      email: 'admin@gmail.com',
      password: 'Admin@123',
      role: 'ADMIN',
      name: 'Administrator'
    },
    {
      email: 'employee@gmail.com',
      password: 'Employee@123',
      role: 'EMPLOYEE',
      name: 'John Employee'
    }
  ];

  login(email: string, password: string): User | null {

    const user = this.users.find(
      u => u.email === email && u.password === password
    );

    if (user) {

      const loggedInUser = {
        email: user.email,
        role: user.role,
        name: user.name
      };

      localStorage.setItem(
        'currentUser',
        JSON.stringify(loggedInUser)
      );

      return user;
    }

    return null;
  }

  getUser(): any {

    const user = localStorage.getItem('currentUser');

    return user ? JSON.parse(user) : null;
  }

  getRole(): string | null {

    const user = this.getUser();

    return user ? user.role : null;
  }

  isLoggedIn(): boolean {

    return this.getUser() !== null;
  }

  logout(): void {

    localStorage.removeItem('currentUser');
  }
}
