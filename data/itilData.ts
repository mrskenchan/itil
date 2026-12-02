export type PracticeCategory = "General" | "Servicio" | "Técnica";

export interface Practice {
  id: string;
  name: string;
  category: PracticeCategory;
  shortDesc: string;
}

export interface KeyConcept {
  term: string;
  definition: string;
}

export interface RoadmapStep {
  stepNumber: string;
  title: string;
  detail: string;
}

export type ContextDomain =
  | "Industrial / Energía"
  | "Logística"
  | "Corporativo TI";

export interface PracticeContext {
  context: ContextDomain;
  howToApply: string;
}

export interface PracticeSynergy {
  practiceId: string;
  reason: string;
}

export type ValueChainActivityId =
  | "planear"
  | "mejorar"
  | "involucrar"
  | "diseno-transicion"
  | "obtener-construir"
  | "entregar-soportar";

export interface ValueChainActivity {
  id: ValueChainActivityId;
  code: string;
  name: string;
  shortLabel: string;
  description: string;
}

export interface GuidingPrinciple {
  id: string;
  code: "P1" | "P2" | "P3" | "P4" | "P5" | "P6" | "P7";
  name: string;
  shortDesc: string;
  practicalExample: string;
}

export interface StrategicPractice {
  id: string;
  code: "01" | "02" | "03" | "04" | "05" | "06" | "07";
  name: string;
  purpose: string;
  keyConcepts: KeyConcept[];
  valueChainRole: string;
  activeValueChainIds: ValueChainActivityId[];
  roadmapSteps: RoadmapStep[];
  contexts: PracticeContext[];
  synergies: PracticeSynergy[];
  tangibleBenefits: string[];
}

export interface AppliedCasePractice {
  practiceId: string;
  justification: string;
  itActions: string[];
  expectedBenefits: string[];
  guidingPrincipleIds: string[];
}

export interface CaseStudy {
  id: string;
  company: string;
  sector: string;
  contextSummary: string;
  problems: string[];
  businessImpact: string;
  appliedPractices: AppliedCasePractice[];
  keyRecommendations: string[];
}

export interface SymptomScenario {
  id: string;
  symptom: string;
  leadPracticeId: string;
  supportPracticeIds: string[];
  whyItWorks: string;
}

export type RecallType = "escenario" | "concepto" | "rubrica";

export interface ActiveRecallItem {
  id: string;
  type: RecallType;
  contextTag: string;
  prompt: string;
  answerPracticeId: string;
  synergyIds: string[];
  explanation: string;
}

export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  scenario: string;
  options: QuizOption[];
  correctOptionId: string;
  relatedPracticeId: string;
  explanation: string;
}

export interface VersusOption {
  label: string;
  practiceId: string;
}

export interface VersusTrap {
  id: string;
  pairTitle: string;
  prompt: string;
  optionA: VersusOption;
  optionB: VersusOption;
  correct: "A" | "B";
  keyDistinction: string;
}

export interface RubricDefenseItem {
  id: string;
  companyContext: string;
  problemStatement: string;
  layers: {
    impact: string;
    practiceId: string;
    itActions: string[];
    benefitAndPrinciple: string;
    guidingPrincipleId: string;
  };
}

/* ============================================================================
 * 1. LAS 34 PRÁCTICAS DE ITIL 4 (14 Generales + 17 Servicio + 3 Técnicas)
 * ========================================================================== */

export const allPractices: Practice[] = [
  // --- 14 Prácticas de Gestión General ---
  {
    id: "arquitectura",
    name: "Gestión de la Arquitectura",
    category: "General",
    shortDesc:
      "Proporciona visión integral de los componentes organizacionales y sus interdependencias para habilitar decisiones coherentes.",
  },
  {
    id: "mejora-continua",
    name: "Mejora Continua",
    category: "General",
    shortDesc:
      "Alinea prácticas y servicios con las necesidades cambiantes del negocio mediante mejoras iterativas y medibles.",
  },
  {
    id: "gestion-financiera",
    name: "Gestión Financiera de Servicios",
    category: "General",
    shortDesc:
      "Respalda estrategias y planes de TI garantizando presupuestos, costeo y retorno de inversión transparentes.",
  },
  {
    id: "fuerza-laboral-talento",
    name: "Gestión de la Fuerza Laboral y el Talento",
    category: "General",
    shortDesc:
      "Asegura las personas correctas con las competencias adecuadas en los roles clave de la organización.",
  },
  {
    id: "portafolio-servicios",
    name: "Gestión del Portafolio de Servicios",
    category: "General",
    shortDesc:
      "Define la mezcla óptima de programas, proyectos y servicios para ejecutar la estrategia dentro de restricciones.",
  },
  {
    id: "seguridad-informacion",
    name: "Gestión de la Seguridad de la Información",
    category: "General",
    shortDesc:
      "Protege confidencialidad, integridad y disponibilidad de la información gestionando riesgos y controles.",
  },
  {
    id: "estrategia",
    name: "Gestión de la Estrategia",
    category: "General",
    shortDesc:
      "Formula metas organizacionales y adopta cursos de acción y asignación de recursos para alcanzarlas.",
  },
  {
    id: "cambio-organizacional",
    name: "Gestión del Cambio Organizacional",
    category: "General",
    shortDesc:
      "Asegura que los cambios en personas, cultura y formas de trabajo se adopten con mínima resistencia.",
  },
  {
    id: "proveedores",
    name: "Gestión de Proveedores",
    category: "General",
    shortDesc:
      "Gestiona terceros y contratos (UC) para garantizar entregas consistentes y valor alineado al negocio.",
  },
  {
    id: "riesgos",
    name: "Gestión de Riesgos",
    category: "General",
    shortDesc:
      "Identifica, evalúa y trata riesgos para asegurar la sostenibilidad operativa y el cumplimiento organizacional.",
  },
  {
    id: "conocimiento",
    name: "Gestión del Conocimiento",
    category: "General",
    shortDesc:
      "Mantiene y mejora el uso efectivo de la información y el aprendizaje organizacional en decisiones y soporte.",
  },
  {
    id: "proyectos",
    name: "Gestión de Proyectos",
    category: "General",
    shortDesc:
      "Planifica, delega, monitorea y controla proyectos para entregar resultados acordados en tiempo y costo.",
  },
  {
    id: "relaciones",
    name: "Gestión de Relaciones",
    category: "General",
    shortDesc:
      "Establece y nutre vínculos con partes interesadas a nivel estratégico y táctico para cocrear valor.",
  },
  {
    id: "medicion-reportes",
    name: "Medición y Reportes",
    category: "General",
    shortDesc:
      "Respalda buenas decisiones y mejora continua reduciendo incertidumbre con métricas confiables y accionables.",
  },

  // --- 17 Prácticas de Gestión de Servicios ---
  {
    id: "disponibilidad",
    name: "Gestión de la Disponibilidad",
    category: "Servicio",
    shortDesc:
      "Garantiza que los servicios entreguen los niveles acordados de disponibilidad para satisfacer al negocio.",
  },
  {
    id: "analisis-negocios",
    name: "Análisis de Negocios",
    category: "Servicio",
    shortDesc:
      "Analiza necesidades del negocio y define requisitos claros para soluciones que generen valor real.",
  },
  {
    id: "capacidad-rendimiento",
    name: "Gestión de la Capacidad y el Rendimiento",
    category: "Servicio",
    shortDesc:
      "Asegura que los servicios alcancen el rendimiento esperado ahora y en el futuro de forma costo-efectiva.",
  },
  {
    id: "control-cambios",
    name: "Control de Cambios",
    category: "Servicio",
    shortDesc:
      "Maximiza el éxito de los cambios de TI evaluando riesgos, autorizando entregas y gestionando el calendario.",
  },
  {
    id: "gestion-incidentes",
    name: "Gestión de Incidentes",
    category: "Servicio",
    shortDesc:
      "Minimiza el impacto negativo de fallas restaurando la operación normal del servicio lo más rápido posible.",
  },
  {
    id: "gestion-problemas",
    name: "Gestión de Problemas",
    category: "Servicio",
    shortDesc:
      "Reduce la probabilidad e impacto de incidentes identificando causas raíz y gestionando workarounds.",
  },
  {
    id: "activos-ti",
    name: "Gestión de Activos de TI",
    category: "Servicio",
    shortDesc:
      "Planifica y controla el ciclo de vida completo de activos de hardware y software para maximizar valor y cumplimiento.",
  },
  {
    id: "configuracion-servicio",
    name: "Gestión de la Configuración del Servicio",
    category: "Servicio",
    shortDesc:
      "Mantiene información precisa y confiable sobre los elementos de configuración (CI) y sus dependencias en la CMDB.",
  },
  {
    id: "continuidad-servicio",
    name: "Gestión de la Continuidad del Servicio",
    category: "Servicio",
    shortDesc:
      "Asegura disponibilidad y rendimiento mínimo viable ante desastres o crisis severas mediante planes DRP/BCP.",
  },
  {
    id: "diseno-servicios",
    name: "Diseño de Servicios",
    category: "Servicio",
    shortDesc:
      "Diseña productos y servicios aptos para propósito y uso, holísticos y sostenibles en toda su operación.",
  },
  {
    id: "mesa-servicio",
    name: "Mesa de Servicio",
    category: "Servicio",
    shortDesc:
      "Punto único de contacto (SPOC) que captura demanda de incidentes y solicitudes con empatía y trazabilidad.",
  },
  {
    id: "catalogo-servicios",
    name: "Gestión del Catálogo de Servicios",
    category: "Servicio",
    shortDesc:
      "Ofrece una fuente única y consistente de información sobre todos los servicios y ofertas vigentes.",
  },
  {
    id: "nivel-servicio",
    name: "Gestión de Nivel de Servicio",
    category: "Servicio",
    shortDesc:
      "Establece metas claras basadas en resultados de negocio (SLA) y valida su cumplimiento real frente al cliente.",
  },
  {
    id: "solicitudes-servicio",
    name: "Gestión de Solicitudes de Servicio",
    category: "Servicio",
    shortDesc:
      "Atiende peticiones predefinidas e iniciadas por el usuario mediante flujos estandarizados y automatizables.",
  },
  {
    id: "supervision-eventos",
    name: "Supervisión y Gestión de Eventos",
    category: "Servicio",
    shortDesc:
      "Observa sistemáticamente servicios y componentes para detectar cambios de estado y disparar respuestas tempranas.",
  },
  {
    id: "entrada-produccion",
    name: "Gestión de Entrada en Producción",
    category: "Servicio",
    shortDesc:
      "Pone servicios y funcionalidades nuevas o modificadas a disposición de los usuarios de manera controlada.",
  },
  {
    id: "validacion-pruebas",
    name: "Validación y Pruebas del Servicio",
    category: "Servicio",
    shortDesc:
      "Asegura que los productos y servicios nuevos o modificados cumplan los requisitos de utilidad y garantía.",
  },

  // --- 3 Prácticas de Gestión Técnica ---
  {
    id: "implementacion",
    name: "Gestión de Implementación",
    category: "Técnica",
    shortDesc:
      "Mueve hardware, software, documentación o configuraciones hacia entornos productivos o de prueba.",
  },
  {
    id: "infraestructura-plataformas",
    name: "Gestión de Infraestructura y Plataformas",
    category: "Técnica",
    shortDesc:
      "Supervisa soluciones tecnológicas físicas, redes, nube y plataformas que soportan los servicios digitales.",
  },
  {
    id: "desarrollo-software",
    name: "Desarrollo y Gestión de Software",
    category: "Técnica",
    shortDesc:
      "Asegura que las aplicaciones cumplan necesidades internas y externas en funcionalidad, confiabilidad y mantenibilidad.",
  },
];

