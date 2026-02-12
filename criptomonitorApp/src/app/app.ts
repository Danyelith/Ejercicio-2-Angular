import { Component, signal } from '@angular/core';
// importé el componente principal cuando creé el dashboard.html de criptomonedas
import { CryptoDashboard } from './components/smart/crypto.dashboard';

@Component({
  selector: 'app-root',
  standalone: true, // puse standalone para no usar módulos y que el componente funcione solo
  imports: [CryptoDashboard], // aquí indico que este componente usa el componente CryptoDashboard
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})

export class App {
  title = signal('Mini aplicación de Criptoactivos');
}
