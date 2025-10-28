import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';

@Component({
  selector: 'app-streams',
  templateUrl: 'streams.page.html',
  styleUrls: ['streams.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent],
})
export class StreamsPage {
  constructor() {}
}
