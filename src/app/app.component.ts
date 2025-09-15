import {Component} from '@angular/core';
import {CarContainerComponent} from './components/car-container/car-container.component';

@Component({
  selector: 'app-root',
  imports: [
    CarContainerComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular-lessons';
  userId: number;

  getUserId(userId: number) {
    this.userId = userId
  }
}
