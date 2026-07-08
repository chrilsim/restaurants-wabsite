import { NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [NgClass],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {


  @Input() text = 'Button';

  @Input() type: 'button' | 'submit' | 'reset' = 'button';

  @Input() color:
    | 'primary'
    | 'secondary'
    | 'success'
    | 'danger'
    | 'warning'
    | 'green'
    | 'white'
    = 'primary';

  @Input() disabled = false;
}
