import { Component } from '@angular/core';
import {IonApp, IonRouterOutlet, Platform} from '@ionic/angular/standalone';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
  constructor(private platform: Platform) {
    this.platform.ready().then(() => {
      requestAnimationFrame(() => {
        const currentBottom = getComputedStyle(document.documentElement)
          .getPropertyValue('--ion-safe-area-bottom')
          .trim();
        console.log(currentBottom);

        // If iOS incorrectly reports 0 on first load → fix it
        if (currentBottom === '0px' || currentBottom === '0') {
          document.documentElement.style.setProperty(
            '--ion-safe-area-bottom',
            'env(safe-area-inset-bottom)'
          );
        }
      });
  })
  }
}
