import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-registartion',
  imports: [FontAwesomeModule],
  templateUrl: './registartion.html',
  styleUrl: './registartion.scss',
})
export class Registartion {
  arrowIcon = faArrowRight;
}
