import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatTabsModule } from '@angular/material/tabs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-conceptos-basicos',
  imports: [MatCardModule, MatIconModule, MatExpansionModule, MatTabsModule, CommonModule],
  templateUrl: './conceptos-basicos.html',
  styleUrl: './conceptos-basicos.css'
})
export class ConceptosBasicos {
  
  // Conceptos fundamentales sobre tuberculosis
  conceptosClave = [
    {
      titulo: 'Agente Causal de la Tuberculosis',
      descripcion: 'La tuberculosis es causada por Mycobacterium tuberculosis, también conocido como bacilo de Koch.',
      detalles: [
        'Mycobacterium tuberculosis es el agente causal',
        'Bacilo ácido-alcohol resistente (BAAR)',
        'Crecimiento lento: 12-24 horas por división',
        'Aerobio estricto que requiere oxígeno',
        'Resistente a condiciones ambientales adversas',
        'Forma esporoláctones en condiciones desfavorables'
      ]
    },
    {
      titulo: 'Transmisión de la Tuberculosis',
      descripcion: 'La TB es una enfermedad transmisible que se propaga por vía aérea.',
      detalles: [
        'Transmisión por gotitas respiratorias al toser y estornudar',
        'Inhalación de aerosoles infectados',
        'Requiere contacto cercano y prolongado',
        'Pacientes con TB pulmonar son más contagiosos',
        'La transmisión aumenta en espacios cerrados mal ventilados',
        'El riesgo se reduce significativamente al aire libre'
      ]
    },
    {
      titulo: 'Grupos de Riesgo para TB',
      descripcion: 'Ciertas poblaciones tienen mayor riesgo de desarrollar tuberculosis.',
      detalles: [
        'Pacientes con VIH tienen riesgo 20-30 veces mayor',
        'Personas en zonas de pobreza y hacinamiento',
        'Contactos cercanos de pacientes con TB activa',
        'Inmunodeprimidos (diabetes, desnutrición, cáncer)',
        'Personal de salud expuesto frecuentemente',
        'Adultos mayores y niños menores de 5 años'
      ]
    },
    {
      titulo: 'Progresión a TB Activa',
      descripcion: 'Factores que influyen en la progresión de infección latente a TB activa.',
      detalles: [
        'La mayoría de personas infectadas no desarrollan TB activa',
        'Riesgo elevado durante los primeros 2 años post-infección',
        'Inmunosupresión aumenta significativamente el riesgo',
        'Factores nutricionales y socioeconómicos influyen',
        'Edad extrema (niños y adultos mayores) mayor riesgo',
        'Comorbilidades como diabetes incrementan la probabilidad'
      ]
    }
  ];

  // Síntomas de la tuberculosis
  sintomas = {
    pulmonares: [
      { 
        sintoma: 'Tos persistente', 
        descripcion: 'Tos por más de 2-3 semanas, inicialmente seca y luego productiva con esputo.',
        importancia: 'Principal síntoma de sospecha de tuberculosis pulmonar'
      },
      { 
        sintoma: 'Hemoptisis', 
        descripcion: 'Presencia de sangre en el esputo, desde estrías hasta sangrado abundante.',
        importancia: 'Síntoma significativo que requiere evaluación inmediata'
      },
      { 
        sintoma: 'Dolor torácico', 
        descripcion: 'Dolor pleurítico que se intensifica con la respiración profunda y la tos.',
        importancia: 'Común en casos con compromiso pleural'
      },
      { 
        sintoma: 'Disnea progresiva', 
        descripcion: 'Dificultad respiratoria que empeora con la actividad física.',
        importancia: 'Indica compromiso pulmonar significativo'
      }
    ],
    sistemicos: [
      { 
        sintoma: 'Fiebre persistente', 
        descripcion: 'Febrícula vespertina (37.5-38°C) con sudores nocturnos profusos.',
        importancia: 'Síntoma constitucional más frecuente'
      },
      { 
        sintoma: 'Pérdida de peso', 
        descripcion: 'Adelgazamiento progresivo no intencional >10% peso corporal.',
        importancia: 'Signo de TB sistémica avanzada'  
      },
      { 
        sintoma: 'Tos persistente', 
        descripcion: 'Tos por más de 2-3 semanas que no mejora con tratamiento convencional.',
        importancia: 'Criterio para investigar TB - síntoma centinela'
      },
      { 
        sintoma: 'Fatiga y debilidad', 
        descripcion: 'Astenia marcada que interfiere con actividades diarias.',
        importancia: 'Síntoma inespecífico pero muy frecuente'
      }
    ],
    diagnosticoDiferencial: [
      {
        herramienta: 'Cultivo de sangre vs Prueba cutánea vs Cultura vs Microscopía',
        correcta: 'Cultivo de esputo (no sangre)',
        explicacion: 'Para TB pulmonar se usa cultivo de ESPUTO, no de sangre'
      }
    ]
  };

  factoresRiesgo = [
    { categoria: 'Inmunológicos', factores: ['VIH/SIDA', 'Diabetes mellitus', 'Desnutrición', 'Inmunosupresión'] },
    { categoria: 'Sociales', factores: ['Hacinamiento', 'Pobreza', 'Alcoholismo', 'Drogadicción'] },
    { categoria: 'Demográficos', factores: ['Edad avanzada', 'Población masculina', 'Grupos indígenas', 'Migrantes'] },
    { categoria: 'Médicos', factores: ['Enfermedad renal crónica', 'Cáncer', 'Tratamiento con corticoides', 'Transplantados'] }
  ];

  diagnostico = {
    clinico: ['Anamnesis detallada', 'Examen físico completo', 'Evaluación de factores de riesgo', 'Búsqueda de contactos'],
    laboratorio: ['Baciloscopia (BAAR)', 'Cultivo de esputo', 'GeneXpert MTB/RIF', 'Prueba tuberculínica'],
    imagenologia: ['Radiografía de tórax', 'Tomografía computarizada', 'Resonancia magnética', 'Ecografía (TB extrapulmonar)'],
    histopatologia: ['Biopsia tisular', 'Granulomas caseificantes', 'Células gigantes tipo Langhans', 'Necrosis caseosa']
  };


}