/* ============================================================================
 * 2. LAS 7 PRÁCTICAS ESTRATÉGICAS DE ITIL 4
 * ========================================================================== */

export const strategicPractices: StrategicPractice[] = [
  {
    id: "mejora-continua",
    code: "01",
    name: "Mejora Continua",
    purpose:
      "Alinear de forma permanente las prácticas y servicios de la organización con las necesidades cambiantes del negocio mediante mejoras iterativas y basadas en evidencia.",
    keyConcepts: [
      {
        term: "Modelo de Mejora Continua (7 pasos)",
        definition:
          "Ciclo estructurado: visión → dónde estamos → dónde queremos estar → cómo llegar → actuar → verificar → mantener el impulso.",
      },
      {
        term: "Registro de Mejora Continua (CIR)",
        definition:
          "Backlog vivo y priorizado donde se capturan, evalúan y siguen todas las ideas de mejora con dueño y métrica.",
      },
      {
        term: "PDCA (Plan-Do-Check-Act)",
        definition:
          "Ciclo iterativo para experimentar cambios pequeños, medir resultados reales y estandarizar lo que funciona.",
      },
      {
        term: "Baseline (Línea Base)",
        definition:
          "Medición inicial objetiva que permite demostrar cuantitativamente si una iniciativa generó mejora real.",
      },
    ],
    valueChainRole:
      "Núcleo de la actividad «Mejorar» y transversal a toda la Cadena de Valor: alimenta decisiones en Planear, recoge feedback en Involucrar y optimiza Diseño, Transición y Entrega.",
    activeValueChainIds: [
      "planear",
      "mejorar",
      "involucrar",
      "diseno-transicion",
      "obtener-construir",
      "entregar-soportar",
    ],
    roadmapSteps: [
      {
        stepNumber: "01",
        title: "Definir visión y línea base",
        detail:
          "Alinear la mejora con un objetivo de negocio y medir el desempeño actual con datos reales.",
      },
      {
        stepNumber: "02",
        title: "Priorizar en el CIR",
        detail:
          "Registrar iniciativas en el Registro de Mejora Continua evaluando impacto, esfuerzo y riesgo.",
      },
      {
        stepNumber: "03",
        title: "Ejecutar iteraciones cortas",
        detail:
          "Implementar mejoras incrementales usando ciclos PDCA con responsables claros.",
      },
      {
        stepNumber: "04",
        title: "Verificar contra metas",
        detail:
          "Comparar KPIs post-cambio frente a la línea base para confirmar creación de valor.",
      },
      {
        stepNumber: "05",
        title: "Estandarizar y sostener",
        detail:
          "Documentar la nueva práctica, capacitar al equipo y evitar regresiones operativas.",
      },
    ],
    contexts: [
      {
        context: "Industrial / Energía",
        howToApply:
          "Analizar mensualmente microcortes de telemetría SCADA y ajustar umbrales de alertas en el CIR para reducir falsos positivos.",
      },
      {
        context: "Logística",
        howToApply:
          "Reducir tiempos de despacho en WMS midiendo cuellos de botella por turno y automatizando validaciones aduaneras repetitivas.",
      },
      {
        context: "Corporativo TI",
        howToApply:
          "Revisar trimestralmente el top 10 de tickets de la Mesa de Servicio para convertir incidencias recurrentes en autoservicio.",
      },
    ],
    synergies: [
      {
        practiceId: "medicion-reportes",
        reason: "Entrega líneas base y métricas objetivas para validar cada ciclo de mejora.",
      },
      {
        practiceId: "gestion-problemas",
        reason: "Convierte causas raíz recurrentes en iniciativas priorizadas dentro del CIR.",
      },
      {
        practiceId: "nivel-servicio",
        reason: "Expone brechas entre el SLA técnico y la experiencia real del negocio.",
      },
      {
        practiceId: "cambio-organizacional",
        reason: "Asegura la adopción cultural y sostenimiento de los nuevos hábitos de trabajo.",
      },
    ],
    tangibleBenefits: [
      "Reducción sostenida de retrabajo y costos operativos por eliminación de desperdicios.",
      "Incremento medible en estabilidad de servicios y satisfacción de usuarios internos.",
      "Trazabilidad clara del retorno de cada iniciativa de TI frente a dirección.",
    ],
  },
  {
    id: "control-cambios",
    code: "02",
    name: "Control de Cambios",
    purpose:
      "Maximizar el número de cambios exitosos en servicios y productos asegurando que los riesgos se evalúen correctamente, se autoricen cambios y se gestione su calendario.",
    keyConcepts: [
      {
        term: "Cambio Estándar",
        definition:
          "Cambio de bajo riesgo, preautorizado y con procedimiento repetible (ej. parches menores o altas preaprobadas).",
      },
      {
        term: "Cambio Normal",
        definition:
          "Requiere planificación, evaluación de impacto/riesgo y aprobación de la autoridad de cambio correspondiente.",
      },
      {
        term: "Cambio de Emergencia",
        definition:
          "Cambio urgente para resolver un incidente crítico o amenaza de seguridad; evaluación acelerada y revisión posterior (PIR).",
      },
      {
        term: "Autoridad de Cambio / CAB",
        definition:
          "Rol o comité que evalúa riesgo e impacto cruzado sin convertirse en cuello de botella burocrático.",
      },
      {
        term: "Calendario de Cambios",
        definition:
          "Vista compartida de ventanas planificadas para evitar colisiones entre despliegues y comunicar al negocio.",
      },
    ],
    valueChainRole:
      "Clave en «Diseño y Transición» y «Obtener/Construir»: regula el paso seguro a producción sin frenar la velocidad de entrega ni comprometer la operación.",
    activeValueChainIds: [
      "diseno-transicion",
      "obtener-construir",
      "mejorar",
    ],
    roadmapSteps: [
      {
        stepNumber: "01",
        title: "Clasificar tipo de cambio",
        detail:
          "Distinguir si es Estándar (preautorizado), Normal o de Emergencia según riesgo e impacto.",
      },
      {
        stepNumber: "02",
        title: "Evaluar riesgo y dependencias",
        detail:
          "Revisar CIs afectados en la CMDB, plan de pruebas y plan de reversa (rollback) verificable.",
      },
      {
        stepNumber: "03",
        title: "Autorizar según nivel de riesgo",
        detail:
          "Descentralizar aprobaciones: automatizar cambios estándar y reservar CAB para alto impacto.",
      },
      {
        stepNumber: "04",
        title: "Agendar y ejecutar ventana",
        detail:
          "Publicar en el Calendario de Cambios, coordinar implementación y monitorear comportamiento inicial.",
      },
      {
        stepNumber: "05",
        title: "Revisión Post-Implementación (PIR)",
        detail:
          "Confirmar éxito del cambio, cerrar registros y capturar lecciones si hubo desvíos.",
      },
    ],
    contexts: [
      {
        context: "Industrial / Energía",
        howToApply:
          "Exigir evaluación OT/TI y rollback probado antes de actualizar firmware de inversores, PLC o firewalls industriales.",
      },
      {
        context: "Logística",
        howToApply:
          "Programar actualizaciones del WMS fuera de horarios punta de retiro de carga y coordinar ventanas con aduanas.",
      },
      {
        context: "Corporativo TI",
        howToApply:
          "Preautorizar cambios estándar en pipelines CI/CD con pruebas automáticas y reservar CAB solo para cambios críticos.",
      },
    ],
    synergies: [
      {
        practiceId: "configuracion-servicio",
        reason: "Muestra dependencias exactas entre sistemas antes de aprobar una ventana de cambio.",
      },
      {
        practiceId: "validacion-pruebas",
        reason: "Verifica en preproducción que el cambio cumple utilidad, garantía y rollback.",
      },
      {
        practiceId: "entrada-produccion",
        reason: "Coordina el empaquetado y puesta a disposición controlada hacia los usuarios.",
      },
      {
        practiceId: "implementacion",
        reason: "Ejecuta técnicamente el despliegue aprobado en los entornos definidos.",
      },
    ],
    tangibleBenefits: [
      "Disminución drástica de incidentes inducidos por cambios no coordinados.",
      "Mayor velocidad de despliegue al automatizar cambios estándar de bajo riesgo.",
      "Trazabilidad completa ante auditorías operativas, regulatorias o de seguridad.",
    ],
  },
  {
    id: "gestion-incidentes",
    code: "03",
    name: "Gestión de Incidentes",
    purpose:
      "Minimizar el impacto negativo de las interrupciones restaurando la operación normal del servicio lo más rápido posible.",
    keyConcepts: [
      {
        term: "Incidente",
        definition:
          "Interrupción no planificada de un servicio o reducción en su calidad que afecta la operación.",
      },
      {
        term: "Priorización (Impacto × Urgencia)",
        definition:
          "Matriz objetiva para atender primero las fallas con mayor daño al negocio (P1 a P4).",
      },
      {
        term: "Swarming (Enjambre)",
        definition:
          "Colaboración simultánea de especialistas en incidentes complejos en lugar de escalar lentamente por niveles rígidos.",
      },
      {
        term: "Workaround",
        definition:
          "Solución temporal documentada que restaura el servicio rápido mientras se investiga la causa raíz.",
      },
      {
        term: "MTTR",
        definition:
          "Tiempo Medio de Restauración del servicio; indicador central de eficacia operativa.",
      },
    ],
    valueChainRole:
      "Pilar de «Entregar y Soportar» y conectada con «Involucrar»: protege la continuidad del valor en tiempo real y mantiene informado al usuario durante la contingencia.",
    activeValueChainIds: ["entregar-soportar", "involucrar", "mejorar"],
    roadmapSteps: [
      {
        stepNumber: "01",
        title: "Detectar y registrar",
        detail:
          "Capturar todo incidente vía Mesa de Servicio o alertas automáticas de monitoreo sin excepciones.",
      },
      {
        stepNumber: "02",
        title: "Clasificar y priorizar",
        detail:
          "Asignar categoría y prioridad (Impacto × Urgencia) para definir tiempos objetivo y escalamiento.",
      },
      {
        stepNumber: "03",
        title: "Diagnosticar y contener",
        detail:
          "Consultar base de conocimiento/workarounds; activar Swarming inmediato si es incidente mayor (P1).",
      },
      {
        stepNumber: "04",
        title: "Restaurar el servicio",
        detail:
          "Aplicar solución o contingencia y confirmar operatividad real junto al usuario afectado.",
      },
      {
        stepNumber: "05",
        title: "Cerrar y retroalimentar",
        detail:
          "Documentar resolución, actualizar conocimiento y derivar recurrencias a Gestión de Problemas.",
      },
    ],
    contexts: [
      {
        context: "Industrial / Energía",
        howToApply:
          "Activar protocolo P1 y Swarming OT/TI ante pérdida de enlace SCADA para restaurar visibilidad en minutos.",
      },
      {
        context: "Logística",
        howToApply:
          "Aplicar contingencia de lectura móvil cuando cae Wi-Fi en patio de contenedores para no detener camiones.",
      },
      {
        context: "Corporativo TI",
        howToApply:
          "Comunicar proactivamente caídas de correo o ERP en página de estado para evitar avalancha de llamadas.",
      },
    ],
    synergies: [
      {
        practiceId: "supervision-eventos",
        reason: "Detecta anomalías antes de que el usuario reporte y dispara tickets automáticamente.",
      },
      {
        practiceId: "mesa-servicio",
        reason: "Recibe, clasifica, comunica avances y resuelve incidentes de primer contacto.",
      },
      {
        practiceId: "gestion-problemas",
        reason: "Recibe incidentes mayores o repetitivos para erradicar su causa raíz definitiva.",
      },
      {
        practiceId: "configuracion-servicio",
        reason: "Acelera el diagnóstico mostrando qué servidores, enlaces o cambios se vinculan al fallo.",
      },
    ],
    tangibleBenefits: [
      "Reducción medible del MTTR y menor tiempo de detención operacional.",
      "Menor impacto financiero y reputacional ante fallas de servicios críticos.",
      "Comunicación transparente que reduce ansiedad y llamadas repetidas de usuarios.",
    ],
  },
  {
    id: "gestion-problemas",
    code: "04",
    name: "Gestión de Problemas",
    purpose:
      "Reducir la probabilidad y el impacto de los incidentes identificando sus causas reales y potenciales, y gestionando workarounds y errores conocidos.",
    keyConcepts: [
      {
        term: "Problema",
        definition:
          "Causa, o causa potencial, de uno o más incidentes; busca eliminación definitiva, no solo parche rápido.",
      },
      {
        term: "Error Conocido (Known Error)",
        definition:
          "Problema ya analizado cuya causa raíz fue identificada (aunque su solución permanente siga pendiente).",
      },
      {
        term: "KEDB (Base de Errores Conocidos)",
        definition:
          "Repositorio accesible para soporte con síntomas, causas y workarounds probados.",
      },
      {
        term: "RCA (Análisis de Causa Raíz)",
        definition:
          "Técnicas estructuradas (5 Porqués, Ishikawa, Kepner-Tregoe) para llegar al origen real del fallo.",
      },
      {
        term: "Control Proactivo vs. Reactivo",
        definition:
          "Reactivo investiga incidentes ocurridos; proactivo analiza tendencias para prevenir fallas antes que ocurran.",
      },
    ],
    valueChainRole:
      "Opera en «Mejorar» y «Entregar y Soportar», y retroalimenta «Diseño y Transición» para evitar que defectos conocidos pasen a nuevas versiones.",
    activeValueChainIds: [
      "mejorar",
      "entregar-soportar",
      "diseno-transicion",
    ],
    roadmapSteps: [
      {
        stepNumber: "01",
        title: "Identificar el problema",
        detail:
          "Detectar patrones de incidentes repetitivos, incidentes mayores (P1) o alertas de tendencia.",
      },
      {
        stepNumber: "02",
        title: "Priorizar por riesgo",
        detail:
          "Enfocarse primero en los problemas con mayor recurrencia, costo operativo o riesgo de continuidad.",
      },
      {
        stepNumber: "03",
        title: "Ejecutar RCA",
        detail:
          "Investigar logs, cambios recientes y arquitectura con 5 Porqués o Ishikawa hasta aislar causa raíz.",
      },
      {
        stepNumber: "04",
        title: "Registrar Error Conocido y KEDB",
        detail:
          "Publicar workaround validado para que Mesa de Servicio resuelva en minutos mientras llega el arreglo.",
      },
      {
        stepNumber: "05",
        title: "Impulsar solución definitiva",
        detail:
          "Generar solicitud de cambio (RFC) en Control de Cambios y verificar que la recurrencia llegue a cero.",
      },
    ],
    contexts: [
      {
        context: "Industrial / Energía",
        howToApply:
          "Realizar RCA sobre reinicios semanales de gateways OT en planta solar para corregir fuga de memoria en firmware.",
      },
      {
        context: "Logística",
        howToApply:
          "Investigar bloqueos recurrentes en la interfaz WMS-Aduana cada cierre de mes y rediseñar el batch nocturno.",
      },
      {
        context: "Corporativo TI",
        howToApply:
          "Eliminar saturaciones semanales de VPN corporativa identificando políticas de ruteo mal configuradas.",
      },
    ],
    synergies: [
      {
        practiceId: "gestion-incidentes",
        reason: "Aporta historial de fallas repetitivas y consume los workarounds publicados en la KEDB.",
      },
      {
        practiceId: "control-cambios",
        reason: "Autoriza y despliega la corrección definitiva que elimina el error conocido.",
      },
      {
        practiceId: "conocimiento",
        reason: "Difunde diagnósticos y soluciones temporales para acelerar la resolución en Nivel 1.",
      },
      {
        practiceId: "riesgos",
        reason: "Prioriza qué errores conocidos deben resolverse de inmediato y cuáles pueden mitigarse temporalmente.",
      },
    ],
    tangibleBenefits: [
      "Caída sostenida en el volumen mensual de incidentes repetitivos (menos «apagar incendios»).",
      "Reducción del tiempo de diagnóstico en soporte gracias a la KEDB actualizada.",
      "Liberación de horas de especialistas para proyectos de valor en lugar de parches recurrentes.",
    ],
  },
  {
    id: "solicitudes-servicio",
    code: "05",
    name: "Gestión de Solicitudes de Servicio",
    purpose:
      "Respaldar la calidad acordada de un servicio gestionando todas las solicitudes predefinidas e iniciadas por el usuario de forma ágil, estandarizada y transparente.",
    keyConcepts: [
      {
        term: "Solicitud de Servicio",
        definition:
          "Petición predefinida y de bajo riesgo (accesos, equipos, información, licencias); NO es una falla del servicio.",
      },
      {
        term: "Catálogo de Solicitudes",
        definition:
          "Menú claro de peticiones disponibles con formularios estructurados, aprobaciones y tiempos comprometidos.",
      },
      {
        term: "Fulfillment (Cumplimiento)",
        definition:
          "Flujo estandarizado de pasos repetibles para entregar la solicitud con mínima intervención manual.",
      },
      {
        term: "Autoservicio y Automatización",
        definition:
          "Portal donde el usuario solicita y da seguimiento, disparando aprovisionamientos automáticos cuando aplica.",
      },
    ],
    valueChainRole:
      "Conecta «Involucrar» con «Entregar y Soportar»: canaliza la demanda cotidiana de usuarios con previsibilidad y alta experiencia de servicio.",
    activeValueChainIds: ["involucrar", "entregar-soportar", "mejorar"],
    roadmapSteps: [
      {
        stepNumber: "01",
        title: "Estandarizar catálogo",
        detail:
          "Separar solicitudes de incidentes y definir modelos repetibles para las peticiones más frecuentes.",
      },
      {
        stepNumber: "02",
        title: "Capturar datos completos",
        detail:
          "Usar formularios guiados en portal de autoservicio para evitar idas y vueltas por falta de información.",
      },
      {
        stepNumber: "03",
        title: "Aprobar con reglas claras",
        detail:
          "Automatizar aprobaciones financieras o de seguridad según perfil y criticidad del acceso solicitado.",
      },
      {
        stepNumber: "04",
        title: "Ejecutar y automatizar entrega",
        detail:
          "Despachar tareas en paralelo (TI, accesos, activos) o aprovisionar automáticamente vía scripts.",
      },
      {
        stepNumber: "05",
        title: "Confirmar y medir cumplimiento",
        detail:
          "Cerrar con validación del solicitante y medir tiempo de entrega frente al compromiso publicado.",
      },
    ],
    contexts: [
      {
        context: "Industrial / Energía",
        howToApply:
          "Estandarizar altas de acceso remoto seguro (VPN/MFA) para contratistas de mantenimiento con vigencia automática.",
      },
      {
        context: "Logística",
        howToApply:
          "Crear flujo rápido de entrega y configuración de pistolas RF y perfiles WMS para personal temporal de temporada alta.",
      },
      {
        context: "Corporativo TI",
        howToApply:
          "Automatizar onboarding de nuevos colaboradores (cuenta, licencias, laptop y permisos) en un solo formulario.",
      },
    ],
    synergies: [
      {
        practiceId: "catalogo-servicios",
        reason: "Publica las ofertas y tiempos comprometidos en un punto visible para el usuario.",
      },
      {
        practiceId: "mesa-servicio",
        reason: "Orienta al usuario y resuelve solicitudes simples en primer contacto.",
      },
      {
        practiceId: "activos-ti",
        reason: "Controla stock, asignación de equipos y cumplimiento de licencias en cada entrega.",
      },
      {
        practiceId: "seguridad-informacion",
        reason: "Valida principio de mínimo privilegio en solicitudes de accesos y cuentas.",
      },
    ],
    tangibleBenefits: [
      "Reducción del tiempo de entrega de requerimientos rutinarios de días a horas.",
      "Menos carga operativa para especialistas al automatizar flujos repetitivos.",
      "Mejor percepción de TI gracias a transparencia de estado y cumplimiento predecible.",
    ],
  },
  {
    id: "mesa-servicio",
    code: "06",
    name: "Mesa de Servicio",
    purpose:
      "Capturar la demanda de resolución de incidentes y solicitudes de servicio actuando como punto único de contacto (SPOC) empático, resolutivo y alineado al negocio.",
    keyConcepts: [
      {
        term: "SPOC (Single Point of Contact)",
        definition:
          "Canal unificado entre el proveedor de TI y los usuarios; elimina el soporte informal por pasillo o mensajería.",
      },
      {
        term: "FCR (First Contact Resolution)",
        definition:
          "Porcentaje de tickets resueltos en el primer contacto sin escalamiento; indicador clave de madurez.",
      },
      {
        term: "Shift-Left",
        definition:
          "Trasladar conocimiento y herramientas hacia Nivel 1 y autoservicio para resolver más rápido y a menor costo.",
      },
      {
        term: "Enfoque Omnicanal y Empático",
        definition:
          "Atención coherente por portal, teléfono, chat o presencial, priorizando entender el impacto en el trabajo del usuario.",
      },
    ],
    valueChainRole:
      "Rostro visible de «Involucrar» y puerta de entrada a «Entregar y Soportar»: traduce necesidades del negocio en acciones trazables de TI.",
    activeValueChainIds: ["involucrar", "entregar-soportar"],
    roadmapSteps: [
      {
        stepNumber: "01",
        title: "Unificar canales en SPOC",
        detail:
          "Consolidar teléfono, portal, chat y alertas en una sola cola trazable sin tickets fantasma.",
      },
      {
        stepNumber: "02",
        title: "Triaje rápido y empático",
        detail:
          "Distinguir incidente vs. solicitud, validar impacto real en el usuario y registrar información útil.",
      },
      {
        stepNumber: "03",
        title: "Resolver en primer contacto (FCR)",
        detail:
          "Aplicar base de conocimiento, scripts y workarounds de KEDB para maximizar resolución en Nivel 1.",
      },
      {
        stepNumber: "04",
        title: "Escalar con contexto completo",
        detail:
          "Derivar a Nivel 2/3 o Swarming con diagnóstico previo, manteniendo la propiedad de la comunicación.",
      },
      {
        stepNumber: "05",
        title: "Verificar cierre y satisfacción",
        detail:
          "Confirmar conformidad del usuario y capturar feedback inmediato (CSAT) para alimentar mejoras.",
      },
    ],
    contexts: [
      {
        context: "Industrial / Energía",
        howToApply:
          "Operar mesa 24/7 bilingüe o especializada con escalamiento directo a ingenieros OT ante fallas en sala de control.",
      },
      {
        context: "Logística",
        howToApply:
          "Habilitar línea prioritaria y chat rápido para operarios de patio y agentes aduaneros con tickets geolocalizados.",
      },
      {
        context: "Corporativo TI",
        howToApply:
          "Implementar estrategia Shift-Left con portal de autoservicio y guías paso a paso para elevar FCR sobre 70%.",
      },
    ],
    synergies: [
      {
        practiceId: "gestion-incidentes",
        reason: "Ejecuta el registro, triaje, comunicación y resolución inicial de incidentes.",
      },
      {
        practiceId: "solicitudes-servicio",
        reason: "Canaliza y cumple requerimientos estandarizados desde el primer contacto.",
      },
      {
        practiceId: "conocimiento",
        reason: "Empodera a los analistas de Nivel 1 con guías actualizadas (Shift-Left).",
      },
      {
        practiceId: "nivel-servicio",
        reason: "Aporta datos de experiencia real del usuario (CSAT/XLA) y cumplimiento de atención.",
      },
    ],
    tangibleBenefits: [
      "Aumento del FCR y disminución de escalamientos innecesarios a equipos especialistas.",
      "Eliminación del soporte informal sin registro, dando visibilidad real de la demanda.",
      "Mejora directa en la satisfacción y productividad diaria de los usuarios.",
    ],
  },
  {
    id: "nivel-servicio",
    code: "07",
    name: "Gestión de Nivel de Servicio",
    purpose:
      "Establecer metas claras basadas en resultados de negocio para el desempeño de los servicios, asegurando que la entrega se evalúe, monitoree y gestione adecuadamente.",
    keyConcepts: [
      {
        term: "SLA (Service Level Agreement)",
        definition:
          "Acuerdo documentado entre proveedor y cliente que define servicios requeridos y niveles esperados.",
      },
      {
        term: "Efecto Sandía (Watermelon SLA)",
        definition:
          "Métricas técnicas en verde (ej. 99.9% uptime) mientras el cliente percibe mal servicio (rojo por dentro).",
      },
      {
        term: "XLA / Experiencia de Usuario",
        definition:
          "Indicadores complementarios enfocados en la percepción real y resultados logrados por quien usa el servicio.",
      },
      {
        term: "Revisión de Servicio (Service Review)",
        definition:
          "Reunión periódica con el negocio para revisar desempeño, tendencias y planes de mejora conjunta.",
      },
      {
        term: "OLA y UC (Contratos de Respaldo)",
        definition:
          "Acuerdos internos (OLA) y con proveedores externos (UC) alineados para sostener el SLA comprometido.",
      },
    ],
    valueChainRole:
      "Puente estratégico entre «Planear», «Involucrar» y «Mejorar»: traduce expectativas de negocio en metas medibles y verifica si realmente se cocreó valor.",
    activeValueChainIds: ["planear", "involucrar", "mejorar"],
    roadmapSteps: [
      {
        stepNumber: "01",
        title: "Escuchar resultados de negocio",
        detail:
          "Entender qué procesos críticos dependen del servicio y qué duele realmente al cliente.",
      },
      {
        stepNumber: "02",
        title: "Definir SLAs simples y útiles",
        detail:
          "Acordar pocas métricas clave orientadas a negocio, combinando tiempos técnicos con experiencia.",
      },
      {
        stepNumber: "03",
        title: "Alinear OLAs y proveedores (UC)",
        detail:
          "Garantizar que equipos internos y contratos de terceros respalden los compromisos firmados.",
      },
      {
        stepNumber: "04",
        title: "Monitorear y reportar sin maquillaje",
        detail:
          "Publicar tableros transparentes que combinen métricas operativas con feedback real (evitar Efecto Sandía).",
      },
      {
        stepNumber: "05",
        title: "Revisar y ajustar en conjunto",
        detail:
          "Realizar Service Reviews periódicas para derivar brechas directamente a Mejora Continua.",
      },
    ],
    contexts: [
      {
        context: "Industrial / Energía",
        howToApply:
          "Acordar SLAs diferenciados por criticidad (telemetría BESS/SCADA 24/7 vs. reportes administrativos) alineados a contratos de proveedores.",
      },
      {
        context: "Logística",
        howToApply:
          "Medir disponibilidad del WMS durante ventanas críticas de despacho aduanero y no solo promedio mensual total.",
      },
      {
        context: "Corporativo TI",
        howToApply:
          "Complementar cumplimiento de tiempos de ticket con encuestas de experiencia para detectar y corregir el Efecto Sandía.",
      },
    ],
    synergies: [
      {
        practiceId: "relaciones",
        reason: "Mantiene diálogo estratégico con clientes y dueños de negocio para alinear expectativas.",
      },
      {
        practiceId: "proveedores",
        reason: "Asegura que los contratos externos (UC) soporten los SLAs prometidos al negocio.",
      },
      {
        practiceId: "medicion-reportes",
        reason: "Provee datos consistentes y tableros ejecutivos para las revisiones de servicio.",
      },
      {
        practiceId: "mejora-continua",
        reason: "Transforma brechas de SLA y hallazgos de Service Reviews en planes de acción concretos.",
      },
    ],
    tangibleBenefits: [
      "Expectativas claras y compartidas entre TI y áreas de negocio sin ambigüedades.",
      "Eliminación del Efecto Sandía al medir resultados reales y experiencia del usuario.",
      "Mejor gobierno de proveedores externos mediante contratos (UC) alineados a metas críticas.",
    ],
  },
];

