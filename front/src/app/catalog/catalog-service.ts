import { Injectable } from '@angular/core';
import { MusicalWork } from './musical-work';

let mockMusicalWorks: MusicalWork[] = [
  { id: '1', title: 'Bohemian Rhapsody', artist: 'Queen', year: 1975 },
  { id: '2', title: 'Imagine', artist: 'John Lennon', year: 1971 },
  { id: '3', title: 'Stairway to Heaven', artist: 'Led Zeppelin', year: 1971 },
];

@Injectable({
  providedIn: 'root',
})
export class CatalogService {
  async getAll(): Promise<MusicalWork[]> {

    // Simulate an API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockMusicalWorks);
      }, 200);
    });
  }

  async update(work: MusicalWork): Promise<MusicalWork> {
    return new Promise((resolve) => {
      setTimeout(() => {
        mockMusicalWorks = mockMusicalWorks.map(w => w.id === work.id ? work : w);
        resolve(work);
      }, 200);
    });
  }
}
