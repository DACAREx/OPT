import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonImg,
  ToastController
} from '@ionic/angular';

import { Producto } from '../../interfaces/producto';
import { CarritoService } from '../../services/carrito';

@Component({
  selector: 'app-producto-item',
  templateUrl: './producto-item.component.html',
  styleUrls: ['./producto-item.component.scss'],
  imports: [
    CommonModule,
    IonButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonImg
  ],
})
export class ProductoItemComponent {
  @Input() producto!: Producto;

  constructor(
    private carritoService: CarritoService,
    private toastController: ToastController
  ) {}

  async agregarAlCarrito() {
    this.carritoService.agregarProducto(this.producto);

    const toast = await this.toastController.create({
      message: '¡Producto añadido al carrito!',
      duration: 2000,
      position: 'bottom',
      color: 'success'
    });

    await toast.present();
  }
}