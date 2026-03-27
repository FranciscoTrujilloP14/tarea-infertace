import { Injectable } from '@angular/core';
import { Product } from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private products: Product[] = [
    {
      id: '1',
      name: 'Tenis Deportivos',
      description: 'Ideales para correr maratones con máxima comodidad.',
      price: 89.99,
      imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'
    },
    {
      id: '2',
      name: 'Reloj Inteligente',
      description: 'Monitoreo de salud y notificaciones en tiempo real.',
      price: 150.00,
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'
    }
  ];

  getProducts(): Product[] {
    return this.products;
  }
}