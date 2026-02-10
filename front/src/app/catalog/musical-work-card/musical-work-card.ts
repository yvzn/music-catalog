import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MusicalWork } from '../musical-work';

@Component({
  selector: 'app-musical-work-card',
  imports: [CommonModule],
  templateUrl: './musical-work-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MusicalWorkCard {
  work = input.required<MusicalWork>();
}
