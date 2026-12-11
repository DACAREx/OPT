import { Component } from '@angular/core';
import { SettingsService } from '../../services/settings';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonList,
  IonListHeader,
  IonItem,
  IonLabel,
  IonToggle,
  IonButtons,
  IonBackButton
} from '@ionic/angular';

@Component({
  selector: 'app-ajustes',
  templateUrl: './ajustes.page.html',
  styleUrls: ['./ajustes.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonList,
    IonListHeader,
    IonItem,
    IonLabel,
    IonToggle,
    IonButtons,
    IonBackButton
  ]
})
export class AjustesPage {

  constructor(public settingsService: SettingsService) {}

  onToggleChange(event: any) {
    const isChecked = event.detail.checked;
    this.settingsService.setDarkMode(isChecked);
  }

}