// src/app/services/notification-manager.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificationManagerService {
  private notificationsSubject = new BehaviorSubject<{ message: string, timestamp: Date }[]>([]);
  notifications$ = this.notificationsSubject.asObservable();

  addNotification(message: string) {
    const notification = { message, timestamp: new Date() };
    const currentNotifications = this.notificationsSubject.value;
    const updatedNotifications = [notification, ...currentNotifications].slice(0, 10); // Limite à 10
    this.notificationsSubject.next(updatedNotifications);
    console.log('Notification added globally:', updatedNotifications);
  }

  clearNotifications() {
    this.notificationsSubject.next([]);
    console.log('Notifications cleared globally');
  }
}