import { Component } from '@angular/core';

import { Routes } from '@angular/router';
import { Register}from './pages/register/register';
import { Login } from './pages/login/login';
import { Products } from './pages/products/products';
import { Contect } from './pages/contact/contect';
import { Dashboard } from './pages/dashboard/dashboard';
import { About } from './pages/about/about';
import { Cart } from './pages/cart/cart';


export const routes: Routes = [
  {path:"",component:Register},
  {path:"login",component:Login},
  {path:"about",component:About},
  {path:"products",component:Products},
  {path:"contect",component:Contect},
  {path:"dashboard",component:Dashboard},
  {path:"cart",component:Cart},
];
