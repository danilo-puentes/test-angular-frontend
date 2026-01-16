import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'tareas', pathMatch: 'full' },
  {
    path: 'tareas',
    loadComponent: () => import('./tasks/tasks.component').then(m => m.TasksComponent),
  },
];
