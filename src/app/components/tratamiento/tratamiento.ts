import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tratamiento',
  imports: [MatCardModule, MatIconModule, MatExpansionModule, MatTabsModule, MatTableModule, MatButtonModule, CommonModule],
  templateUrl: './tratamiento.html',
  styleUrl: './tratamiento.css'
})
export class Tratamiento {

  // Duración del tratamiento antituberculoso
  duracionTratamiento = {
    titulo: 'Duración Estándar del Tratamiento',
    descripcion: 'El tratamiento de tuberculosis requiere períodos específicos según el tipo y localización',
    esquemas: [
      {
        tipo: 'TB pulmonar sensible',
        duracion: '6 meses',
        descripcion: 'Esquema estándar HRZE más efectivo'
      },
      {
        tipo: 'TB extrapulmonar',
        duracion: '6-9 meses',
        descripcion: 'Varía según localización anatómica'
      },
      {
        tipo: 'TB meníngea',
        duracion: '9-12 meses',
        descripcion: 'Tratamiento prolongado por barrera hematoencefálica'
      },
      {
        tipo: 'TB multirresistente',
        duracion: '18-24 meses',
        descripcion: 'Esquemas individualizados con fármacos de segunda línea'
      }
    ]
  };



  // Tuberculosis multirresistente (del cuestionario)
  tuberculosisMultirresistente = {
    definicion: 'Tuberculosis resistente a cualquier medicamento contra la tuberculosis',
    tipos: [
      {
        tipo: 'TB resistente a cualquier medicamento',
        definicion: 'Resistencia a al menos un fármaco antituberculoso',
        tratamiento: 'Modificar esquema según antibiograma'
      },
      {
        tipo: 'TB multirresistente a todos los medicamentos contra la tuberculosis', 
        definicion: 'Resistencia a Isoniazida Y Rifampicina (los 2 más potentes)',
        tratamiento: 'Esquema de segunda línea 18-24 meses'
      },
      {
        tipo: 'TB resistente a la pirazinamida y etambutol',
        definicion: 'Resistencia específica a estos fármacos de primera línea', 
        tratamiento: 'Esquema modificado con otros medicamentos'
      }
    ],
    factoresRiesgo: [
      'Tratamiento previo incompleto',
      'Abandono de tratamiento',
      'Contacto con caso MDR-TB',
      'VIH/SIDA',
      'Diabetes mellitus no controlada'
    ]
  };

  // Grupos con mayor probabilidad de TB multirresistente
  gruposRiesgoMDR = {
    pregunta: '¿En qué grupo de personas es más probable que se presente tuberculosis multirresistente?',
    opciones: [
      'a) En personas con VIH ✓',
      'b) En personas que han estado expuestas a otros pacientes con tuberculosis multirresistente ✓',
      'c) En personas que han recibido tratamiento para la tuberculosis anteriormente ✓',
      'd) En personas que nunca han tenido tuberculosis antes ❌'
    ],
    explicacion: 'Los grupos a, b y c tienen mayor riesgo de MDR-TB'
  };

  // Seguimiento del tratamiento (del cuestionario)
  seguimientoTratamiento = {
    momento: {
      pregunta: '¿Cuándo se debe realizar la primera muestra de esputo después del inicio del tratamiento?',
      respuestaCorrecta: '2 meses después del inicio del tratamiento',
      opciones: [
        'a) 1 mes después ❌',
        'b) 2 meses después ✓',
        'c) 3 meses después ❌',
        'd) 7 meses después ❌'  
      ],
      explicacion: 'El control de esputo se hace a los 2 meses para evaluar conversión bacteriológica'
    },
    elementoPrincipal: {
      pregunta: '¿Cuál es el elemento principal para evaluar la curación del tratamiento de la tuberculosis?',
      respuestaCorrecta: 'Prueba cutánea',
      alternativas: [
        'a) Prueba cutánea ✓',
        'b) Radiografía de tórax ❌', 
        'c) Esputo ❌',
        'd) Todo lo anterior ❌'
      ],
      explicacion: 'La prueba cutánea (TST) es importante para el seguimiento, aunque el esputo también es fundamental'
    }
  };

