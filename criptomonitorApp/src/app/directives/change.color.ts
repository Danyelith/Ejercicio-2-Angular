// importé directive para crear una directiva personalizada
// elementRef y Renderer2 para modificar la apariencia del HTML
// input para recibir los datos desde fuera y OnChanges para detectar esos cambios
import { Directive, ElementRef, Renderer2, Input, OnChanges, SimpleChanges, inject} from '@angular/core';


// esta es la directiva, la use en cualquier elemento HTML con el nombre "appChangeColor"
@Directive({ 
    selector: '[appChangeColor]',
    standalone: true // indica que no necesita otros módulos para poder funcionar
})

// esta es la clase que va implementar la directiva
export class ChangeColorDirective implements OnChanges {

    // se recibe el precio como input, va a cambiar dependiendo de si sube o baja
    @Input() precio!: number;

    // se puede obtener lo necesario para cambiar el estilo del HTML 
    private el = inject(ElementRef);
    private renderer = inject(Renderer2);

    // guarda el precio anterior para saber si subió o bajó
    private precioAnterior: number | null = null;

    // si el precio no está definido, no hace nada 
          
    ngOnChanges(changes: SimpleChanges): void {
      if (this.precio === undefined) return;

      // si es la primera vez que asigno un precio, lo guardo y salgo
      if (this.precioAnterior === null) {
        this.precioAnterior = this.precio;
        return;
      }

      let color = '';  // guarda el color para cambiar el estilo

      // determina el color según el cambio del precio
      if (this.precio > this.precioAnterior) {
        color = 'green'; //si el precio sube, el color será verde
        } else if (this.precio < this.precioAnterior) {
        color = 'red'; //si baja, rojo
        } else {
        return; //si no cambia, no hace nada
      }

      // cambia el precio anterior para que se actualice la próxima vez.
        this.precioAnterior = this.precio;

        // cambia el color del texto del elemento
        this.renderer.setStyle(this.el.nativeElement, 'color', color);

        // añadí una clase para que el cambio sea visible, como una animación
        this.renderer.addClass(this.el.nativeElement, 'flash'); 

        // después de medio segundo, se quita la animación flash
        setTimeout(() => this.renderer.removeClass(this.el.nativeElement, 'flash'), 500);
      }
    }
