import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonList,
  IonItem,
  IonLabel,
  IonThumbnail,
  AlertController
} from '@ionic/angular';

import { CarritoService } from '../../services/carrito';

@Component({
  selector: 'app-carrito',
  templateUrl: './carrito.page.html',
  styleUrls: ['./carrito.page.scss'],
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonList,
    IonItem,
    IonLabel,
    IonThumbnail
  ],
})
export class CarritoPage {

  constructor(
    public carritoService: CarritoService,
    private alertController: AlertController
  ) {}

  async quitarProducto(index: number) {

    const alerta = await this.alertController.create({
      header: 'Eliminar producto',
      message: '¿Seguro que quieres eliminar este producto del carrito?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'confirm',
          handler: () => {
            this.carritoService.quitarProducto(index);
          }
        }
      ]
    });

    await alerta.present();
  }
}