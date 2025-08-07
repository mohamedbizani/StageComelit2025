import { Component, OnInit } from '@angular/core';
import { UserService } from '../service/user.service';
import { ActivatedRoute, Router } from '@angular/router';
import { saveAs } from 'file-saver';
import { NotificationManagerService } from '../service/notification-manager-service.service';
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-list-mouvements',
  templateUrl: './list-mouvements.component.html',
  styleUrls: ['./list-mouvements.component.css']
})
export class ListMouvementsComponent implements OnInit {
  mouvements: any[] = [];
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
    this.loadMouvements();
  }

  loadMouvements() {
    this.userService.getMouvements().subscribe(
      (data: any[]) => {
        this.mouvements = data;
        this.updatePagination(); // Mettre à jour la pagination après chargement
        console.log('Mouvements data structure:', data);
        this.notificationManager.addNotification(`Mouvements chargés avec succès à ${new Date().toLocaleTimeString()}`);
      },
      (error) => {
        this.errorMessage = 'Failed to load mouvements. Please try again.';
        console.error('Error loading mouvements:', error);
        this.notificationManager.addNotification(`Échec du chargement des mouvements à ${new Date().toLocaleTimeString()}`);
      }
    );
  }

  // Mettre à jour la pagination
  updatePagination() {
    this.totalPages = Math.ceil(this.mouvements.length / this.itemsPerPage);
    this.currentPage = this.currentPage > this.totalPages ? this.totalPages : this.currentPage;
  }

  // Obtenir les mouvements de la page actuelle
  getPagedMouvements() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.mouvements.slice(startIndex, endIndex);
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

  editMouvement(id: number) {
    this.router.navigate([`/updatemouvement/${id}`]);
  }

  deleteMouvement(id: number) {
    if (confirm('Are you sure you want to delete this mouvement?')) {
      this.userService.deleteMouvement(id).subscribe(
        () => {
          this.mouvements = this.mouvements.filter(mouvement => mouvement.id !== id);
          this.updatePagination(); // Mettre à jour la pagination après suppression
          this.errorMessage = 'Mouvement deleted successfully.';
          setTimeout(() => (this.errorMessage = ''), 3000);
          this.notificationManager.addNotification(`Mouvement ID ${id} supprimé à ${new Date().toLocaleTimeString()}`);
        },
        (error) => {
          this.errorMessage = 'Failed to delete mouvement.';
          console.error('Error deleting mouvement:', error);
          this.notificationManager.addNotification(`Échec de la suppression du mouvement ID ${id} à ${new Date().toLocaleTimeString()}`);
        }
      );
    }
  }

  exportToExcel() {
    this.userService.exportMouvements().subscribe(
      (data: Blob) => {
        saveAs(data, 'Mouvements.xlsx');
        this.notificationManager.addNotification(`Exportation des mouvements réussie à ${new Date().toLocaleTimeString()}`);
      },
      (error) => {
        console.error('Erreur lors de l\'exportation :', error);
        alert('Une erreur est survenue lors de l\'exportation.');
        this.notificationManager.addNotification(`Échec de l'exportation des mouvements à ${new Date().toLocaleTimeString()}`);
      }
    );
  }

  exportMouvementToExcel(id: number) {
    this.userService.exportMouvement(id).subscribe(
      (data: Blob) => {
        const fileName = `Mouvement_${id}.xlsx`;
        saveAs(data, fileName);
        this.notificationManager.addNotification(`Exportation du mouvement ${id} réussie à ${new Date().toLocaleTimeString()}`);
      },
      (error) => {
        console.error('Erreur lors de l\'exportation :', error);
        const errorMessage = error.status === 500 ? 'Une erreur serveur est survenue lors de l\'exportation.' : 'Une erreur est survenue lors de l\'exportation.';
        alert(errorMessage);
        this.notificationManager.addNotification(`Échec de l'exportation du mouvement ${id} à ${new Date().toLocaleTimeString()}`);
      }
    );
  }

  getPageNumbers(): number[] {
  return Array.from({ length: this.totalPages }, (_, i) => i + 1);
}
}