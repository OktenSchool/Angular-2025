import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {CarService} from '../../../services/car.service';

@Component({
  selector: 'app-car-form',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './car-form.component.html',
  styleUrl: './car-form.component.css'
})
export class CarFormComponent implements OnInit {
  @Output()
  getTrigger = new EventEmitter<boolean>()

  form: FormGroup;
  trigger: boolean;

  constructor(private carService: CarService) {
  }

  ngOnInit(): void {
    this.initForm()
  }

  private initForm(): void {
    this.form = new FormGroup({
      brand: new FormControl(),
      price: new FormControl(),
      year: new FormControl()
    })
  }

  save() {
    this.carService.create(this.form.getRawValue()).subscribe(() => {
      this.getTrigger.emit(!this.trigger)
      this.trigger = !this.trigger
    })
  }
}