/* ============================================================================
 * 3. CASOS DE ESTUDIO ESTRUCTURADOS SEGÚN RÚBRICA (3 CASOS)
 * ========================================================================== */

export const caseStudies: CaseStudy[] = [
  {
    id: "aes-chile-atacama",
    company: "AES Chile – Planta Solar Atacama",
    sector: "Energía Renovable / Generación Solar + BESS",
    contextSummary:
      "Operación fotovoltaica de 171 MW en la Región de Tarapacá con integración de sistemas de almacenamiento en baterías (BESS), telemetría SCADA en tiempo real y convergencia de redes OT/TI en zona desértica.",
    problems: [
      "Microcortes intermitentes en enlaces de telemetría SCADA que ciegan temporalmente la sala de control.",
      "Actualizaciones de firmware en inversores y controladores BESS ejecutadas sin evaluación cruzada OT/TI.",
      "Alertas redundantes en plataformas de monitoreo que saturan a operadores y retrasan la detección de fallas reales.",
      "SLAs genéricos con proveedores de conectividad que no reflejan la criticidad de despacho eléctrico.",
    ],
    businessImpact:
      "Riesgo de vertimiento de energía, multas por desvío ante el Coordinador Eléctrico Nacional, degradación de vida útil en bancos BESS y tiempos de respuesta lentos ante eventos críticos en planta.",
    appliedPractices: [
      {
        practiceId: "control-cambios",
        justification:
          "Gobierna modificaciones en redes OT/TI, firewalls industriales y firmware BESS/SCADA evitando caídas por cambios no probados.",
        itActions: [
          "Clasificar parches y cambios de firmware en Estándar, Normal y Emergencia con evaluación conjunta OT/TI.",
          "Exigir pruebas en ambiente gemelo/laboratorio y plan de rollback validado antes de cada ventana.",
          "Coordinar un Calendario de Cambios alineado a ventanas de baja radiación o mantenimiento programado.",
        ],
        expectedBenefits: [
          "Reducción de incidentes post-cambio en sistemas SCADA y BESS.",
          "Trazabilidad técnica completa ante auditorías operacionales y de seguridad.",
        ],
        guidingPrincipleIds: ["pensar-holisticamente", "colaborar-visibilidad"],
      },
      {
        practiceId: "gestion-incidentes",
        justification:
          "Asegura restauración rápida de visibilidad SCADA y enlaces críticos minimizando pérdidas de generación.",
        itActions: [
          "Definir matriz de prioridad P1–P4 ligada a pérdida de telemetría o despacho de energía.",
          "Integrar Supervisión y Gestión de Eventos para disparar tickets automáticos ante caída de nodos críticos.",
          "Activar modelo Swarming entre ingeniería OT, redes y proveedor satelital/fibra para incidentes P1.",
        ],
        expectedBenefits: [
          "Menor MTTR en enlaces críticos de telemetría.",
          "Eliminación de tiempos muertos por escalamientos burocráticos entre OT y TI.",
        ],
        guidingPrincipleIds: ["colaborar-visibilidad", "optimizar-automatizar"],
      },
      {
        practiceId: "gestion-problemas",
        justification:
          "Elimina la causa raíz de microcortes recurrentes en enlaces desérticos y ruido de alertas SCADA.",
        itActions: [
          "Ejecutar RCA (5 Porqués / Ishikawa) sobre caídas repetitivas de gateways expuestos a oscilación térmica.",
          "Documentar workarounds en la KEDB para conmutación rápida a enlace de respaldo.",
          "Elevar cambios definitivos de arquitectura y depuración de reglas de eventos.",
        ],
        expectedBenefits: [
          "Disminución sostenida de falsas alarmas y microcortes recurrentes.",
          "Mayor estabilidad en la operación autónoma del sistema BESS.",
        ],
        guidingPrincipleIds: ["empezar-donde-esta", "mantenerlo-simple"],
      },
      {
        practiceId: "nivel-servicio",
        justification:
          "Alinea contratos de proveedores (UC) y tiempos de soporte con la criticidad real de generación 171 MW.",
        itActions: [
          "Establecer SLAs diferenciados para telemetría crítica vs. servicios administrativos de planta.",
          "Alinear contratos de telecomunicaciones y soporte OEM (UC) con metas de disponibilidad comprometidas.",
          "Realizar Service Reviews mensuales entre Operaciones, TI y proveedores clave.",
        ],
        expectedBenefits: [
          "Compromisos medibles alineados a continuidad de despacho eléctrico.",
          "Visibilidad transparente del desempeño real de proveedores en terreno.",
        ],
        guidingPrincipleIds: ["enfocarse-valor", "colaborar-visibilidad"],
      },
    ],
    keyRecommendations: [
      "Implementar gobierno unificado OT/TI con CMDB actualizada de activos SCADA, BESS y enlaces.",
      "Depurar umbrales en Supervisión y Gestión de Eventos para que solo alertas accionables generen incidentes.",
      "Vincular todo hallazgo de Service Review al Registro de Mejora Continua (CIR) con métricas trimestrales.",
    ],
  },
  {
    id: "tarapaca-logistica-zofri",
    company: "Tarapacá Logística – ZOFRI",
    sector: "Logística, Bodegaje y Comercio Exterior",
    contextSummary:
      "Operador logístico en Zona Franca de Iquique (ZOFRI) que gestiona bodegaje multicliente, sistema WMS, tramitación aduanera electrónica y conectividad inalámbrica en patios y galpones.",
    problems: [
      "Zonas ciegas y caídas de Wi-Fi en galpones metálicos que desconectan pistolas RF y detienen el picking.",
      "Errores recurrentes en la sincronización entre WMS y sistemas de visación aduanera en horas punta.",
      "Solicitudes de altas de clientes, perfiles WMS y equipos RF gestionadas por correo o WhatsApp sin trazabilidad.",
      "Quejas de clientes por retrasos en retiro de carga aunque TI reporte disponibilidad general en verde (Efecto Sandía).",
    ],
    businessImpact:
      "Congestión de camiones en accesos, incumplimiento de ventanas de despacho, sobrecostos por horas extra en bodega y riesgo de pérdida de clientes comerciales en ZOFRI.",
    appliedPractices: [
      {
        practiceId: "mesa-servicio",
        justification:
          "Centraliza el soporte de bodega, patio y área aduanera en un SPOC único eliminando canales informales.",
        itActions: [
          "Consolidar incidentes de RF, WMS y aduanas en un portal/línea única con registro obligatorio.",
          "Capacitar al Nivel 1 en fallas frecuentes de terminales RF y sesiones WMS (Shift-Left).",
          "Establecer comunicaciones rápidas a jefes de turno ante degradaciones del WMS.",
        ],
        expectedBenefits: [
          "Aumento de resolución en primer contacto (FCR) para incidencias de patio y bodega.",
          "Visibilidad real de la demanda operativa por turno y galpón.",
        ],
        guidingPrincipleIds: ["colaborar-visibilidad", "mantenerlo-simple"],
      },
      {
        practiceId: "solicitudes-servicio",
        justification:
          "Estandariza y acelera requerimientos repetitivos de perfiles WMS, nuevos clientes y reposición de pistolas RF.",
        itActions: [
          "Publicar un Catálogo de Solicitudes con formularios guiados para altas de usuarios, impresoras y RF.",
          "Definir flujos preaprobados con tiempos comprometidos claros para personal temporal en peaks comerciales.",
          "Integrar entrega de equipos RF con Gestión de Activos de TI para control de inventario.",
        ],
        expectedBenefits: [
          "Reducción de tiempos de habilitación de operarios de días a pocas horas.",
          "Menor carga administrativa y cero pérdidas de trazabilidad en equipamiento móvil.",
        ],
        guidingPrincipleIds: ["optimizar-automatizar", "mantenerlo-simple"],
      },
      {
        practiceId: "gestion-problemas",
        justification:
          "Resuelve de fondo los bloqueos WMS-Aduana y las zonas ciegas de conectividad en galpones.",
        itActions: [
          "Ejecutar RCA sobre caídas de enlaces RF y cuellos de botella en colas de integración aduanera.",
          "Publicar workarounds validados (modo offline/contingencia de guías) en la KEDB.",
          "Impulsar rediseño de cobertura inalámbrica y optimización de integraciones vía Control de Cambios.",
        ],
        expectedBenefits: [
          "Eliminación de detenciones recurrentes en horas punta de despacho.",
          "Reducción de reprocesos manuales en documentación aduanera.",
        ],
        guidingPrincipleIds: ["pensar-holisticamente", "empezar-donde-esta"],
      },
      {
        practiceId: "nivel-servicio",
        justification:
          "Corrige el Efecto Sandía midiendo el servicio según tiempos reales de despacho y ventanas aduaneras.",
        itActions: [
          "Redefinir SLAs midiendo disponibilidad del WMS y Wi-Fi específicamente en horario operativo crítico.",
          "Incorporar métricas de experiencia (XLA/CSAT) con supervisores de bodega y agentes de aduana.",
          "Ejecutar revisiones mensuales de servicio con gerencia de operaciones para priorizar mejoras.",
        ],
        expectedBenefits: [
          "Alineación real entre métricas de TI y cumplimiento de entregas a clientes ZOFRI.",
          "Decisiones de inversión enfocadas en los puntos de mayor fricción logística.",
        ],
        guidingPrincipleIds: ["enfocarse-valor", "progresar-iterativamente"],
      },
    ],
    keyRecommendations: [
      "Separar estrictamente incidentes (falla RF/WMS) de solicitudes (altas/equipos) en la Mesa de Servicio.",
      "Implementar monitoreo activo de puntos de acceso Wi-Fi y colas de integración aduanera.",
      "Mantener un Registro de Mejora Continua (CIR) conjunto entre Operaciones Logísticas y TI.",
    ],
  },
  {
    id: "teck-quebrada-blanca",
    company: "Teck – Quebrada Blanca",
    sector: "Gran Minería del Cobre (Operación en Altura)",
    contextSummary:
      "Faena minera de gran escala sobre los 4.400 m s. n. m. en la Región de Tarapacá, dependiente de redes críticas LTE/fibra, sistemas de despacho mina, teleoperación y soporte continuo 24/7 en turnos rotativos.",
    problems: [
      "Pérdidas de conectividad en sectores de rajo o planta concentradora que impactan despacho de camiones y telemetría.",
      "Traspasos incompletos de incidentes abiertos entre turnos 7x7 que duplican esfuerzos y extienden el MTTR.",
      "Mantenimientos de red o servidores ejecutados sin coordinación fina con ventanas operativas de planta.",
      "Dependencia de múltiples contratistas de TI/telecomunicaciones con estándares heterogéneos de respuesta en faena.",
    ],
    businessImpact:
      "Detención de equipos móviles de alto costo por hora, riesgo en comunicaciones de seguridad operacional en alta montaña y pérdida directa de tonelaje procesado.",
    appliedPractices: [
      {
        practiceId: "gestion-incidentes",
        justification:
          "Protege la continuidad de faena 24/7 restaurando redes críticas y sistemas de despacho con mínima demora.",
        itActions: [
          "Estandarizar protocolo de traspaso de turno (handover) obligatorio dentro de la herramienta ITSM.",
          "Activar Swarming multidisciplinario (redes mina, sistemas despacho, soporte terreno) para incidentes P1.",
          "Predefinir rutas de escalamiento 24/7 con tiempos estrictos vinculados a seguridad y producción.",
        ],
        expectedBenefits: [
          "Reducción significativa del MTTR en sistemas de despacho y comunicaciones críticas.",
          "Continuidad sin pérdida de contexto en cambios de turno 7x7.",
        ],
        guidingPrincipleIds: ["colaborar-visibilidad", "enfocarse-valor"],
      },
      {
        practiceId: "mesa-servicio",
        justification:
          "Provee soporte unificado 24/7 adaptado a condiciones de faena, campamento y oficinas corporativas.",
        itActions: [
          "Operar SPOC 24/7 con protocolos claros de priorización para usuarios en rajo, planta y sala integrada.",
          "Empoderar al Nivel 1 con base de conocimiento específica de sistemas mineros y diagnósticos remotos.",
          "Informar proactivamente el estado de servicios críticos a supervisores de turno.",
        ],
        expectedBenefits: [
          "Atención predecible y rápida en cualquier turno sin depender de contactos personales.",
          "Mayor productividad de operadores y supervisores en alta montaña.",
        ],
        guidingPrincipleIds: ["empezar-donde-esta", "mantenerlo-simple"],
      },
      {
        practiceId: "control-cambios",
        justification:
          "Asegura que actualizaciones en redes críticas, servidores y aplicaciones mineras no interrumpan producción.",
        itActions: [
          "Sincronizar el Calendario de Cambios con paradas programadas de planta y mantenimiento mina.",
          "Validar dependencias en la CMDB y exigir pruebas de respaldo/contingencia antes de autorizar cambios normales.",
          "Aplicar revisiones post-implementación (PIR) obligatorias para todo cambio de emergencia en faena.",
        ],
        expectedBenefits: [
          "Cero detenciones no planificadas causadas por mantenimientos de TI/redes.",
          "Coordinación efectiva entre contratistas tecnológicos y operaciones mineras.",
        ],
        guidingPrincipleIds: ["pensar-holisticamente", "colaborar-visibilidad"],
      },
      {
        practiceId: "mejora-continua",
        justification:
          "Impulsa madurez sostenida en disponibilidad, continuidad operacional y eficiencia de soporte 24/7.",
        itActions: [
          "Analizar quincenalmente tendencias de incidentes por zona de faena y contratista.",
          "Alimentar el CIR con mejoras de resiliencia de red y automatización de diagnósticos tempranos.",
          "Validar impacto de cada mejora contra KPIs de disponibilidad y continuidad del servicio.",
        ],
        expectedBenefits: [
          "Evolución progresiva de operación reactiva hacia prevención basada en datos.",
          "Mayor resiliencia operativa frente a condiciones climáticas extremas en altura.",
        ],
        guidingPrincipleIds: [
          "progresar-iterativamente",
          "optimizar-automatizar",
        ],
      },
    ],
    keyRecommendations: [
      "Integrar Gestión de Incidentes con Gestión de la Continuidad del Servicio (DRP) para escenarios climáticos extremos.",
      "Exigir a todos los contratistas de TI/telecomunicaciones operar sobre la misma plataforma ITSM y SLAs unificados.",
      "Consolidar la CMDB de infraestructura crítica (redes mina, enlaces, salas de control) como base de cambios y diagnóstico.",
    ],
  },
];

