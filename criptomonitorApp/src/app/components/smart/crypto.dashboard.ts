// importé todo lo necesario para este componente, como servicios y módulos
import { Component, ChangeDetectionStrategy, effect, signal, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { CryptoService } from '../../services/crypto.service';
import { WorkerService } from '../../services/worker.service';
 // aquí estoy importando el componente que muestra las tarjetas de criptomonedas
import { CryptoCard } from '../dumb/crypto.card';

@Component({
  // este es el nombre que use para poner el componente en la página
  selector: 'app-crypto-dashboard',

  // indica que no necesita otros módulos para poder funcionar
  standalone: true, 

  // añado módulos comunes y el componente que muestra las criptomonedas
  imports: [CommonModule, CryptoCard], 

  // es el archivo de la plantilla html con la estructura visual
  templateUrl: './crypto-dashboard.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})

// coloqué un signal que guarde el precio de alerta (umbral) en el que se pueda modificar
export class CryptoDashboard {
  // lo inicialice con 1
  precioAlerta = signal(1); 

  // coloqué el servicio para obtener los precios de las criptos
  private cryptoService = inject(CryptoService);
  
  // coloqué el servicio para hacer cálculos con el worker
  private workerService = inject(WorkerService);

  // se traen las estadísticas de promedio y volatilidad desde el worker
  stats = this.workerService.stats;


    // coloqué un efecto que actualice los precios cada vez que se cambian en el servicio
      constructor() {
      effect(() => {

      // llamé al servicio para actualizar los precios
      this.workerService.updatePrices(this.cryptoService.rawPrices()); 
    });
  }

  // con esta función me trae los precios de las criptomonedas
      rawPrices() {
      return this.cryptoService.rawPrices();
    }

  // esto quiere decir, que las criptomonedas se rendericen solo cuando sea necesario.
      trackByName(_: number, crypto: any) {

  // hace que el nombre de la criptomoneda vuelva para que se muestre solo cuando haga falta.
     return crypto.cryptoName;
  }
}

