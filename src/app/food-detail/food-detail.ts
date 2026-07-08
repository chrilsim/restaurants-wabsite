import { Component,CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Button } from "../shared/components/button/button";
@Component({
  selector: 'app-food-detail',
  imports: [MatIconModule, Button],
  templateUrl: './food-detail.html',
  styleUrl: './food-detail.css',
  schemas:[CUSTOM_ELEMENTS_SCHEMA]
})
export class FoodDetail {}
