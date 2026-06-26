import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TimeConverterComponent } from './time_converter/time-converter.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TimeConverterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'proyecto_funciones';
}