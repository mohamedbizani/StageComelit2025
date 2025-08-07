import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-reception-expedition',
  templateUrl: './reception-expedition.component.html',
  styleUrls: ['./reception-expedition.component.css']
})
export class ReceptionExpeditionComponent {
  constructor(private router: Router,public translateService: TranslateService) {}

  navigateToBacPalette(movementType: string) {
    this.router.navigate(['/bacpalette'], { queryParams: { movementType } });
  }
}