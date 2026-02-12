import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
// importé CryptoPrice para saber cómo viene la información de cada criptomoneda
import { CryptoPrice } from '../../services/crypto.service';
// importé esta directiva que cambia el color cuando el precio sube o baja
import { ChangeColorDirective } from '../../directives/change.color';


@Component({
  selector: 'app-crypto-card', // este es el nombre del componente
  standalone: true, // indica que no necesita otros módulos para poder funcionar
  imports: [CommonModule, ChangeColorDirective], // añado módulos y la directiva para cambiar el color
  templateUrl: './crypto-card.html', // indica el archivo HTML del componente
  changeDetection: ChangeDetectionStrategy.OnPush // el componente se actualiza solo cuando cambian los datos
})
export class CryptoCard {
  // esto quiere decir que recibe la información de la criptomoneda desde el componente principal
  @Input() crypto!: CryptoPrice;
  @Input() umbralAlerta!: number; // se recibe el precio de alerta que coloca el usuario
 
 // se verifica si el precio actual supera el precio de alerta
 get alerta() { 
    // si el precio es mayor o igual al umbral, devuelve verdadero
    return this.crypto.currentPrice >= this.umbralAlerta;

  }
} 