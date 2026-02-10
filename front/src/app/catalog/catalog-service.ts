import { Injectable } from '@angular/core';
import { MusicalWork } from './musical-work';

@Injectable({
  providedIn: 'root',
})
export class CatalogService {
  async getAll(): Promise<MusicalWork[]> {

    // Simulate an API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: '1', title: 'Bohemian Rhapsody', artist: 'Queen', year: 1975 },
          { id: '2', title: 'Imagine', artist: 'John Lennon', year: 1971 },
          { id: '3', title: 'Stairway to Heaven', artist: 'Led Zeppelin', year: 1971 },
        ]);
      }, 200);
    });
  }
}
