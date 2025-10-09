import { Component, OnInit, ViewChild, ElementRef, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatStepperModule } from '@angular/material/stepper';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-diagnostico',
  imports: [MatCardModule, MatButtonModule, MatIconModule, MatTabsModule, MatStepperModule, CommonModule],
  templateUrl: './diagnostico.html',
  styleUrl: './diagnostico.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Diagnostico implements OnInit {
  @ViewChild('gradioFrame') gradioFrame!: ElementRef;
  
  // URL de la interfaz Gradio para diagnóstico de TB con Inteligencia Artificial
  gradioUrl: SafeResourceUrl;
  isGradioLoaded = false;
  
  constructor(private sanitizer: DomSanitizer) {
    // URL de tu aplicación Gradio para diagnóstico de tuberculosis
    this.gradioUrl = this.sanitizer.bypassSecurityTrustResourceUrl('https://5d19621602fcbe72af.gradio.live/');
  }

  ngOnInit() {
    // Simular carga de la interfaz Gradio
    setTimeout(() => {
      this.isGradioLoaded = true;
    }, 2000);
  }

  // Información sobre muestras de esputo
  muestrasEsputo = {
    cantidad: {
      titulo: 'Número de muestras necesarias',
      descripcion: 'Para un diagnóstico confiable se requieren múltiples muestras de esputo',
      detalles: [
        'Se recomiendan 2-3 muestras de esputo',
        'Aumenta la sensibilidad diagnóstica significativamente',
        'Primera muestra: al momento de la consulta',
        'Segunda muestra: matutina del día siguiente'
      ]
    },
    procedimiento: {
      titulo: 'Recolección de muestras',
      descripcion: 'Protocolo adecuado para la obtención de muestras',
      detalles: [
        'Instrucciones claras al paciente sobre expectoración',
        'Recolección en recipientes estériles',
        'Procesamiento inmediato o refrigeración',
        'Evitar contaminación con saliva'
      ]
    }
  };

  // Información sobre GeneXpert MTB/RIF
  geneXpert = {
    titulo: 'GeneXpert MTB/RIF',
    descripcion: 'Prueba molecular automatizada para detección rápida de tuberculosis y resistencia a rifampicina',
    caracteristicas: [
      'Tecnología de PCR en tiempo real',
      'Resultados en aproximadamente 2 horas',
      'Detección simultánea de TB y resistencia a rifampicina',
      'Alta sensibilidad y especificidad',
      'Procesamiento automatizado'
    ],
    ventajas: [
      'Diagnóstico rápido y preciso',
      'Menor dependencia del operador',
      'Útil en pacientes con VIH',
      'Detección temprana de resistencia',
      'Mejora el manejo clínico'
    ],
    consideraciones: [
      'Costo por prueba más elevado',
      'Requiere mantenimiento especializado',
      'Infraestructura eléctrica estable',
      'Capacitación del personal'
    ]
  };

  // Diagnóstico diferencial niños vs adultos (del cuestionario)
  diagnosticoDiferencial = {
    pregunta: '¿El diagnóstico de tuberculosis en niños es más difícil que en adultos?',
    respuestaCorrecta: 'SÍ - Es más difícil',
    razones: [
      'Menor producción de esputo',
      'Dificultad para obtener muestras adecuadas',
      'Manifestaciones clínicas menos específicas',
      'Mayor frecuencia de TB extrapulmonar',
      'Necesidad de métodos diagnósticos alternativos'
    ],
    alternativas: [
      'Lavado gástrico en ayunas',
      'Esputo inducido con solución salina',
      'Prueba tuberculínica (TST)',
      'IGRA (interferon gamma release assays)',
      'Evaluación de contactos'
    ]
  };

  diagnosticoSteps = [
    {
      label: 'Preparación de la Radiografía',
      icon: 'medical_services',
      description: 'Verificar que la radiografía cumpla con los requisitos técnicos',
      details: [
        'Radiografía de tórax PA (posteroanterior) de buena calidad',
        'Imagen en formato digital (JPEG, PNG, DICOM)',
        'Resolución adecuada y sin artefactos',
        'Identificación del paciente removida por privacidad',
        'Contraste y brillo apropiados'
      ]
    },
    {
      label: 'Carga de Imagen',
      icon: 'cloud_upload',
      description: 'Sube la radiografía utilizando la interfaz de IA',
      details: [
        'Haz clic en el área de carga',
        'Selecciona tu archivo de imagen',
        'Verifica que la imagen se muestre correctamente',
        'La imagen debe estar centrada y completa'
      ]
    },
    {
      label: 'Procesamiento con IA',
      icon: 'psychology',
      description: 'El modelo de Inteligencia Artificial procesa y analiza la radiografía automáticamente',
      details: [
        'Análisis automático de patrones radiológicos',
        'Detección de lesiones sugestivas de tuberculosis',
        'Evaluación de opacidades, cavitaciones y consolidaciones',
        'Cálculo de probabilidad basado en características aprendidas',
        'Marcado visual de áreas de interés en la imagen'
      ]
    },
    {
      label: 'Interpretación de Resultados',
      icon: 'assessment',
      description: 'Analiza los resultados de la IA en el contexto clínico completo',
      details: [
        'Revisa la probabilidad de TB asignada por el modelo',
        'Evalúa las áreas destacadas por la IA en la radiografía',
        'Correlaciona con síntomas clínicos del paciente',
        'Considera factores de riesgo y antecedentes',
        'Planifica estudios complementarios según el resultado'
      ]
    }
  ];

  consideracionesClinicas = [
    {
      titulo: 'Limitaciones del Modelo',
      puntos: [
        'La IA es una herramienta de apoyo, no reemplaza el juicio clínico',
        'Sensibilidad y especificidad varían según el estadio de la enfermedad',
        'Resultados falsos positivos en otras neumopatías',
        'Requiere correlación con síntomas y laboratorios'
      ]
    },
    {
      titulo: 'Interpretación de Resultados',
      puntos: [
        'Probabilidad alta (>80%): Considerar estudios complementarios urgentes',
        'Probabilidad media (50-80%): Evaluar contexto clínico y factores de riesgo',
        'Probabilidad baja (<50%): Considerar otros diagnósticos diferenciales',
        'Siempre correlacionar con anamnesis y examen físico'
      ]
    },
    {
      titulo: 'Seguimiento Recomendado',
      puntos: [
        'Baciloscopia y cultivo de esputo independientemente del resultado',
        'GeneXpert MTB/RIF si está disponible',
        'Evaluación de contactos en casos positivos',
        'Control radiológico según evolución clínica'
      ]
    }
  ];

  casosEjemplo = [
    {
      titulo: 'TB Pulmonar Clásica',
      descripcion: 'Infiltrados apicales bilaterales con cavitación',
      caracteristicas: ['Opacidades nodulares', 'Cavitación apical', 'Retracción hiliar'],
      probabilidad: '95%'
    },
    {
      titulo: 'TB Miliar',
      descripcion: 'Patrón micronodular difuso bilateral',
      caracteristicas: ['Nódulos pequeños difusos', 'Distribución uniforme', 'Sin cavitación'],
      probabilidad: '88%'
    },
    {
      titulo: 'TB con Derrame Pleural',
      descripcion: 'Consolidación con derrame pleural asociado',
      caracteristicas: ['Opacidad basal', 'Derrame pleural', 'Pérdida de ángulos costofrénicos'],
      probabilidad: '78%'
    }
  ];
}
