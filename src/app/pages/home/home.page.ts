import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Product } from '../../models/producto.model';
import { DataService } from '../../service/data.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class HomePage implements OnInit {
  // Definimos que nuestra variable local respeta la interfaz Product
  public itemList: Product[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    // Al cargar, consumimos los datos del servicio
    this.itemList = this.dataService.getProducts();
  }
}