/* ============================================================================
 * 4. MATRIZ DE SÍNTOMAS — RADAR DE DIAGNÓSTICO RÁPIDO (7 ESCENARIOS)
 * ========================================================================== */

export const symptomMatrix: SymptomScenario[] = [
  {
    id: "sym-01",
    symptom:
      "Cada despliegue o actualización a producción provoca caídas inesperadas o rollback improvisado.",
    leadPracticeId: "control-cambios",
    supportPracticeIds: [
      "validacion-pruebas",
      "configuracion-servicio",
      "entrada-produccion",
    ],
    whyItWorks:
      "Evalúa riesgos y dependencias antes de tocar producción, exige plan de reversa y coordina ventanas sin colisiones.",
  },
  {
    id: "sym-02",
    symptom:
      "El mismo incidente vuelve a ocurrir todas las semanas y el equipo solo aplica reinicios o parches temporales.",
    leadPracticeId: "gestion-problemas",
    supportPracticeIds: [
      "gestion-incidentes",
      "conocimiento",
      "control-cambios",
    ],
    whyItWorks:
      "Separa la restauración rápida del análisis de causa raíz (RCA), documenta workarounds en la KEDB y gestiona la solución definitiva.",
  },
  {
    id: "sym-03",
    symptom:
      "Los usuarios piden soporte por WhatsApp o pasillo; los tickets se pierden y nadie sabe quién atiende qué.",
    leadPracticeId: "mesa-servicio",
    supportPracticeIds: [
      "gestion-incidentes",
      "solicitudes-servicio",
      "conocimiento",
    ],
    whyItWorks:
      "Establece un punto único de contacto (SPOC) trazable con triaje claro, comunicación constante y resolución en primer contacto.",
  },
  {
    id: "sym-04",
    symptom:
      "Las métricas técnicas de TI están en verde, pero gerencia y usuarios reclaman que el servicio es lento o malo.",
    leadPracticeId: "nivel-servicio",
    supportPracticeIds: [
      "relaciones",
      "medicion-reportes",
      "mejora-continua",
    ],
    whyItWorks:
      "Rompe el Efecto Sandía alineando los SLAs a resultados reales del negocio, midiendo experiencia (XLA) y haciendo Service Reviews.",
  },
  {
    id: "sym-05",
    symptom:
      "Los incidentes críticos tardan horas en resolverse porque rebotan entre equipos sin un responsable claro.",
    leadPracticeId: "gestion-incidentes",
    supportPracticeIds: [
      "supervision-eventos",
      "configuracion-servicio",
      "mesa-servicio",
    ],
    whyItWorks:
      "Prioriza por Impacto × Urgencia y aplica Swarming para restaurar el servicio rápido en lugar de escalar burocráticamente.",
  },
  {
    id: "sym-06",
    symptom:
      "Dar de alta un usuario, otorgar un acceso o entregar un equipo tarda días y satura a ingenieros especialistas.",
    leadPracticeId: "solicitudes-servicio",
    supportPracticeIds: [
      "catalogo-servicios",
      "activos-ti",
      "seguridad-informacion",
    ],
    whyItWorks:
      "Estandariza peticiones repetitivas en un catálogo con formularios guiados, aprobaciones claras y cumplimiento automatizable.",
  },
  {
    id: "sym-07",
    symptom:
      "Se identifican fallas y buenas ideas en retrospectivas, pero nunca se ejecutan ni se mide si generaron valor.",
    leadPracticeId: "mejora-continua",
    supportPracticeIds: [
      "medicion-reportes",
      "cambio-organizacional",
      "gestion-problemas",
    ],
    whyItWorks:
      "Estructura las iniciativas en el Registro de Mejora Continua (CIR), aplica ciclos PDCA con línea base y verifica impacto real.",
  },
];

