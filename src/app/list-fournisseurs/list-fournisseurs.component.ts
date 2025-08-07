import { Component, OnInit } from '@angular/core';
import { UserService } from '../service/user.service';
import { Router, ActivatedRoute } from '@angular/router';
import { NotificationManagerService } from '../service/notification-manager-service.service';
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-list-fournisseurs',
  templateUrl: './list-fournisseurs.component.html',
  styleUrls: ['./list-fournisseurs.component.css']
})
export class ListFournisseursComponent implements OnInit {
  fournisseurs: any[] = [];
  errorMessage: string = '';
  currentPage: number = 1; // Page actuelle
  itemsPerPage: number = 5; // 6 lignes par page
  totalPages: number = 1; // Nombre total de pages

  constructor(
    private userService: UserService,
    public router: Router,
    private route: ActivatedRoute,
    private notificationManager: NotificationManagerService,
    public translateService: TranslateService
  ) {}

  ngOnInit() {
    this.loadFournisseurs();
  }

  loadFournisseurs() {
    this.userService.getFournisseurs().subscribe(
      (data: any[]) => {
        this.fournisseurs = data;
        this.updatePagination(); // Mettre à jour la pagination après chargement
        console.log('Fournisseurs data structure:', data);
        this.notificationManager.addNotification(`Fournisseurs chargés avec succès à ${new Date().toLocaleTimeString()}`);
      },
      (error) => {
        this.errorMessage = 'Failed to load fournisseurs. Please try again.';
        console.error('Error loading fournisseurs:', error);
        this.notificationManager.addNotification(`Échec du chargement des fournisseurs à ${new Date().toLocaleTimeString()}`);
      }
    );
  }

  // Mettre à jour la pagination
  updatePagination() {
    this.totalPages = Math.ceil(this.fournisseurs.length / this.itemsPerPage);
    this.currentPage = this.currentPage > this.totalPages ? this.totalPages : this.currentPage;
  }

  // Obtenir les fournisseurs de la page actuelle
  getPagedFournisseurs() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.fournisseurs.slice(startIndex, endIndex);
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

  editFournisseur(id: number) {
    this.router.navigate([`/updatefournisseur/${id}`]);
  }

  deleteFournisseur(id: number) {
    if (confirm('Are you sure you want to delete this fournisseur?')) {
      this.userService.deleteFournisseur(id).subscribe(
        () => {
          this.fournisseurs = this.fournisseurs.filter(fournisseur => fournisseur.id !== id);
          this.updatePagination(); // Mettre à jour la pagination après suppression
          this.errorMessage = 'Fournisseur deleted successfully.';
          setTimeout(() => (this.errorMessage = ''), 3000);
          this.notificationManager.addNotification(`Fournisseur ID ${id} supprimé à ${new Date().toLocaleTimeString()}`);
        },
        (error) => {
          this.errorMessage = 'Failed to delete fournisseur.';
          console.error('Error deleting fournisseur:', error);
          this.notificationManager.addNotification(`Échec de la suppression du fournisseur ID ${id} à ${new Date().toLocaleTimeString()}`);
        }
      );
    }
  }

  // Méthode pour générer les numéros de page
  getPageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }
}