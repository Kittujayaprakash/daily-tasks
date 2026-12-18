
import { inject } from '@angular/core';

import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);

  const router = inject(Router);

  // Check login status

  if (!authService.isLoggedIn()) {

    router.navigate(['/login']);

    return false;

  }

  // Get required role

  const requiredRole = route.data['role'];

  // Get logged-in role

  const userRole = authService.getRole();

  // Check role

  if (requiredRole && userRole !== requiredRole) {

    router.navigate(['/unauthorized']);

    return false;

  }

  return true;

};