/* ============================================================================
 * 5. TARJETAS DE REPASO ACTIVO — ACTIVE RECALL (10 TARJETAS)
 * ========================================================================== */

export const activeRecallItems: ActiveRecallItem[] = [
  {
    id: "recall-01",
    type: "escenario",
    contextTag: "Energía · Planta Solar",
    prompt:
      "Una actualización de firmware en inversores BESS sin pruebas previas deja sin telemetría SCADA a la sala de control. ¿Qué práctica lideró la brecha y cómo debió actuar?",
    answerPracticeId: "control-cambios",
    synergyIds: ["validacion-pruebas", "configuracion-servicio"],
    explanation:
      "Control de Cambios. Acción: clasificar como cambio normal, validar dependencias OT/TI en CMDB, probar rollback en laboratorio y agendar en ventana segura. Beneficio: cero caídas inducidas por cambios.",
  },
  {
    id: "recall-02",
    type: "concepto",
    contextTag: "ITIL 4 · Métricas",
    prompt:
      "¿Qué es el «Efecto Sandía» (Watermelon SLA) y qué práctica de ITIL 4 tiene la responsabilidad de erradicarlo?",
    answerPracticeId: "nivel-servicio",
    synergyIds: ["relaciones", "medicion-reportes"],
    explanation:
      "Gestión de Nivel de Servicio. Ocurre cuando indicadores técnicos muestran verde (ej. uptime) pero la percepción del negocio es roja. Acción: definir SLAs orientados a resultados y sumar métricas de experiencia (XLA) en Service Reviews.",
  },
  {
    id: "recall-03",
    type: "escenario",
    contextTag: "Minería · Faena 24/7",
    prompt:
      "Cae la red LTE del rajo afectando despacho de camiones. En vez de pasar el ticket lentamente de Nivel 1 a 2 y 3, se reúne a redes, despacho y terreno en una sola sala. ¿Qué práctica y técnica se aplican?",
    answerPracticeId: "gestion-incidentes",
    synergyIds: ["supervision-eventos", "mesa-servicio"],
    explanation:
      "Gestión de Incidentes mediante Swarming. Acción: priorizar como P1 (Impacto × Urgencia), convocar especialistas en paralelo y restaurar operación rápido. Beneficio: reducción directa del MTTR y menor detención de camiones.",
  },
  {
    id: "recall-04",
    type: "concepto",
    contextTag: "ITIL 4 · Causa Raíz",
    prompt:
      "¿Cuál es la diferencia clave entre un Workaround y la solución definitiva, y dónde debe quedar documentado el primero?",
    answerPracticeId: "gestion-problemas",
    synergyIds: ["conocimiento", "gestion-incidentes"],
    explanation:
      "Gestión de Problemas. El workaround reduce impacto temporalmente y se publica en la KEDB (Base de Errores Conocidos) para soporte; la solución definitiva elimina la causa raíz (RCA) mediante una solicitud a Control de Cambios.",
  },
  {
    id: "recall-05",
    type: "rubrica",
    contextTag: "Logística · ZOFRI",
    prompt:
      "En peak comercial, el alta de operarios temporales en el WMS y la entrega de pistolas RF tarda 4 días porque se pide por correo. Propón práctica, acciones TI y beneficio esperado.",
    answerPracticeId: "solicitudes-servicio",
    synergyIds: ["catalogo-servicios", "activos-ti"],
    explanation:
      "Gestión de Solicitudes de Servicio. Acciones: crear oferta en Catálogo con formulario guiado, preaprobación y control de stock en Activos de TI. Beneficio: entrega predecible en horas y menor carga sobre especialistas.",
  },
  {
    id: "recall-06",
    type: "escenario",
    contextTag: "Corporativo TI · Soporte",
    prompt:
      "El 65% de los tickets de soporte se escalan innecesariamente a Nivel 2 porque Nivel 1 carece de guías claras y los usuarios escriben directo a ingenieros. ¿Qué práctica debe fortalecerse?",
    answerPracticeId: "mesa-servicio",
    synergyIds: ["conocimiento", "solicitudes-servicio"],
    explanation:
      "Mesa de Servicio aplicando Shift-Left y SPOC. Acciones: unificar canales de entrada, dotar a Nivel 1 de base de conocimiento y medir FCR. Beneficio: mayor resolución en primer contacto y especialistas enfocados en tareas complejas.",
  },
  {
    id: "recall-07",
    type: "concepto",
    contextTag: "ITIL 4 · Gobierno",
    prompt:
      "¿Para qué sirve el Registro de Mejora Continua (CIR) y cómo se articula con el ciclo PDCA?",
    answerPracticeId: "mejora-continua",
    synergyIds: ["medicion-reportes", "cambio-organizacional"],
    explanation:
      "Mejora Continua. El CIR centraliza y prioriza iniciativas por valor/riesgo; cada iniciativa se ejecuta con ciclos cortos PDCA comparando KPIs contra una línea base. Beneficio: mejoras sostenibles y trazables en el tiempo.",
  },
  {
    id: "recall-08",
    type: "rubrica",
    contextTag: "Logística · Integración",
    prompt:
      "Cada fin de mes la interfaz WMS–Aduana se bloquea y TI solo reinicia el servicio. Según rúbrica, ¿qué práctica aplica y qué acciones concretas evitan que vuelva a ocurrir?",
    answerPracticeId: "gestion-problemas",
    synergyIds: ["control-cambios", "supervision-eventos"],
    explanation:
      "Gestión de Problemas. Acciones: ejecutar RCA del proceso batch, documentar contingencia en KEDB y emitir cambio definitivo en Control de Cambios. Beneficio: eliminación de bloqueos recurrentes en cierres mensuales.",
  },
  {
    id: "recall-09",
    type: "concepto",
    contextTag: "ITIL 4 · Tipos de Cambio",
    prompt:
      "¿Cuándo un cambio puede clasificarse como «Estándar» en ITIL 4 y por qué esto acelera la operación sin perder control?",
    answerPracticeId: "control-cambios",
    synergyIds: ["implementacion", "solicitudes-servicio"],
    explanation:
      "Control de Cambios. Un cambio es Estándar cuando es de bajo riesgo, bien entendido, repetible y preautorizado con procedimiento probado. Beneficio: evita cuellos de botella en el CAB y acelera entregas seguras.",
  },
  {
    id: "recall-10",
    type: "rubrica",
    contextTag: "Energía · Proveedores",
    prompt:
      "Un proveedor de fibra en planta solar tarda 18 horas en responder porque su contrato no distingue enlaces críticos SCADA de oficinas. ¿Qué práctica corrige esto y con qué sinergia?",
    answerPracticeId: "nivel-servicio",
    synergyIds: ["proveedores", "disponibilidad"],
    explanation:
      "Gestión de Nivel de Servicio en sinergia con Gestión de Proveedores. Acciones: segmentar SLAs por criticidad operacional y alinear contratos externos (UC) con penalidades y Service Reviews. Beneficio: tiempos de respuesta acordes al riesgo del negocio.",
  },
];

