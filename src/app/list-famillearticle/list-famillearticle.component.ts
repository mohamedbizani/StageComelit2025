import { Component, OnInit } from '@angular/core';
import { UserService } from '../service/user.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationManagerService } from '../service/notification-manager-service.service';
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-list-famillearticle',
  templateUrl: './list-famillearticle.component.html',
  styleUrls: ['./list-famillearticle.component.css']
})
export class ListFamillearticleComponent implements OnInit {
  famillearticles: any[] = [];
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
    this.loadFamilleArticles();
  }

  loadFamilleArticles() {
    this.userService.getFamilleArticles().subscribe(
      (data: any[]) => {
        this.famillearticles = data;
        this.updatePagination(); // Mettre à jour la pagination après chargement
        console.log('Famille Article data structure:', data);
        this.notificationManager.addNotification(`Famille Articles chargés avec succès à ${new Date().toLocaleTimeString()}`);
      },
      (error) => {
        this.errorMessage = 'Failed to load Famille Articles. Please try again.';
        console.error('Error loading Famille Articles:', error);
        this.notificationManager.addNotification(`Échec du chargement des Famille Articles à ${new Date().toLocaleTimeString()}`);
      }
    );
  }

  // Mettre à jour la pagination
  updatePagination() {
    this.totalPages = Math.ceil(this.famillearticles.length / this.itemsPerPage);
    this.currentPage = this.currentPage > this.totalPages ? this.totalPages : this.currentPage;
  }

  // Obtenir les famillearticles de la page actuelle
  getPagedFamilleArticles() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.famillearticles.slice(startIndex, endIndex);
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

  editFamilleArticle(id: number) {
    this.router.navigate([`/updatefamillearticle/${id}`]);
  }

  deleteFamilleArticle(id: number) {
    if (confirm('Are you sure you want to delete this Famille article?')) {
      this.userService.deleteFamilleArticle(id).subscribe(
        () => {
          this.famillearticles = this.famillearticles.filter(famillearticle => famillearticle.id !== id);
          this.updatePagination(); // Mettre à jour la pagination après suppression
          this.errorMessage = 'Famille article deleted successfully.';
          setTimeout(() => (this.errorMessage = ''), 3000);
          this.notificationManager.addNotification(`Famille Article ID ${id} supprimé à ${new Date().toLocaleTimeString()}`);
        },
        (error) => {
          this.errorMessage = 'Failed to delete Famille article.';
          console.error('Error deleting Famille article:', error);
          this.notificationManager.addNotification(`Échec de la suppression du Famille Article ID ${id} à ${new Date().toLocaleTimeString()}`);
        }
      );
    }
  }

  // Méthode pour générer les numéros de page
  getPageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }
}