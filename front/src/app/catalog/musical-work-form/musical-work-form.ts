import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MusicalWork } from '../musical-work';
import { form, FormField } from '@angular/forms/signals';
import { CatalogStore } from '../catalog-store';

@Component({
  selector: 'app-musical-work-form',
  imports: [CommonModule, RouterModule, FormField],
  templateUrl: './musical-work-form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MusicalWorkForm {
  readonly store = inject(CatalogStore);
  private readonly router = inject(Router);

  private model = signal<MusicalWork>({
    id: '',
    title: '',
    artist: '',
    year: 1900
  });

  form = form(this.model);

  constructor() {
    effect(() => {
      const activeMusicalWork = this.store.activeMusicalWork();
      if (activeMusicalWork) {
        this.model.set(activeMusicalWork);
      }
    });
  }

  save($event: SubmitEvent): void {
    $event.preventDefault();
    if (this.form().valid()) {
      this.store.updateMusicalWork(this.form().value());
      this.router.navigate(['/musical-works', this.form().value().id]);
    }
  }
}