/* ============================================================================
 * 6. LOS 7 PRINCIPIOS GUÍA DE ITIL 4
 * ========================================================================== */

export const guidingPrinciples: GuidingPrinciple[] = [
  {
    id: "enfocarse-valor",
    code: "P1",
    name: "Enfocarse en el valor",
    shortDesc:
      "Todo lo que hace la organización debe mapearse, directa o indirectamente, a la creación de valor para clientes y partes interesadas.",
    practicalExample:
      "Medir la disponibilidad del WMS en ventanas reales de despacho aduanero en vez de presumir un 99.9% mensual promedio que no refleja retrasos a clientes.",
  },
  {
    id: "empezar-donde-esta",
    code: "P2",
    name: "Empezar donde se está",
    shortDesc:
      "Observar y medir objetivamente lo que ya existe y funciona antes de descartar procesos o herramientas para empezar desde cero.",
    practicalExample:
      "Auditar los tickets reales de los últimos 3 meses en planta o bodega antes de rediseñar el catálogo o comprar un nuevo ITSM.",
  },
  {
    id: "progresar-iterativamente",
    code: "P3",
    name: "Progresar iterativamente con retroalimentación",
    shortDesc:
      "Dividir el trabajo en iteraciones cortas y manejables que permitan recibir feedback temprano y corregir el rumbo rápido.",
    practicalExample:
      "Lanzar el portal de solicitudes primero con los 5 requerimientos más frecuentes (altas, VPN, RF) y ajustar según feedback de supervisores.",
  },
  {
    id: "colaborar-visibilidad",
    code: "P4",
    name: "Colaborar y promover la visibilidad",
    shortDesc:
      "Trabajar más allá de silos con información transparente mejora la toma de decisiones, acelera respuestas y genera confianza.",
    practicalExample:
      "Aplicar Swarming conjunto entre OT, TI y proveedores ante una caída SCADA, compartiendo el estado del incidente en tiempo real.",
  },
  {
    id: "pensar-holisticamente",
    code: "P5",
    name: "Pensar y trabajar holísticamente",
    shortDesc:
      "Ningún servicio o componente opera aislado; las decisiones deben considerar las 4 dimensiones y dependencias extremo a extremo.",
    practicalExample:
      "Evaluar cómo un parche de firmware en inversores BESS impacta red OT, telemetría SCADA, seguridad y compromisos de despacho eléctrico.",
  },
  {
    id: "mantenerlo-simple",
    code: "P6",
    name: "Mantenerlo simple y práctico",
    shortDesc:
      "Usar el mínimo número de pasos necesarios para lograr un objetivo; eliminar controles o métricas que no aportan valor.",
    practicalExample:
      "Preautorizar cambios estándar de bajo riesgo con un checklist breve en vez de exigir comité CAB semanal para cada ajuste rutinario.",
  },
  {
    id: "optimizar-automatizar",
    code: "P7",
    name: "Optimizar y automatizar",
    shortDesc:
      "Simplificar y estandarizar primero un proceso, y luego automatizar tareas repetitivas para liberar talento humano hacia trabajo complejo.",
    practicalExample:
      "Depurar las reglas de monitoreo SCADA antes de automatizar la creación de tickets P1 y el aprovisionamiento de accesos temporales.",
  },
];

