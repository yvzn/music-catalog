import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { MusicalWorkCard } from "../musical-work-card/musical-work-card";
import { CatalogStore } from '../catalog-store';

@Component({
  selector: 'app-musical-work-details',
  imports: [MusicalWorkCard, RouterLink],
  templateUrl: './musical-work-details.html',
})
export class MusicalWorkDetails implements OnInit {
  readonly store = inject(CatalogStore);
  private activatedRoute = inject(ActivatedRoute);
  private destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.activatedRoute.params.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
      const id = params['id'];
      this.store.setActiveMusicalWork(id);
    });
  }
}
