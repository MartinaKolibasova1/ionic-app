import {AfterViewInit, Component, OnInit, ViewChild} from '@angular/core';
import {IonIcon, IonTabBar, IonTabButton, IonTabs} from "@ionic/angular/standalone";
import {addIcons} from "ionicons";
import {library, playCircle, radio, search} from "ionicons/icons";
import {NgClass} from "@angular/common";
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.scss'],
  imports: [
    IonTabs,
    IonTabBar,
    IonTabButton,
    IonIcon,
    NgClass,
    RouterLink
  ]
})
export class TabsComponent implements AfterViewInit{
  selectedTab: any;
  @ViewChild('tabs', { static: false }) tabs!: IonTabs;

  constructor() {
    addIcons({ library, playCircle, radio, search });
  }

  ngAfterViewInit() {
    this.tabs.ionTabsDidChange.subscribe(event => {
      this.selectedTab = event.tab;
    });
  }

  setCurrentTab(): void {
    this.selectedTab = this.tabs.getSelected();
  }
}