/* ============================================================================
 * 7. ACTIVIDADES DE LA CADENA DE VALOR DEL SERVICIO (SVC — 6 ACTIVIDADES)
 * ========================================================================== */

export const valueChainActivities: ValueChainActivity[] = [
  {
    id: "planear",
    code: "SVC 01",
    name: "Planear",
    shortLabel: "Planear",
    description:
      "Asegura comprensión compartida de la visión, estado actual y dirección de mejora para todos los productos y servicios.",
  },
  {
    id: "mejorar",
    code: "SVC 02",
    name: "Mejorar",
    shortLabel: "Mejorar",
    description:
      "Garantiza la mejora continua de productos, servicios y prácticas en todas las actividades de la cadena de valor.",
  },
  {
    id: "involucrar",
    code: "SVC 03",
    name: "Involucrar",
    shortLabel: "Involucrar",
    description:
      "Proporciona comprensión clara de necesidades de partes interesadas, transparencia y relaciones continuas con usuarios.",
  },
  {
    id: "diseno-transicion",
    code: "SVC 04",
    name: "Diseño y transición",
    shortLabel: "Diseño y trans.",
    description:
      "Asegura que productos y servicios cumplan continuamente expectativas de calidad, costo y tiempo de llegada al mercado.",
  },
  {
    id: "obtener-construir",
    code: "SVC 05",
    name: "Obtener/construir",
    shortLabel: "Obtener/constr.",
    description:
      "Garantiza que los componentes del servicio estén disponibles cuando y donde se necesitan cumpliendo especificaciones.",
  },
  {
    id: "entregar-soportar",
    code: "SVC 06",
    name: "Entregar y soportar",
    shortLabel: "Entregar y sop.",
    description:
      "Asegura que los servicios se entreguen y soporten de acuerdo con las especificaciones acordadas y expectativas del negocio.",
  },
];

/* ============================================================================
 * 8. QUIZ DE DECISIÓN RÁPIDA (8 PREGUNTAS)
 * ========================================================================== */

export const quizQuestions: QuizQuestion[] = [
  {
    id: "quiz-01",
    scenario:
      "En Planta Solar Atacama, una actualización de firmware en un inversor se aplicó sin pruebas previas y dejó ciega la telemetría SCADA por 40 minutos.",
    options: [
      { id: "a", label: "Gestión de Solicitudes de Servicio" },
      { id: "b", label: "Control de Cambios" },
      { id: "c", label: "Mesa de Servicio" },
      { id: "d", label: "Gestión del Catálogo de Servicios" },
    ],
    correctOptionId: "b",
    relatedPracticeId: "control-cambios",
    explanation:
      "Control de Cambios evalúa riesgos y dependencias OT/TI, exige plan de pruebas/rollback y coordina ventanas seguras antes de modificar producción.",
  },
  {
    id: "quiz-02",
    scenario:
      "Cada lunes a las 09:00 cae la sincronización entre WMS y Aduanas en ZOFRI. El equipo de soporte reinicia el conector en 10 minutos, pero la falla vuelve la semana siguiente.",
    options: [
      { id: "a", label: "Gestión de Problemas" },
      { id: "b", label: "Gestión de Nivel de Servicio" },
      { id: "c", label: "Gestión de Solicitudes de Servicio" },
      { id: "d", label: "Mesa de Servicio" },
    ],
    correctOptionId: "a",
    relatedPracticeId: "gestion-problemas",
    explanation:
      "Reiniciar el servicio solo restaura temporalmente; Gestión de Problemas ejecuta análisis de causa raíz (RCA), documenta el workaround en la KEDB e impulsa la corrección definitiva.",
  },
  {
    id: "quiz-03",
    scenario:
      "El informe mensual de TI marca 99.8% de uptime en verde, pero gerencia logística reclama que los despachos se retrasan en hora punta por lentitud extrema del sistema.",
    options: [
      { id: "a", label: "Control de Cambios" },
      { id: "b", label: "Gestión de Incidentes" },
      { id: "c", label: "Gestión de Nivel de Servicio" },
      { id: "d", label: "Gestión de Solicitudes de Servicio" },
    ],
    correctOptionId: "c",
    relatedPracticeId: "nivel-servicio",
    explanation:
      "Es un clásico «Efecto Sandía» (Watermelon SLA). Gestión de Nivel de Servicio alinea SLAs a resultados reales del negocio e incorpora métricas de experiencia (XLA) en Service Reviews.",
  },
  {
    id: "quiz-04",
    scenario:
      "En faena Quebrada Blanca cae la red LTE que soporta el despacho de camiones. Se requiere restaurar la operación lo más rápido posible reuniendo redes, despacho y terreno en paralelo.",
    options: [
      { id: "a", label: "Mejora Continua" },
      { id: "b", label: "Gestión de Incidentes" },
      { id: "c", label: "Control de Cambios" },
      { id: "d", label: "Gestión de Solicitudes de Servicio" },
    ],
    correctOptionId: "b",
    relatedPracticeId: "gestion-incidentes",
    explanation:
      "Gestión de Incidentes prioriza por Impacto × Urgencia (P1) y utiliza Swarming para minimizar el impacto operacional y reducir el MTTR.",
  },
  {
    id: "quiz-05",
    scenario:
      "Al ingresar 30 operarios temporales de temporada alta, sus altas de usuario WMS y entrega de pistolas RF demoran 4 días porque se gestionan por correos sueltos.",
    options: [
      { id: "a", label: "Gestión de Problemas" },
      { id: "b", label: "Gestión de Incidentes" },
      { id: "c", label: "Gestión de Solicitudes de Servicio" },
      { id: "d", label: "Control de Cambios" },
    ],
    correctOptionId: "c",
    relatedPracticeId: "solicitudes-servicio",
    explanation:
      "No es una falla del servicio, sino una petición predefinida y repetible. Gestión de Solicitudes de Servicio la estandariza con formularios guiados, preaprobación y cumplimiento ágil.",
  },
  {
    id: "quiz-06",
    scenario:
      "Los operadores de planta escriben directo al WhatsApp personal de técnicos de TI; los casos se pierden en cambios de turno y nadie sabe cuántos tickets están abiertos.",
    options: [
      { id: "a", label: "Mesa de Servicio" },
      { id: "b", label: "Gestión de Nivel de Servicio" },
      { id: "c", label: "Mejora Continua" },
      { id: "d", label: "Control de Cambios" },
    ],
    correctOptionId: "a",
    relatedPracticeId: "mesa-servicio",
    explanation:
      "La Mesa de Servicio establece el punto único de contacto (SPOC) trazable, elimina el soporte informal y asegura comunicación y escalamiento controlado.",
  },
  {
    id: "quiz-07",
    scenario:
      "El equipo de TI detecta oportunidades de optimización tras cada cierre trimestral, pero las ideas quedan en actas sin priorización, sin dueño ni medición frente a una línea base.",
    options: [
      { id: "a", label: "Gestión de Incidentes" },
      { id: "b", label: "Mesa de Servicio" },
      { id: "c", label: "Mejora Continua" },
      { id: "d", label: "Control de Cambios" },
    ],
    correctOptionId: "c",
    relatedPracticeId: "mejora-continua",
    explanation:
      "Mejora Continua gestiona el Registro de Mejora Continua (CIR), prioriza por valor/esfuerzo y ejecuta ciclos PDCA verificables contra una línea base.",
  },
  {
    id: "quiz-08",
    scenario:
      "Un cambio de rutina (instalar un parche menor validado y de bajo riesgo) se retrasa 12 días esperando la reunión semanal del comité CAB.",
    options: [
      { id: "a", label: "Debe pasar a Gestión de Problemas" },
      { id: "b", label: "Debe clasificarse como Cambio Estándar preautorizado" },
      { id: "c", label: "Debe declararse Cambio de Emergencia" },
      { id: "d", label: "Debe cerrarse como Solicitud de Información" },
    ],
    correctOptionId: "b",
    relatedPracticeId: "control-cambios",
    explanation:
      "En ITIL 4 Control de Cambios descentraliza aprobaciones: los cambios de bajo riesgo y procedimiento probado se preautorizan como Cambios Estándar para evitar burocracia.",
  },
];

