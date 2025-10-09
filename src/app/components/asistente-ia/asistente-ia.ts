import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-asistente-ia',
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  templateUrl: './asistente-ia.html',
  styleUrl: './asistente-ia.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AsistenteIaComponent implements OnInit {
  
  // URL de tu chatbot especializado en tuberculosis
  chatbotUrl: SafeResourceUrl;
  isLoaded = false;
  
  constructor(private sanitizer: DomSanitizer) {
    this.chatbotUrl = this.sanitizer.bypassSecurityTrustResourceUrl('https://studio--studio-1107044188-2921d.us-central1.hosted.app');
  }

  ngOnInit() {
    // Simular tiempo de carga
    setTimeout(() => {
      this.isLoaded = true;
    }, 2000);
  }
}