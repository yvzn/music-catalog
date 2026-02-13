import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { MusicalWork } from './musical-work';
import { computed, inject } from '@angular/core';
import { CatalogService } from './catalog-service';

type CatalogSearchState = {
  isLoading: boolean;
  musicalWorks: MusicalWork[];
  activeMusicalWorkId: MusicalWork['id'] | undefined;
  editingMusicalWork: MusicalWork | undefined;
};

const initialState: CatalogSearchState = {
  isLoading: false,
  musicalWorks: [],
  activeMusicalWorkId: undefined,
  editingMusicalWork: undefined,
};

export const CatalogStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ activeMusicalWorkId, musicalWorks }) => ({
    activeMusicalWork: computed(() => activeMusicalWorkId() === undefined
      ? undefined
      : musicalWorks().find(work => work.id === activeMusicalWorkId())),
  })),
  withMethods((store, catalogService = inject(CatalogService)) => ({
    async loadAll(): Promise<void> {
      patchState(store, { isLoading: true });

      const musicalWorks = await catalogService.getAll();
      patchState(store, { musicalWorks, isLoading: false });
    },

    async setActiveMusicalWork(id?: MusicalWork['id']): Promise<void> {
      let musicalWorks = store.musicalWorks();
      if (musicalWorks.length === 0) {
        musicalWorks = await catalogService.getAll();
      }

      patchState(store, {musicalWorks, activeMusicalWorkId: id });
    },

    async updateMusicalWork(work: MusicalWork): Promise<void> {
      patchState(store, { isLoading: true });
      await catalogService.update(work);

      const musicalWorks = await catalogService.getAll();
      patchState(store, { musicalWorks, isLoading: false });
    }
  })
  ));
