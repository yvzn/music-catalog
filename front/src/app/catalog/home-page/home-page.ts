import { Component } from '@angular/core';
import { MusicalWorkList } from "../musical-work-list/musical-work-list";

@Component({
  selector: 'app-home-page',
  imports: [MusicalWorkList],
  templateUrl: './home-page.html',
})
export class HomePage {

}
