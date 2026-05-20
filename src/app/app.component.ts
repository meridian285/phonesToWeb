import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {PhonesComponent} from './phones/phones.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    PhonesComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  standalone: true
})
export class AppComponent {

}
