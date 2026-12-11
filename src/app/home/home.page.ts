import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonButton,
  IonButtons,
  IonIcon,
  IonInput,
  IonTextarea,
  IonItem,
  IonLabel
} from '@ionic/angular';

import { Producto } from '../interfaces/producto';
import { ProductoItemComponent } from '../components/producto-item/producto-item.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonGrid,
    IonRow,
    IonCol,
    IonButton,
    IonButtons,
    IonIcon,
    IonInput,
    IonTextarea,
    IonItem,
    IonLabel,
    ProductoItemComponent,
    RouterLink
  ],
})
export class HomePage {

  productos: Producto[] = [
    {
      nombre: 'iPhone 15',
      descripcion: 'Móvil Apple de 128 GB',
      precio: 799,
      imagen: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500'
    },
    {
      nombre: 'Portátil ASUS',
      descripcion: 'Ordenador portátil para trabajar y jugar',
      precio: 999,
      imagen: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500'
    },
    {
      nombre: 'Auriculares Sony',
      descripcion: 'Auriculares inalámbricos',
      precio: 149,
      imagen: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
    }
  ];

  mostrarFormulario = false;

  nuevoProducto: Producto = {
    nombre: '',
    descripcion: '',
    precio: 0,
    imagen: ''
  };

  agregarProducto() {
    this.productos.push({ ...this.nuevoProducto });

    this.nuevoProducto = {
      nombre: '',
      descripcion: '',
      precio: 0,
      imagen: ''
    };

    this.mostrarFormulario = false;
  }
}