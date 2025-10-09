import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [MatCardModule, MatButtonModule, MatIconModule, RouterModule, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  features = [
    {
      icon: 'psychology',
      title: 'Diagnóstico con IA',
      description: 'Utiliza Inteligencia Artificial para analizar radiografías de tórax y detectar signos de tuberculosis.',
      route: '/diagnostico'
    },
    {
      icon: 'school',
      title: 'Conceptos Básicos',
      description: 'Aprende los fundamentos de la tuberculosis, síntomas, diagnóstico tradicional y epidemiología.',
      route: '/conceptos-basicos'
    },
    {
      icon: 'healing',
      title: 'Tratamiento',
      description: 'Conoce los esquemas de tratamiento, medicamentos y seguimiento de pacientes con TB.',
      route: '/tratamiento'
    },
    {
      icon: 'shield',
      title: 'Prevención',
      description: 'Medidas preventivas, control de infecciones y estrategias de salud pública.',
      route: '/prevencion'
    },
    {
      icon: 'chat',
      title: 'Asistente IA',
      description: 'Chatbot especializado en tuberculosis para resolver dudas médicas en tiempo real.',
      route: '/asistente-ia'
    }
  ];
}
