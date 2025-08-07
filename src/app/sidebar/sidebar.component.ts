import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  constructor(
    private cdr: ChangeDetectorRef,
    public translateService: TranslateService // Injection publique
  ) {}

  ngOnInit() {
    // Abonnement à l'événement de changement de langue
    this.translateService.languageChanged.subscribe(() => {
      this.cdr.detectChanges(); // Forcer la mise à jour de la vue
    });
  }

  isAdmin(): boolean {
    const role = localStorage.getItem('role')?.toLowerCase();
    return role === 'admin';
  }

  isFournisseurOrUserComelit(): boolean {
    const role = localStorage.getItem('role')?.toLowerCase();
    return role === 'fournisseur' || role === 'user comelit';
  }
}