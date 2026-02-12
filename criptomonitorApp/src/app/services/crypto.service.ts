// importé injectable para poder crear un servicio
import { Injectable } from '@angular/core';

// aquí importé signal para guardar datos que cambian
// computed para sacar datos a partir de otros
// WritableSignal para poder modificar esos datos
import { signal, computed, WritableSignal } from '@angular/core'; 

// coloque cómo va a ser cada criptomoneda, con su nombre, precio actual y porcentaje de cambio
export interface CryptoPrice {
  cryptoName: string;
  currentPrice: number;
  changePercent: number;
}

// esta es la clase del servicio que maneja los precios de las criptomonedas
@Injectable({ providedIn: 'root' })
export class CryptoService {


  // guarda la lista inicial de criptomonedas, cada una empieza con un precio y sin cambios
  readonly rawPrices: WritableSignal<CryptoPrice[]> = signal([
    { cryptoName: 'Bitcoin (BTC)', currentPrice: 65000, changePercent: 0},
    { cryptoName: 'Dash (DASH)', currentPrice: 30, changePercent: 0 },
    { cryptoName: 'Cardano (ADA)', currentPrice: 0.25, changePercent: 0 },
    { cryptoName: 'XRP', currentPrice: 1.25, changePercent: 0 },
    { cryptoName: 'Litecoin (LTC)', currentPrice: 50, changePercent: 0 },
    { cryptoName: 'Ether (ETH)', currentPrice: 2000, changePercent: 0 },
  ]);

  // saca solo las criptomonedas que subieron más del 5% y las ordené de la que más subió a la que menos
  readonly topGainers = computed(() =>
    this.rawPrices()
      .filter(p => p.changePercent > 0)
      .sort((a, b) => b.changePercent - a.changePercent)
  );

  // llama esta función para que empiece a cambiar los precios
  constructor() {
    this.startFeed();
  }

  private startFeed() {
    setInterval(() => {
      this.rawPrices.update(prices =>
        prices.map(p => {
        // genera un número aleatorio para simular que el precio sube o baja
          const factor = 1 + (Math.random() - 0.5) * 0.1;
          const newPrice = p.currentPrice * factor;

          // devuelve la criptomoneda con el precio actualizado y calculo cuánto cambió en porcentaje
          return {
            ...p,
            currentPrice: newPrice,
            changePercent: ((newPrice - p.currentPrice) / p.currentPrice) * 100
          };
        })
      );
    }, 200); // hace que los precios se actualicen cada 200 milisegundos
  }
}

