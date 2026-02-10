import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { CatalogStore } from '../catalog-store';
import { MusicalWorkCard } from '../musical-work-card/musical-work-card';

@Component({
  selector: 'app-musical-work-list',
  imports: [CommonModule, RouterLink, MusicalWorkCard],
  templateUrl: './musical-work-list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MusicalWorkList implements OnInit {
  readonly store = inject(CatalogStore);

  ngOnInit(): void {
    this.store.loadAll();
  }
}
