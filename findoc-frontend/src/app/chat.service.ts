import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SourceData {
  company: string;
  fiscal_year: string;
  page_number: number;
  confidence?: number;
}

export interface ChatResponse {
  answer: string;
  sources: SourceData[];
}

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  // UPDATE THIS LINE: Point to your local FastAPI server
  private apiUrl = 'http://127.0.0.1:8000/api/ask';

  constructor(private http: HttpClient) {}

  askQuestion(question: string): Observable<any> {
    return this.http.post(this.apiUrl, { question });
  }
}