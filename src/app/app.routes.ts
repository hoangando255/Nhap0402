import { Routes } from '@angular/router';
import {SignalComponent} from './signal/signal';
import {TodoComponent} from './list-todo/todo.component';

export const routes: Routes = [
  {path:'signal', component : SignalComponent },
  {path:'list', component: TodoComponent},
  {path: '', redirectTo: 'list', pathMatch: 'full'},
];
