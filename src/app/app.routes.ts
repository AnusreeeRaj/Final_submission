import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Component } from '@angular/core';
import { About } from './pages/about/about';
import { Customerlist } from './pages/customerlist/customerlist';

export const routes: Routes = [
   {path: '', redirectTo: 'home', pathMatch: 'full'},
   {path:'home', component:Home},
   {path:'about', component:About},
   {path:'customerlist', component:Customerlist},
   
];
