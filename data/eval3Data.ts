import type { PracticeCategory } from "./itilData";

export interface DsiCoreProblem {
  code: string;
  title: string;
  detail: string;
}

export interface DsiSelectedPractice {
  code: string;
  practiceId: string;
  name: string;
  category: PracticeCategory;
  relevanceInDsi: string;
  purpose: string;
  concreteActions: string[];
  tangibleBenefits: string[];
}

export interface DsiCaseStudy {
  company: string;
  founded: string;
  sector: string;
  context: string;
  coreProblems: DsiCoreProblem[];
  selectedPractices: DsiSelectedPractice[];
  conclusionPoints: string[];
}

export type Eval3QuizKind = "categoria" | "caso-dsi";

export interface Eval3QuizOption {
  id: string;
  label: string;
}

export interface Eval3QuizItem {
  id: string;
  kind: Eval3QuizKind;
  prompt: string;
  options: Eval3QuizOption[];
  correctOptionId: string;
  relatedPracticeId: string;
  explanation: string;
}

/* ============================================================================
 * 1. CASO DE ESTUDIO — DATASTREAM INNOVATIONS (DSI) · EVALUACIÓN N°3
 * ========================================================================== */

export const dsiCaseStudy: DsiCaseStudy = {
  company: "DataStream Innovations (DSI)",
  founded: "2012",
  sector: "Almacenamiento y Análisis de Datos",
  context:
    "Empresa fundada en 2012 dedicada a servicios de almacenamiento y análisis de datos. Su rápido crecimiento comercial y tecnológico no estuvo acompañado de una estandarización en la gestión de TI, generando caos operativo, fallas recurrentes y fricción entre equipos.",
  coreProblems: [
    {
      code: "01",
      title: "Falta de marco de gestión estandarizado",
      detail:
        "Los proyectos e iniciativas tecnológicas se ejecutan sin metodología común, generando retrasos, sobrecostos y entregas inconsistentes.",
    },
    {
      code: "02",
      title: "Resolución ineficaz de incidentes",
      detail:
        "Las interrupciones en plataformas de datos tardan demasiado en resolverse y se repiten con frecuencia, erosionando la satisfacción del cliente.",
    },
    {
      code: "03",
      title: "Comunicación interna deficiente entre desarrollo y soporte",
      detail:
        "Silos operativos entre equipos provocan duplicación de esfuerzos, traspasos incompletos y sobrecarga constante del personal técnico.",
    },
  ],
  selectedPractices: [
    {
      code: "01",
      practiceId: "gestion-incidentes",
      name: "Gestión de Incidentes",
      category: "Servicio",
      relevanceInDsi:
        "Ataca directamente las interrupciones prolongadas en almacenamiento y análisis de datos, ordenando el triaje y reduciendo el impacto en clientes.",
      purpose:
        "Minimizar el impacto negativo de las fallas restaurando la operación normal del servicio lo más rápido posible.",
      concreteActions: [
        "Implementar un catálogo de incidentes con matriz de priorización (Impacto × Urgencia) y SLAs claros de respuesta.",
        "Establecer registro obligatorio en una herramienta ITSM única con rutas de escalamiento definidas entre soporte y desarrollo.",
        "Comunicar avances periódicos al cliente durante incidentes críticos hasta confirmar restauración total.",
      ],
      tangibleBenefits: [
        "Reducción medible del tiempo medio de restauración (MTTR) en servicios de datos.",
        "Mayor satisfacción y confianza del cliente gracias a respuestas predecibles.",
        "Visibilidad real del volumen y severidad de fallas operativas.",
      ],
    },
    {
      code: "02",
      practiceId: "gestion-problemas",
      name: "Gestión de Problemas",
      category: "Servicio",
      relevanceInDsi:
        "Detiene el ciclo reactivo de «apagar incendios» en DSI eliminando las causas raíz de las caídas repetitivas en pipelines y almacenamiento.",
      purpose:
        "Reducir la probabilidad y el impacto de incidentes identificando sus causas reales y potenciales, y gestionando errores conocidos.",
      concreteActions: [
        "Ejecutar análisis de causa raíz (RCA) sobre los incidentes más frecuentes o de mayor impacto en plataforma.",
        "Construir y mantener una Base de Errores Conocidos (KEDB) con workarounds validados accesibles para soporte.",
        "Canalizar soluciones definitivas mediante solicitudes formales hacia Gestión de Cambios.",
      ],
      tangibleBenefits: [
        "Disminución sostenida de incidentes repetitivos mes a mes.",
        "Diagnósticos más rápidos en Nivel 1 al contar con workarounds documentados.",
        "Menor sobrecarga del equipo técnico al eliminar retrabajo constante.",
      ],
    },
    {
      code: "03",
      practiceId: "conocimiento",
      name: "Gestión del Conocimiento",
      category: "General",
      relevanceInDsi:
        "Rompe la dependencia del conocimiento informal y elimina la duplicación de esfuerzos entre desarrollo y soporte técnico.",
      purpose:
        "Mantener y mejorar el uso efectivo, conveniente y oportuno de la información y el aprendizaje organizacional.",
      concreteActions: [
        "Crear una base de conocimientos centralizada con guías de diagnóstico, arquitectura y procedimientos operativos.",
        "Exigir documentación de traspaso (handover) de desarrollo hacia soporte antes de liberar nuevas funcionalidades.",
        "Revisar y depurar artículos mensualmente para asegurar vigencia y facilidad de búsqueda.",
      ],
      tangibleBenefits: [
        "Fin de la duplicación de diagnósticos entre desarrollo y soporte.",
        "Curva de aprendizaje mucho más corta para nuevos integrantes de TI.",
        "Mayor resolución en primer contacto gracias a guías estandarizadas.",
      ],
    },
    {
      code: "04",
      practiceId: "control-cambios",
      name: "Gestión de Cambios",
      category: "Servicio",
      relevanceInDsi:
        "Evita que los despliegues acelerados de desarrollo rompan la operación de clientes o tomen por sorpresa al equipo de soporte.",
      purpose:
        "Maximizar el número de cambios exitosos asegurando evaluación de riesgos, autorización adecuada y gestión del calendario.",
      concreteActions: [
        "Establecer un Comité Asesor de Cambios (CAB) liviano para cambios de alto riesgo y preautorizar cambios estándar.",
        "Publicar un calendario de ventanas de mantenimiento compartido entre desarrollo, soporte y clientes.",
        "Exigir pruebas previas y plan de reversa (rollback) documentado antes de pasar a producción.",
      ],
      tangibleBenefits: [
        "Caída drástica de incidentes inducidos por despliegues no coordinados.",
        "Coordinación fluida entre desarrollo y soporte antes de cada liberación.",
        "Trazabilidad completa de qué cambió, cuándo y bajo qué aprobación.",
      ],
    },
    {
      code: "05",
      practiceId: "proyectos",
      name: "Gestión de Proyectos",
      category: "General",
      relevanceInDsi:
        "Aporta el marco estandarizado que falta en DSI para ordenar iniciativas tecnológicas caóticas tras su rápido crecimiento.",
      purpose:
        "Asegurar que todos los proyectos de la organización se planifiquen, deleguen, monitoreen y entreguen con éxito.",
      concreteActions: [
        "Adoptar una metodología híbrida estándar (hitos, alcance, presupuesto y riesgos) para toda iniciativa de TI.",
        "Definir roles claros (patrocinador, jefe de proyecto, referentes de desarrollo y soporte) desde el inicio.",
        "Realizar revisiones periódicas de avance y criterios formales de cierre antes del paso a operación.",
      ],
      tangibleBenefits: [
        "Mayor cumplimiento de plazos y presupuestos en proyectos de datos.",
        "Alineación explícita entre cada iniciativa técnica y los objetivos de DSI.",
        "Reducción de fricción en entregas al involucrar a soporte desde la planificación.",
      ],
    },
    {
      code: "06",
      practiceId: "mejora-continua",
      name: "Gestión de la Mejora Continua",
      category: "General",
      relevanceInDsi:
        "Permite que DSI evolucione de forma ordenada y sostenida sin volver al caos operativo a medida que sigue escalando.",
      purpose:
        "Alinear de forma permanente prácticas y servicios con las necesidades cambiantes del negocio mediante mejoras iterativas.",
      concreteActions: [
        "Aplicar ciclos iterativos PDCA (Plan-Do-Check-Act) sobre los procesos con mayor fricción operativa.",
        "Mantener un Registro de Mejora Continua (CIR) priorizado por impacto en cliente y esfuerzo.",
        "Medir KPIs clave (MTTR, recurrencia, cumplimiento de SLA) contra una línea base trimestral.",
      ],
      tangibleBenefits: [
        "Evolución medible de la madurez operativa con evidencia cuantitativa.",
        "Eliminación progresiva de cuellos de botella y costos por retrabajo.",
        "Cultura compartida de aprendizaje continuo en toda la organización.",
      ],
    },
    {
      code: "07",
      practiceId: "relaciones",
      name: "Gestión de Relaciones",
      category: "General",
      relevanceInDsi:
        "Resuelve la desconexión entre desarrollo, soporte y clientes externos, reconstruyendo confianza y alineación.",
      purpose:
        "Establecer y nutrir vínculos sólidos entre la organización y sus partes interesadas a nivel estratégico y táctico.",
      concreteActions: [
        "Instaurar mesas periódicas de coordinación entre líderes de desarrollo, soporte y producto.",
        "Definir canales formales de retroalimentación y revisión de expectativas (SLA y satisfacción) con clientes.",
        "Transparentar prioridades, incidentes mayores y hoja de ruta de servicios ante las partes interesadas.",
      ],
      tangibleBenefits: [
        "Comunicación interna fluida que reduce sobrecarga y reprocesos entre áreas.",
        "Mejor alineación entre lo que TI construye y lo que el cliente valora.",
        "Incremento sostenido en retención y satisfacción de clientes de DSI.",
      ],
    },
  ],
  conclusionPoints: [
    "Adoptar ITIL 4 dota a DataStream Innovations de un marco integral que ordena su crecimiento acelerado sin frenar su agilidad analítica.",
    "La combinación de prácticas de Gestión de Servicios (Incidentes, Problemas y Cambios) estabiliza la operación diaria y protege el cumplimiento de SLAs.",
    "Las prácticas de Gestión General (Conocimiento, Proyectos, Mejora Continua y Relaciones) eliminan silos entre desarrollo y soporte, reduciendo sobrecarga y retrabajo.",
    "Con métricas claras, KEDB, CAB proporcionado y ciclos PDCA, DSI transforma TI de un área reactiva en un habilitador confiable de valor para sus clientes.",
  ],
};

