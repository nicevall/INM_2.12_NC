import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/registro',
        pathMatch: 'full'
    },
    {
        path: 'registro',
        loadComponent: () => import('./registro/registro').then(m => m.Registro)
        //                              ↑ SIN .component
    },
    {
        path: 'usuarios',
        loadComponent: () => import('./usuarios/usuarios').then(m => m.Usuarios)
        //                              ↑ SIN .component
    },
    {
        path: 'dashboard',
        loadComponent: () => import('./registro/registro').then(m => m.Registro)
    },
    {
        path: 'configuracion',
        loadComponent: () => import('./registro/registro').then(m => m.Registro)
    }
];