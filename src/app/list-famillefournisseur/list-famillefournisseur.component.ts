import { Component, OnInit } from '@angular/core';
import { UserService } from '../service/user.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationManagerService } from '../service/notification-manager-service.service';
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-list-famillefournisseur',
  templateUrl: './list-famillefournisseur.component.html',
  styleUrls: ['./list-famillefournisseur.component.css']
})
export class ListFamillefournisseurComponent implements OnInit {
  famillefournisseurs: any[] = [];
  errorMessage: string = '';
  currentPage: number = 1; // Page actuelle
  itemsPerPage: number = 5; // 5 lignes par page
  totalPages: number = 1; // Nombre total de pages

  constructor(
    private userService: UserService,
    public router: Router,
    private route: ActivatedRoute,
    private notificationManager: NotificationManagerService,
    public translateService: TranslateService
  ) {}

  ngOnInit() {
    this.loadFamilleFournisseurs();
  }

  loadFamilleFournisseurs() {
    this.userService.getFamilleFournisseurs().subscribe(
      (data: any[]) => {
        this.famillefournisseurs = data;
        this.updatePagination(); // Mettre à jour la pagination après chargement
        console.log('Famille fournisseur data structure:', data);
        this.notificationManager.addNotification(`Famille Fournisseurs chargés avec succès à ${new Date().toLocaleTimeString()}`);
      },
      (error) => {
        this.errorMessage = 'Failed to load Famille fournisseurs. Please try again.';
        console.error('Error loading Famille fournisseurs:', error);
        this.notificationManager.addNotification(`Échec du chargement des Famille Fournisseurs à ${new Date().toLocaleTimeString()}`);
      }
    );
  }

  // Mettre à jour la pagination
  updatePagination() {
    this.totalPages = Math.ceil(this.famillefournisseurs.length / this.itemsPerPage);
    this.currentPage = this.currentPage > this.totalPages ? this.totalPages : this.currentPage;
  }

  // Obtenir les famillefournisseurs de la page actuelle
  getPagedFamilleFournisseurs() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.famillefournisseurs.slice(startIndex, endIndex);
  }

  // Changer de page
  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  // Page précédente
  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  // Page suivante
  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  editFamilleFournisseur(id: number) {
    this.router.navigate([`/updatefamillefournisseur/${id}`]);
  }

  deleteFamilleFournisseur(id: number) {
    if (confirm('Are you sure you want to delete this Famille fournisseur?')) {
      this.userService.deleteFamilleFournisseur(id).subscribe(
        () => {
          this.famillefournisseurs = this.famillefournisseurs.filter(famillefournisseur => famillefournisseur.id !== id);
          this.updatePagination(); // Mettre à jour la pagination après suppression
          this.errorMessage = 'Famille fournisseur deleted successfully.';
          setTimeout(() => (this.errorMessage = ''), 3000);
          this.notificationManager.addNotification(`Famille Fournisseur ID ${id} supprimé à ${new Date().toLocaleTimeString()}`);
        },
        (error) => {
          this.errorMessage = 'Failed to delete Famille fournisseur.';
          console.error('Error deleting Famille fournisseur:', error);
          this.notificationManager.addNotification(`Échec de la suppression du Famille Fournisseur ID ${id} à ${new Date().toLocaleTimeString()}`);
        }
      );
    }
  }

  // Méthode pour générer les numéros de page
  getPageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }
}