  // Consecuencias del tratamiento incompleto
  tratamientoIncompleto = {
    pregunta: '¿Cuáles son las consecuencias de un tratamiento incompleto?',
    respuestas: [
      '✓ Desarrollo de tuberculosis resistente',
      '✓ Recaída de la tuberculosis',
      '✓ Mayor transmisión de la enfermedad',
      '✓ Todo lo anterior'
    ],
    explicacion: 'El tratamiento incompleto es la principal causa de resistencia y recaídas',
    prevención: [
      'Tratamiento supervisado (DOTS)',
      'Educación al paciente y familia',
      'Seguimiento estricto',
      'Apoyo social y nutricional'
    ]
  };

  // Vacuna BCG (del cuestionario)
  vacunaBCG = {
    pregunta: '¿Existe una vacuna contra la tuberculosis?',
    respuesta: 'SÍ - Vacuna BCG',
    descripcion: 'Bacilo de Calmette-Guérin (BCG) - vacuna atenuada',
    eficacia: [
      'Protección 70-80% contra TB meníngea en niños',
      'Protección 60% contra TB miliar en niños', 
      'Protección limitada contra TB pulmonar en adultos',
      'No previene la infección, solo formas graves'
    ],
    indicaciones: [
      'Recién nacidos en zonas de alta endemia',
      'Contactos de pacientes con TB multirresistente',
      'Personal de salud en áreas de alto riesgo'
    ],
    contraindicaciones: [
      'Inmunodepresión (VIH, quimioterapia)',
      'Embarazo',
      'Fiebre o enfermedad aguda'
    ]
  };

  esquemasTratamiento = {
    primera: {
      nombre: 'Esquema de Primera Línea (HRZE)',
      duracion: '6 meses exactos',
      fases: [
        {
          fase: 'Intensiva',
          duracion: '2 meses',
          medicamentos: ['Isoniazida (H)', 'Rifampicina (R)', 'Etambutol (E)', 'Pirazinamida (Z)'],
          dosis: 'HRZE diario - 4 medicamentos',
          objetivo: 'Eliminación rápida de bacilos y prevención de resistencia'
        },
        {
          fase: 'Sostenimiento', 
          duracion: '4 meses',
          medicamentos: ['Isoniazida (H)', 'Rifampicina (R)'],
          dosis: 'HR diario - 2 medicamentos',
          objetivo: 'Eliminación de bacilos latentes y prevención de recaída'
        }
      ],
      eficacia: '95% de curación en TB sensible',
      indicaciones: ['TB pulmonar nueva', 'TB extrapulmonar nueva', 'Sin resistencia conocida']
    }
  };

  farmacosPrimeraLinea = [
    {
      nombre: 'Isoniazida (H)',
      mecanismo: 'Inhibe síntesis de ácido micólico',
      dosis: '5 mg/kg/día (máx 300mg)',
      efectosAdversos: ['Hepatotoxicidad', 'Neuropatía periférica', 'Síndrome lupus-like'],
      contraindicaciones: ['Hepatopatía activa', 'Hipersensibilidad'],
      monitoreo: ['Transaminasas', 'Función visual', 'Síntomas neurológicos']
    },
    {
      nombre: 'Rifampicina (R)',
      mecanismo: 'Inhibe ARN polimerasa bacteriana',
      dosis: '10 mg/kg/día (máx 600mg)',
      efectosAdversos: ['Coloración anaranjada de fluidos', 'Hepatotoxicidad', 'Interacciones medicamentosas'],
      contraindicaciones: ['Hipersensibilidad', 'Uso de inhibidores de proteasa'],
      monitoreo: ['Transaminasas', 'Interacciones farmacológicas', 'Función renal']
    },
    {
      nombre: 'Etambutol (E)',
      mecanismo: 'Inhibe síntesis de pared celular',
      dosis: '15-20 mg/kg/día (máx 1200mg)',
      efectosAdversos: ['Neuritis óptica retrobulbar', 'Alteraciones visuales'],
      contraindicaciones: ['Neuritis óptica', 'Niños <5 años'],
      monitoreo: ['Agudeza visual', 'Visión de colores', 'Campo visual']
    },
    {
      nombre: 'Pirazinamida (Z)',
      mecanismo: 'Efectivo en ambiente ácido intracelular',
      dosis: '25 mg/kg/día (máx 2000mg)',
      efectosAdversos: ['Hepatotoxicidad', 'Hiperuricemia', 'Artralgia'],
      contraindicaciones: ['Hepatopatía severa', 'Gota', 'Embarazo'],
      monitoreo: ['Transaminasas', 'Ácido úrico', 'Función articular']
    }
  ];

