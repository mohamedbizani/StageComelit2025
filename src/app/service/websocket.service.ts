import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import io from 'socket.io-client';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  private socket;
  private notificationsSubject = new Subject<any>();

  constructor() {
    this.socket = io('http://localhost:3000');
    this.socket.on('newNotification', (notification) => {
      console.log('Notification reçue:', notification);
      this.notificationsSubject.next(notification);
    });
  }

  getNotifications(): Observable<any> {
    return this.notificationsSubject.asObservable();
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
    }
  }
}