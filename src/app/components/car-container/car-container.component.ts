import {Component} from '@angular/core';
import {CarFormComponent} from './car-form/car-form.component';
import {CarsComponent} from './cars/cars.component';

@Component({
  selector: 'app-car-container',
  imports: [
    CarFormComponent,
    CarsComponent
  ],
  templateUrl: './car-container.component.html',
  styleUrl: './car-container.component.css'
})
export class CarContainerComponent {
  trigger: boolean;

  getTrigger(trigger: boolean) {
    this.trigger = trigger
  }
}
