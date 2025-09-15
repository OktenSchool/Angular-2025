import {Component, OnInit} from '@angular/core';
import {ICar} from '../../../interfaces/car.interface';
import {CarService} from '../../../services/car.service';
import {CarComponent} from '../car/car.component';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-cars',
  imports: [
    CarComponent,
    NgForOf
  ],
  templateUrl: './cars.component.html',
  styleUrl: './cars.component.css'
})
export class CarsComponent implements OnInit {
  cars: ICar[]

  constructor(private carService: CarService) {
  }

  ngOnInit(): void {
    this.carService.getAll().subscribe(cars => this.cars = cars)
  }

}
