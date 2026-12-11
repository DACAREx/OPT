
import { Injectable } from '@angular/core';
import { Producto } from '../interfaces/producto';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {

  productos: Producto[] = [];

  constructor() {}

  agregarProducto(producto: Producto) {
    this.productos.push(producto);
  }

  calcularTotal(): number {
    let total = 0;

    for (let producto of this.productos) {
      total += producto.precio;
    }

    return total;
  }
  quitarProducto(index: number) {
  this.productos.splice(index, 1);
}
}