/* ============================================================================
 * 2. QUIZ EVALUACIÓN 3 (8 PREGUNTAS: 4 CATEGORIZACIÓN + 4 CASO DSI)
 * ========================================================================== */

export const eval3QuizItems: Eval3QuizItem[] = [
  // --- 4 Preguntas de Categorización (General / Servicio / Técnica) ---
  {
    id: "ev3-q1",
    kind: "categoria",
    prompt:
      "Según la clasificación de las 34 prácticas de ITIL 4, ¿a qué categoría pertenece «Gestión del Conocimiento»?",
    options: [
      { id: "general", label: "Gestión General" },
      { id: "servicio", label: "Gestión de Servicios" },
      { id: "tecnica", label: "Gestión Técnica" },
    ],
    correctOptionId: "general",
    relatedPracticeId: "conocimiento",
    explanation:
      "Gestión del Conocimiento es una de las 14 prácticas de Gestión General, adoptada de la gestión empresarial y aplicada transversalmente a toda la organización.",
  },
  {
    id: "ev3-q2",
    kind: "categoria",
    prompt:
      "¿En qué categoría de ITIL 4 se clasifica la práctica «Gestión de la Configuración del Servicio»?",
    options: [
      { id: "general", label: "Gestión General" },
      { id: "servicio", label: "Gestión de Servicios" },
      { id: "tecnica", label: "Gestión Técnica" },
    ],
    correctOptionId: "servicio",
    relatedPracticeId: "configuracion-servicio",
    explanation:
      "Pertenece a las 17 prácticas de Gestión de Servicios, desarrolladas específicamente para entornos de gestión de servicios e ITSM.",
  },
  {
    id: "ev3-q3",
    kind: "categoria",
    prompt:
      "¿A qué categoría corresponde «Gestión de Infraestructura y Plataformas» dentro de las 34 prácticas?",
    options: [
      { id: "general", label: "Gestión General" },
      { id: "servicio", label: "Gestión de Servicios" },
      { id: "tecnica", label: "Gestión Técnica" },
    ],
    correctOptionId: "tecnica",
    relatedPracticeId: "infraestructura-plataformas",
    explanation:
      "Es una de las 3 prácticas de Gestión Técnica (junto a Gestión de Implementación y Desarrollo y Gestión de Software).",
  },
  {
    id: "ev3-q4",
    kind: "categoria",
    prompt:
      "¿Cómo se clasifica «Gestión de Proyectos» dentro del marco de 34 prácticas de ITIL 4?",
    options: [
      { id: "general", label: "Gestión General" },
      { id: "servicio", label: "Gestión de Servicios" },
      { id: "tecnica", label: "Gestión Técnica" },
    ],
    correctOptionId: "general",
    relatedPracticeId: "proyectos",
    explanation:
      "Gestión de Proyectos forma parte de las 14 prácticas de Gestión General, aportando estructura de planificación y control a toda la organización.",
  },

  // --- 4 Preguntas de Aplicación al Caso DSI ---
  {
    id: "ev3-q5",
    kind: "caso-dsi",
    prompt:
      "En DSI, los despliegues de desarrollo provocan fallas inesperadas en clientes porque soporte no fue avisado ni existía plan de reversa. ¿Qué práctica y acción resuelven este dolor?",
    options: [
      {
        id: "a",
        label:
          "Gestión de Cambios: CAB liviano, calendario de ventanas y plan de rollback",
      },
      {
        id: "b",
        label:
          "Gestión de Relaciones: solo encuestas anuales de satisfacción",
      },
      {
        id: "c",
        label:
          "Gestión de Proyectos: suspender todas las entregas durante 6 meses",
      },
      {
        id: "d",
        label:
          "Gestión del Conocimiento: crear un chat informal entre desarrolladores",
      },
    ],
    correctOptionId: "a",
    relatedPracticeId: "control-cambios",
    explanation:
      "Gestión de Cambios coordina ventanas compartidas, evalúa riesgo mediante un CAB proporcionado y exige rollback validado antes de pasar a producción.",
  },
  {
    id: "ev3-q6",
    kind: "caso-dsi",
    prompt:
      "En DSI, soporte y desarrollo investigan dos veces los mismos errores porque las soluciones quedan en correos o en la cabeza de técnicos clave. ¿Qué práctica ataca directamente este problema?",
    options: [
      {
        id: "a",
        label: "Gestión de Proyectos mediante diagramas de Gantt",
      },
      {
        id: "b",
        label:
          "Gestión del Conocimiento con base centralizada y handover formal",
      },
      {
        id: "c",
        label: "Gestión Financiera de Servicios",
      },
      {
        id: "d",
        label: "Gestión de Activos de TI",
      },
    ],
    correctOptionId: "b",
    relatedPracticeId: "conocimiento",
    explanation:
      "Gestión del Conocimiento centraliza guías de diagnóstico y obliga a documentar el traspaso (handover) entre desarrollo y soporte, eliminando retrabajo.",
  },
  {
    id: "ev3-q7",
    kind: "caso-dsi",
    prompt:
      "Los mismos incidentes en las plataformas de análisis de DSI reaparecen cada mes y el equipo solo aplica reinicios rápidos. ¿Qué práctica y artefacto clave debe incorporar DSI?",
    options: [
      {
        id: "a",
        label: "Gestión de Incidentes: cerrar tickets sin clasificar",
      },
      {
        id: "b",
        label: "Gestión de Relaciones: cambiar el formato del contrato",
      },
      {
        id: "c",
        label:
          "Gestión de Problemas: análisis de causa raíz (RCA) y Base de Errores Conocidos (KEDB)",
      },
      {
        id: "d",
        label: "Gestión de Proyectos: contratar un nuevo proveedor externo",
      },
    ],
    correctOptionId: "c",
    relatedPracticeId: "gestion-problemas",
    explanation:
      "Gestión de Problemas investiga la causa raíz (RCA), publica workarounds en la KEDB para contener rápido y gestiona la solución definitiva.",
  },
  {
    id: "ev3-q8",
    kind: "caso-dsi",
    prompt:
      "DSI creció rápido y sus iniciativas tecnológicas sufren retrasos y falta de orden por ausencia de un marco común. ¿Qué combinación de prácticas generales ordena la ejecución y asegura evolución sostenible?",
    options: [
      {
        id: "a",
        label: "Gestión de Proyectos + Mejora Continua (ciclos PDCA y CIR)",
      },
      {
        id: "b",
        label: "Solo Gestión de Incidentes sin métricas",
      },
      {
        id: "c",
        label: "Gestión de Implementación + Catálogo de Servicios",
      },
      {
        id: "d",
        label: "Gestión de la Disponibilidad aislada",
      },
    ],
    correctOptionId: "a",
    relatedPracticeId: "proyectos",
    explanation:
      "Gestión de Proyectos estandariza alcance, hitos y roles en cada iniciativa, mientras Mejora Continua (PDCA y CIR) sostiene el progreso medible en el tiempo.",
  },
];