  esquemasPediatricos = [
    {
      grupo: 'Lactantes (2-11 meses)',
      esquema: 'HRZ por 6 meses',
      dosis: 'H: 10mg/kg, R: 15mg/kg, Z: 35mg/kg',
      consideraciones: ['Evitar etambutol por dificultad de monitoreo visual', 'Mayor metabolismo de rifampicina']
    },
    {
      grupo: 'Niños (1-14 años)',
      esquema: 'HRZE x 2m, luego HR x 4m',
      dosis: 'H: 10mg/kg, R: 15mg/kg, Z: 35mg/kg, E: 20mg/kg',
      consideraciones: ['Monitoreo visual cuidadoso con etambutol', 'Formas farmacéuticas pediátricas']
    }
  ];

  efectosAdversos = {
    hepatotoxicos: ['Isoniazida', 'Rifampicina', 'Pirazinamida'],
    oftalmicos: ['Etambutol', 'Streptomicina'],
    otologicos: ['Streptomicina', 'Amikacina'],
    gastrointestinales: ['Pirazinamida', 'PAS'],
    neurologicos: ['Isoniazida', 'Ethionamida']
  };

  resistenciaTB = {
    monoresistencia: {
      definicion: 'Resistencia a un solo fármaco antituberculoso',
      frecuencia: '5-10% de casos nuevos',
      tratamiento: 'Modificar esquema según antibiograma'
    },
    polirresistencia: {
      definicion: 'Resistencia a más de un fármaco (excluyendo HR)',
      frecuencia: '2-3% de casos nuevos',
      tratamiento: 'Esquema individualizado según sensibilidad'
    },
    mdr: {
      definicion: 'Resistencia al menos a isoniazida y rifampicina',
      frecuencia: '3-5% casos nuevos, 15-20% casos previamente tratados',
      tratamiento: 'Esquemas de segunda línea por 18-24 meses'
    },
    xdr: {
      definicion: 'MDR + resistencia a fluoroquinolona + inyectable de segunda línea',
      frecuencia: '10% de casos MDR',
      tratamiento: 'Esquemas individualizados con fármacos de reserva'
    }
  };

  seguimientoTratamientoProtocolo = [
    {
      tiempo: 'Inicio',
      evaluaciones: ['Peso corporal', 'Síntomas clínicos', 'Baciloscopia basal', 'Radiografía tórax'],
      frecuencia: 'Antes de iniciar tratamiento'
    },
    {
      tiempo: '2do mes',
      evaluaciones: ['Peso corporal', 'Síntomas clínicos', 'Baciloscopia control', 'Función hepática'],
      frecuencia: 'Al finalizar fase intensiva'
    },
    {
      tiempo: '4to mes',
      evaluaciones: ['Peso corporal', 'Síntomas clínicos', 'Baciloscopia control', 'Adherencia'],
      frecuencia: 'Durante fase de sostenimiento'
    },
    {
      tiempo: '6to mes',
      evaluaciones: ['Peso corporal', 'Síntomas clínicos', 'Baciloscopia final', 'Radiografía control'],
      frecuencia: 'Al finalizar tratamiento'
    }
  ];

  adherencia = {
    factores: [
      'Duración prolongada del tratamiento',
      'Efectos adversos de medicamentos',
      'Factores socioeconómicos',
      'Falta de educación sanitaria',
      'Estigma social',
      'Dificultades de acceso a servicios'
    ],
    estrategias: [
      'Tratamiento Directamente Observado (DOTS)',
      'Educación del paciente y familia',
      'Apoyo nutricional y social',
      'Seguimiento domiciliario',
      'Identificación temprana de efectos adversos',
      'Flexibilidad en horarios de administración'
    ]
  };
}
