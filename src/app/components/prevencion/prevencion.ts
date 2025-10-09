import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatTabsModule } from '@angular/material/tabs';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-prevencion',
  imports: [MatCardModule, MatIconModule, MatExpansionModule, MatTabsModule, MatButtonModule, CommonModule],
  templateUrl: './prevencion.html',
  styleUrl: './prevencion.css'
})
export class Prevencion {

  // Prácticas recomendadas de prevención
  practicasPrevencion = {
    medidasPersonales: [
      {
        practica: 'Cubrirse la boca cuando tosa o estornude',
        descripcion: 'Usar pañuelo desechable o el antebrazo para cubrir boca y nariz',
        importancia: 'Evita propagación de gotitas infectadas'
      },
      {
        practica: 'Mantener dieta nutritiva y equilibrada',
        descripcion: 'Consumir alimentos ricos en vitaminas y proteínas',
        importancia: 'Fortalece el sistema inmunitario'
      },
      {
        practica: 'Lavado frecuente de manos',
        descripcion: 'Lavado con agua y jabón por al menos 20 segundos',
        importancia: 'Previene transmisión de múltiples infecciones'
      },
      {
        practica: 'Ejercicio regular y descanso adecuado',
        descripcion: 'Actividad física moderada y 7-8 horas de sueño',
        importancia: 'Mejora resistencia general a infecciones'
      },
      {
        practica: 'Uso apropiado de mascarillas',
        descripcion: 'Mascarillas quirúrgicas en espacios cerrados o hospitales',
        importancia: 'Protección bidireccional contra gotitas respiratorias'
      }
    ],
    atencionMedica: [
      {
        practica: 'Consulta temprana por síntomas respiratorios',
        descripcion: 'Buscar atención si la tos persiste más de 2-3 semanas',
        importancia: 'Permite diagnóstico temprano y tratamiento oportuno'
      },
      {
        practica: 'Seguimiento médico regular',
        descripcion: 'Control periódico en grupos de riesgo',
        importancia: 'Prevención secundaria y detección precoz'
      }
    ]
  };

  // Aspectos importantes en el control de tuberculosis
  controlTuberculosis = {
    deteccionCasos: {
      titulo: 'Importancia de la Detección Temprana',
      descripcion: 'La identificación precoz de casos es fundamental para el control efectivo',
      beneficios: [
        'Reduce la transmisión comunitaria',
        'Mejora pronóstico del paciente',
        'Previene complicaciones',
        'Disminuye mortalidad'
      ]
    },
    participacionComunitaria: {
      titulo: 'Rol de la Comunidad',
      descripcion: 'La participación activa de la comunidad es esencial',
      estrategias: [
        'Educación y sensibilización',
        'Identificación de síntomas',
        'Apoyo a pacientes en tratamiento',
        'Reducción del estigma'
      ]
    },
    desafiosActuales: {
      titulo: 'Barreras en el Control de TB',
      descripcion: 'Principales obstáculos identificados en el control de tuberculosis',
      factores: [
        'Estigma social asociado a la enfermedad',
        'Desconocimiento sobre servicios disponibles',
        'Necesidad de capacitación del personal de salud',
        'Recursos limitados para programas preventivos'
      ]
    }
  };

