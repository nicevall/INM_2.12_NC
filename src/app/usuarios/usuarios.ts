import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: string;
  fechaRegistro: Date;
  estado: string;
}

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatDialogModule,
    MatChipsModule,
    MatTooltipModule
  ],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.scss'
})
export class Usuarios implements OnInit {
  displayedColumns: string[] = ['id', 'nombre', 'email', 'rol', 'fechaRegistro', 'estado', 'acciones'];
  dataSource: Usuario[] = [];

  constructor(public dialog: MatDialog) { }

  ngOnInit() {
    this.dataSource = [
      {
        id: 1,
        nombre: 'Juan Pérez',
        email: 'juan.perez@example.com',
        rol: 'Administrador',
        fechaRegistro: new Date('2024-01-15'),
        estado: 'Activo'
      },
      {
        id: 2,
        nombre: 'María González',
        email: 'maria.gonzalez@example.com',
        rol: 'Editor',
        fechaRegistro: new Date('2024-02-20'),
        estado: 'Activo'
      },
      {
        id: 3,
        nombre: 'Carlos Ramírez',
        email: 'carlos.ramirez@example.com',
        rol: 'Usuario',
        fechaRegistro: new Date('2024-03-10'),
        estado: 'Inactivo'
      },
      {
        id: 4,
        nombre: 'Ana Martínez',
        email: 'ana.martinez@example.com',
        rol: 'Visualizador',
        fechaRegistro: new Date('2024-04-05'),
        estado: 'Activo'
      },
      {
        id: 5,
        nombre: 'Luis Torres',
        email: 'luis.torres@example.com',
        rol: 'Editor',
        fechaRegistro: new Date('2024-05-12'),
        estado: 'Activo'
      }
    ];
  }

  verDetalles(usuario: Usuario) {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      width: '450px',
      data: {
        title: 'Detalles del Usuario',
        message: `
          <strong>ID:</strong> ${usuario.id}<br>
          <strong>Nombre:</strong> ${usuario.nombre}<br>
          <strong>Email:</strong> ${usuario.email}<br>
          <strong>Rol:</strong> ${usuario.rol}<br>
          <strong>Fecha de Registro:</strong> ${usuario.fechaRegistro.toLocaleDateString()}<br>
          <strong>Estado:</strong> ${usuario.estado}
        `,
        confirmText: 'Cerrar',
        cancelText: null
      }
    });
  }

  eliminarUsuario(usuario: Usuario) {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      width: '400px',
      data: {
        title: 'Confirmar Eliminación',
        message: `¿Estás seguro de que deseas eliminar al usuario <strong>${usuario.nombre}</strong>? Esta acción no se puede deshacer.`,
        confirmText: 'Eliminar',
        cancelText: 'Cancelar'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.dataSource = this.dataSource.filter(u => u.id !== usuario.id);
        console.log('Usuario eliminado:', usuario);
      }
    });
  }

  getRolColor(rol: string): string {
    const colors: { [key: string]: string } = {
      'Administrador': 'primary',
      'Editor': 'accent',
      'Usuario': '',
      'Visualizador': ''
    };
    return colors[rol] || '';
  }

  getEstadoColor(estado: string): string {
    return estado === 'Activo' ? 'primary' : 'warn';
  }
}