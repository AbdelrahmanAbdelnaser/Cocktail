import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
@Component({
  selector: 'app-categories',
  imports: [FontAwesomeModule],
  templateUrl: './categories.html',
  styleUrl: './categories.scss',
})
export class Categories {
  arrowIcon = faArrowRight;
}
