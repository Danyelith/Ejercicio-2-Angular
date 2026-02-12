// coloqué una interfaz para decir qué datos va a recibir el worker
interface WorkerPrice {
  currentPrice: number; // en este caso solo el precio actual de la criptomoneda
}

// lo coloqué para poder recibir los precios que se envían al worker
addEventListener('message', ({ data }) => { 

  // guarda los precios que se mandan deesde el componente
  const precios: WorkerPrice[] = data;
  
  // calculé la suma de todos los precios
  const suma = precios.reduce( 
  //para ir sumando uno por uno
    (acc, p) => acc + p.currentPrice, 
    0
  );

  // calculé el promedio de los precios
  const promedio = precios.length 
   // si hay precios, divido la suma entre cantidad
    ? suma / precios.length 
   //si no hay precios, se deja el promedio en 0
    : 0; 

  // calculé la varianza para saber qué tanto cambian los precios
  const varianza = precios.length
    ? precios.reduce(
       // si hay datos, hago el cálculo
        (acc, p) => acc + Math.pow(p.currentPrice - promedio, 2), 
        0
      ) / precios.length
       // si no hay, dejo la varianza en 0
    : 0;  

  // aquí saqué la volatilidad usando la raíz cuadrada de la varianza
  const volatilidad = Math.sqrt(varianza);

  // se envía el promedio y la volatilidad de vuelta
  postMessage({ 
    promedio,
    volatilidad
  });
});
