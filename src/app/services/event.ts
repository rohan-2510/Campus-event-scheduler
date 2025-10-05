import { Injectable } from '@angular/core';
import { Firestore, collection, collectionData, addDoc, deleteDoc, doc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface CampusEvent {
  id?: string; 
  name: string;
  date: string;
  time: string;
  venue: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private eventsCollection;

  constructor(private firestore: Firestore) {
    this.eventsCollection = collection(this.firestore, 'events');
  }

  getEvents(): Observable<CampusEvent[]> {
    return collectionData(this.eventsCollection, { idField: 'id' }) as Observable<CampusEvent[]>;
  }

  addEvent(event: CampusEvent): Promise<any> {
    return addDoc(this.eventsCollection, event);
  }

  deleteEvent(id: string): Promise<void> {
    const eventDoc = doc(this.firestore, `events/${id}`);
    return deleteDoc(eventDoc);
  }

  updateEvent(id: string, event: Partial<CampusEvent>): Promise<void> {
    const eventDoc = doc(this.firestore, `events/${id}`);
    return updateDoc(eventDoc, event);
  }
}