  medidasPrevencion = {
    primaria: [
      {
        titulo: 'Vacunación BCG',
        descripcion: 'Vacuna contra tuberculosis en recién nacidos',
        detalles: [
          'Administrar en las primeras 24 horas de vida',
          'Protección contra formas graves de TB en niños',
          'Eficacia variable contra TB pulmonar en adultos',
          'Contraindicada en inmunocomprometidos'
        ],
        icono: 'vaccines'
      },
      {
        titulo: 'Mejora de Condiciones de Vida',
        descripcion: 'Factores socioeconómicos que reducen el riesgo de TB',
        detalles: [
          'Nutrición adecuada',
          'Vivienda con ventilación apropiada',
          'Reducción del hacinamiento',
          'Acceso a agua potable y saneamiento'
        ],
        icono: 'home'
      },
      {
        titulo: 'Control de Factores de Riesgo',
        descripcion: 'Manejo de condiciones que predisponen a TB',
        detalles: [
          'Control adecuado de diabetes mellitus',
          'Tratamiento de VIH/SIDA',
          'Reducción del consumo de alcohol y drogas',
          'Manejo nutricional en desnutrición'
        ],
        icono: 'health_and_safety'
      }
    ],
    controlInfecciones: [
      {
        titulo: 'Control de Infecciones Hospitalarias',
        descripcion: 'Medidas específicas en instituciones de salud',
        detalles: [
          'Detección temprana de casos sospechosos',
          'Aislamiento respiratorio de pacientes con TB',
          'Ventilación adecuada en áreas de atención',
          'Uso obligatorio de mascarillas N95 por personal',
          'Capacitación continua del personal de salud'
        ],
        icono: 'local_hospital'
      },
      {
        titulo: 'Medidas de Protección Personal',
        descripcion: 'Equipos de protección individual para prevenir contagio',
        detalles: [
          'Mascarillas N95 certificadas',
          'Uso correcto y cambio regular',
          'Pruebas de ajuste anuales',
          'Protección ocular cuando sea necesario',
          'Lavado de manos frecuente'
        ],
        icono: 'masks'
      }
    ],
    educacionSanitaria: [
      {
        titulo: 'Educación a la Población',
        descripcion: 'Programas educativos sobre tuberculosis',
        detalles: [
          'Campañas de concientización comunitaria',
          'Material educativo culturalmente apropiado',
          'Capacitación a líderes comunitarios',
          'Programas escolares de prevención'
        ],
        icono: 'school'
      }
    ],
    secundaria: [
      {
        titulo: 'Diagnóstico Precoz',
        descripcion: 'Detección temprana de casos activos',
        detalles: [
          'Búsqueda activa en poblaciones de riesgo',
          'Investigación de contactos',
          'Pruebas de tamizaje en grupos vulnerables',
          'Educación sobre signos de alarma'
        ],
        icono: 'search'
      },
      {
        titulo: 'Tratamiento de TB Latente',
        descripcion: 'Prevención de progresión a enfermedad activa',
        detalles: [
          'Tratamiento con isoniazida por 6-9 meses',
          'Indicado en contactos de casos activos',
          'Prioritario en inmunodeprimidos',
          'Seguimiento y monitoreo estrecho'
        ],
        icono: 'medication'
      }
    ],
    terciaria: [
      {
        titulo: 'Tratamiento Completo',
        descripcion: 'Curación completa y prevención de resistencia',
        detalles: [
          'Adherencia estricta al tratamiento',
          'DOTS (Tratamiento Directamente Observado)',
          'Completar esquema por tiempo indicado',
          'Prevención de recaídas'
        ],
        icono: 'healing'
      },
      {
        titulo: 'Control de Contactos',
        descripcion: 'Prevención de transmisión a contactos',
        detalles: [
          'Identificación de contactos cercanos',
          'Evaluación médica de contactos',
          'Quimioprofilaxis en casos indicados',
          'Seguimiento periódico'
        ],
        icono: 'group'
      }
    ]
  };

  controlInfecciones = [
    {
      nivel: 'Medidas Administrativas',
      icono: 'business',
      color: 'primary',
      medidas: [
        'Identificación temprana de casos sospechosos',
        'Aislamiento inmediato de pacientes con TB pulmonar',
        'Educación del personal de salud',
        'Políticas de control de infecciones',
        'Sistemas de registro y notificación',
        'Programas de capacitación continua'
      ]
    },
    {
      nivel: 'Controles de Ingeniería',
      icono: 'engineering',
      color: 'accent',
      medidas: [
        'Ventilación adecuada en áreas de atención',
        'Sistemas de presión negativa en salas de aislamiento',
        'Filtros HEPA en sistemas de ventilación',
        'Luz ultravioleta germicida en áreas apropiadas',
        'Diseño arquitectónico que favorezca flujo de aire',
        'Separación física de pacientes sospechosos'
      ]
    },
    {
      nivel: 'Protección Personal',
      icono: 'security',
      color: 'warn',
      medidas: [
        'Uso de mascarillas N95 por personal de salud',
        'Mascarillas quirúrgicas para pacientes',
        'Capacitación en uso correcto de EPP',
        'Programas de ajuste de respiradores',
        'Protocolos de colocación y retiro de EPP',
        'Evaluación médica periódica del personal'
      ]
    }
  ];

