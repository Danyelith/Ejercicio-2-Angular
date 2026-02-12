// importé injectable para poder crear un servicio
// signal y writableSignal para guardar datos que van cambiando
import { Injectable, signal, WritableSignal } from '@angular/core';

// importé CryptoPrice para saber cómo vienen los precios
import { CryptoPrice } from './crypto.service'; 

// esta es la clase del servicio que se encarga del worker
@Injectable({ providedIn: 'root' })
export class WorkerService {

  // guarda el promedio y la volatilidad que calcula el worker
  private _stats: WritableSignal<{ promedio: number; volatilidad: number }> =
    signal({ promedio: 0, volatilidad: 0 });

  // aquí expongo los datos solo para leerlos, no para cambiarlos
  readonly stats = this._stats.asReadonly();

  // guardé el worker que hará los cálculos
  private worker: Worker | undefined;

  // verifiqué que el navegador soporte workers
  constructor() {
    if (typeof Worker !== 'undefined') {
      // creé el worker y le digo qué archivo usar
      this.worker = new Worker(new URL('../workers/price.worker.ts', import.meta.url));

      // cuando reciba los datos que envía el worker, los guardo en stats
      this.worker.onmessage = ({ data }) => {
        this._stats.set(data);
      };
    }
  }

  // si no existe el worker, no hace nada
  updatePrices(prices: CryptoPrice[]) {
    if (!this.worker) return;

    // aquí solo envío al worker los precios, no toda la información
    const workerData = prices.map(p => ({ currentPrice: p.currentPrice }));
    this.worker.postMessage(workerData); // envié los precios al worker para que haga los cálculos
  }
}