/* ============================================================================
 * 9. VERSUS — TRAMPAS CLÁSICAS DE EXAMEN (6 RONDAS)
 * ========================================================================== */

export const versusTraps: VersusTrap[] = [
  {
    id: "vs-01",
    pairTitle: "Incidente vs. Problema",
    prompt:
      "El servidor de despacho se congeló por tercera vez este mes. TI decide investigar los logs de memoria para erradicar el origen definitivo del bloqueo.",
    optionA: {
      label: "Gestión de Incidentes",
      practiceId: "gestion-incidentes",
    },
    optionB: {
      label: "Gestión de Problemas",
      practiceId: "gestion-problemas",
    },
    correct: "B",
    keyDistinction:
      "Incidente = restaurar rápido el servicio; Problema = investigar causa raíz (RCA) para que no vuelva a ocurrir.",
  },
  {
    id: "vs-02",
    pairTitle: "Incidente vs. Solicitud de Servicio",
    prompt:
      "Un analista nuevo necesita acceso de lectura al módulo de reportes del ERP y una licencia estándar para comenzar sus funciones el lunes.",
    optionA: {
      label: "Gestión de Incidentes",
      practiceId: "gestion-incidentes",
    },
    optionB: {
      label: "Gestión de Solicitudes de Servicio",
      practiceId: "solicitudes-servicio",
    },
    correct: "B",
    keyDistinction:
      "Incidente = algo dejó de funcionar o se degradó; Solicitud = petición predefinida y normal sin falla previa.",
  },
  {
    id: "vs-03",
    pairTitle: "Control de Cambios vs. Cambio Organizacional",
    prompt:
      "Se migrará el sistema de tickets a una nueva plataforma. RR. HH. y TI diseñan talleres, comunicación y acompañamiento para vencer la resistencia de los usuarios.",
    optionA: {
      label: "Control de Cambios",
      practiceId: "control-cambios",
    },
    optionB: {
      label: "Gestión del Cambio Organizacional",
      practiceId: "cambio-organizacional",
    },
    correct: "B",
    keyDistinction:
      "Control de Cambios gobierna riesgo técnico y despliegues en TI; Cambio Organizacional gestiona personas, cultura y adopción.",
  },
  {
    id: "vs-04",
    pairTitle: "Mesa de Servicio vs. Gestión de Incidentes",
    prompt:
      "La empresa busca establecer un canal único omnicanal (SPOC) para recibir, registrar y comunicar tanto fallas técnicas como peticiones de accesos y consultas.",
    optionA: {
      label: "Mesa de Servicio",
      practiceId: "mesa-servicio",
    },
    optionB: {
      label: "Gestión de Incidentes",
      practiceId: "gestion-incidentes",
    },
    correct: "A",
    keyDistinction:
      "Mesa de Servicio es el punto único de contacto (SPOC) para toda demanda; Incidentes es la práctica enfocada en restaurar fallas.",
  },
  {
    id: "vs-05",
    pairTitle: "Mejora Continua vs. Gestión de Problemas",
    prompt:
      "Un servicio funciona sin errores ni caídas, pero el área comercial propone rediseñar el flujo de aprobaciones para reducir el tiempo de espera de 48h a 6h.",
    optionA: {
      label: "Mejora Continua",
      practiceId: "mejora-continua",
    },
    optionB: {
      label: "Gestión de Problemas",
      practiceId: "gestion-problemas",
    },
    correct: "A",
    keyDistinction:
      "Problemas elimina causas raíz de fallas/incidentes; Mejora Continua optimiza cualquier servicio o práctica incluso sin fallas previas.",
  },
  {
    id: "vs-06",
    pairTitle: "Nivel de Servicio (SLA) vs. Catálogo de Servicios",
    prompt:
      "El negocio necesita una vista única y ordenada de todos los servicios de TI vigentes que puede consumir hoy, con su descripción y cómo solicitarlos.",
    optionA: {
      label: "Gestión de Nivel de Servicio",
      practiceId: "nivel-servicio",
    },
    optionB: {
      label: "Gestión del Catálogo de Servicios",
      practiceId: "catalogo-servicios",
    },
    correct: "B",
    keyDistinction:
      "Catálogo = qué servicios existen y están disponibles hoy; Nivel de Servicio = qué metas de desempeño (SLA) se comprometen y revisan.",
  },
];

/* ============================================================================
 * 10. DEFENSA POR CAPAS — RÚBRICA DE EVALUACIÓN (5 DESAFÍOS)
 * ========================================================================== */

export const rubricDefenseItems: RubricDefenseItem[] = [
  {
    id: "rubric-01",
    companyContext: "AES Chile – Planta Solar Atacama (171 MW + BESS)",
    problemStatement:
      "Se aplicaron parches de firmware en controladores BESS sin evaluación cruzada OT/TI ni plan de reversa, provocando pérdida temporal de telemetría SCADA.",
    layers: {
      impact:
        "Pérdida de visibilidad operacional en sala de control, riesgo de vertimiento de energía y posibles multas por desvío ante el Coordinador Eléctrico Nacional.",
      practiceId: "control-cambios",
      itActions: [
        "Clasificar cambios OT/TI (Estándar, Normal, Emergencia) con evaluación conjunta de dependencias en la CMDB.",
        "Exigir pruebas en ambiente de laboratorio y plan de rollback verificado antes de autorizar la ventana.",
        "Publicar y coordinar el Calendario de Cambios en horarios de baja radiación o mantenimiento programado.",
      ],
      benefitAndPrinciple:
        "Cero caídas inducidas por despliegues y trazabilidad auditable. Principio P5 (Pensar y trabajar holísticamente) al integrar OT, TI y despacho eléctrico.",
      guidingPrincipleId: "pensar-holisticamente",
    },
  },
  {
    id: "rubric-02",
    companyContext: "Tarapacá Logística – ZOFRI (Bodegaje y Aduanas)",
    problemStatement:
      "Cada cierre de mes la interfaz WMS–Aduana se bloquea en horas punta; soporte reinicia el conector pero el fallo reaparece el mes siguiente.",
    layers: {
      impact:
        "Congestión de camiones en patio, incumplimiento de ventanas aduaneras, sobrecostos por horas extra y deterioro de la relación con clientes ZOFRI.",
      practiceId: "gestion-problemas",
      itActions: [
        "Ejecutar RCA (5 Porqués / Ishikawa) sobre las colas y procesos batch de integración aduanera.",
        "Registrar el Error Conocido y publicar un workaround validado en la KEDB para contener rápido en Nivel 1.",
        "Generar solicitud de cambio (RFC) en Control de Cambios para corregir la arquitectura de sincronización.",
      ],
      benefitAndPrinciple:
        "Eliminación de bloqueos recurrentes y menor reproceso manual. Principio P2 (Empezar donde se está) usando evidencia real de logs e incidentes previos.",
      guidingPrincipleId: "empezar-donde-esta",
    },
  },
  {
    id: "rubric-03",
    companyContext: "Teck – Quebrada Blanca (Faena 4.400 m s. n. m.)",
    problemStatement:
      "Cae la red LTE en sector rajo afectando despacho de camiones; el ticket rebota entre contratistas y se pierde contexto en el cambio de turno 7x7.",
    layers: {
      impact:
        "Detención de camiones de alto costo por hora, riesgo en comunicaciones de seguridad en alta montaña y pérdida directa de tonelaje procesado.",
      practiceId: "gestion-incidentes",
      itActions: [
        "Clasificar inmediatamente como P1 (Impacto × Urgencia) y activar Swarming entre redes mina, despacho y terreno.",
        "Estandarizar traspaso de turno (handover) obligatorio dentro de la herramienta ITSM única.",
        "Mantener comunicación proactiva con supervisores de faena hasta confirmar restauración total.",
      ],
      benefitAndPrinciple:
        "Reducción directa del MTTR y continuidad operacional entre turnos 7x7. Principio P4 (Colaborar y promover la visibilidad) rompiendo silos entre contratistas.",
      guidingPrincipleId: "colaborar-visibilidad",
    },
  },
  {
    id: "rubric-04",
    companyContext: "Tarapacá Logística – ZOFRI (Temporada Alta)",
    problemStatement:
      "El alta de operarios temporales en el WMS y la entrega de pistolas RF tarda 4 días porque se solicita por correo y WhatsApp sin un flujo definido.",
    layers: {
      impact:
        "Personal contratado improductivo durante días críticos de peak comercial, saturación de ingenieros TI y pérdida de control sobre inventario RF.",
      practiceId: "solicitudes-servicio",
      itActions: [
        "Publicar un Catálogo de Solicitudes con formularios guiados para perfiles WMS y asignación de pistolas RF.",
        "Establecer aprobaciones predefinidas y flujos paralelos con Gestión de Activos de TI.",
        "Automatizar la creación de cuentas estándar con vencimiento programado al término de temporada.",
      ],
      benefitAndPrinciple:
        "Habilitación de operarios reducida de días a horas con trazabilidad completa. Principio P7 (Optimizar y automatizar) tras estandarizar la petición.",
      guidingPrincipleId: "optimizar-automatizar",
    },
  },
  {
    id: "rubric-05",
    companyContext: "AES Chile – Planta Solar Atacama (Proveedores)",
    problemStatement:
      "El reporte de TI marca 99.7% de disponibilidad global en verde, pero Operaciones sufre demoras de hasta 18 horas cuando falla un enlace crítico de telemetría.",
    layers: {
      impact:
        "Desalineación total entre el desempeño percibido por Operaciones y los reportes de TI (Efecto Sandía), exponiendo la generación a paradas prolongadas.",
      practiceId: "nivel-servicio",
      itActions: [
        "Segmentar SLAs por criticidad operacional (telemetría SCADA/BESS 24/7 vs. servicios administrativos).",
        "Alinear contratos externos (UC) con proveedores de fibra/satélite a los tiempos reales requeridos por planta.",
        "Instaurar Service Reviews mensuales con Operaciones sumando métricas de experiencia real (XLA).",
      ],
      benefitAndPrinciple:
        "Expectativas claras, fin del Efecto Sandía y gobierno efectivo de proveedores. Principio P1 (Enfocarse en el valor) midiendo lo que protege el negocio.",
      guidingPrincipleId: "enfocarse-valor",
    },
  },
];

/* ============================================================================
 * HELPERS DE CONSULTA RÁPIDA
 * ========================================================================== */

export function getPracticeById(id: string): Practice | undefined {
  return allPractices.find((practice) => practice.id === id);
}

export function getStrategicPracticeById(
  id: string
): StrategicPractice | undefined {
  return strategicPractices.find((practice) => practice.id === id);
}

export function getGuidingPrincipleById(
  id: string
): GuidingPrinciple | undefined {
  return guidingPrinciples.find((principle) => principle.id === id);
}

export function getValueChainActivityById(
  id: ValueChainActivityId
): ValueChainActivity | undefined {
  return valueChainActivities.find((activity) => activity.id === id);
}