  saludPublica = {
    estrategias: [
      {
        nombre: 'DOTS/TAES',
        descripcion: 'Tratamiento Acortado Estrictamente Supervisado',
        componentes: [
          'Compromiso político y gubernamental',
          'Detección de casos mediante baciloscopia',
          'Tratamiento estandarizado supervisado',
          'Sistema regular de suministro de medicamentos',
          'Sistema de registro e información'
        ]
      },
      {
        nombre: 'Estrategia Fin de la TB',
        descripcion: 'Estrategia de la OMS para eliminar la tuberculosis',
        componentes: [
          'Atención centrada en el paciente',
          'Políticas audaces y sistemas de apoyo',
          'Investigación e innovación intensificadas',
          'Meta: 95% reducción de muertes para 2035',
          'Meta: 90% reducción de incidencia para 2035'
        ]
      }
    ],
    indicadores: [
      {
        indicador: 'Tasa de Incidencia',
        meta: 'Reducción del 4-5% anual',
        situacion: 'Variable por región'
      },
      {
        indicador: 'Tasa de Mortalidad',
        meta: 'Reducción del 6-7% anual',
        situacion: 'Mejora global gradual'
      },
      {
        indicador: 'Cobertura de Tratamiento',
        meta: '>90% de casos detectados',
        situacion: '85% promedio mundial'
      },
      {
        indicador: 'Éxito de Tratamiento',
        meta: '>90% de casos tratados',
        situacion: '88% promedio mundial'
      }
    ]
  };

  poblacionesVulnerables = [
    {
      grupo: 'Personas con VIH',
      riesgo: '20-30 veces mayor riesgo',
      intervenciones: [
        'Tamizaje rutinario de TB en todos los pacientes con VIH',
        'Profilaxis con isoniazida',
        'Tratamiento antirretroviral temprano',
        'Cotrimoxazol profiláctico'
      ]
    },
    {
      grupo: 'Diabetes Mellitus',
      riesgo: '2-3 veces mayor riesgo',
      intervenciones: [
        'Control glicémico óptimo',
        'Tamizaje anual de TB',
        'Educación sobre signos de alarma',
        'Manejo conjunto TB-DM'
      ]
    },
    {
      grupo: 'Contactos de Casos TB',
      riesgo: '10-20 veces mayor riesgo',
      intervenciones: [
        'Investigación sistemática de contactos',
        'Evaluación clínica y radiológica',
        'Quimioprofilaxis según indicación',
        'Seguimiento por 2 años'
      ]
    },
    {
      grupo: 'Población Penitenciaria',
      riesgo: '10-100 veces mayor riesgo',
      intervenciones: [
        'Tamizaje al ingreso',
        'Mejora de condiciones de ventilación',
        'Programas de educación sanitaria',
        'Coordinación con servicios de salud'
      ]
    }
  ];

  educacionSanitaria = {
    comunidad: [
      'Síntomas de tuberculosis y cuándo buscar atención',
      'Importancia de completar el tratamiento',
      'Medidas de prevención en el hogar',
      'Eliminación del estigma asociado a la TB',
      'Derechos de los pacientes con TB'
    ],
    personalSalud: [
      'Diagnóstico diferencial de TB',
      'Manejo de casos y contactos',
      'Control de infecciones hospitalarias',
      'Tratamiento de TB sensible y resistente',
      'Aspectos programáticos y epidemiológicos'
    ],
    pacientesFamilia: [
      'Naturaleza de la enfermedad',
      'Importancia de la adherencia',
      'Reconocimiento de efectos adversos',
      'Medidas de prevención domiciliaria',
      'Apoyo psicosocial'
    ]
  };
}
