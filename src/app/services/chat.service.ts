import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CHAT_ENDPOINT } from '../constants/endpoints';
import { BACK_SLASH } from '../constants/general';
import { PERSONAL_ASSISTANT_BACKEND } from '../constants/urls';

@Injectable({
  providedIn: 'root'
})
export class ChatService {

  constructor(private http: HttpClient) {}

  sendMessage(sessionId: string, message: string): Observable<any> {
      return this.http.post(PERSONAL_ASSISTANT_BACKEND + BACK_SLASH + CHAT_ENDPOINT, { sessionId, message });
  }
}
