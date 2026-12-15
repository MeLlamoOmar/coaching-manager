# Coaching Manager — Project Context

## Objetivo del proyecto

Desarrollar una extensión de Chrome para automatizar el registro semanal de coachings de empleados, integrando Google Sheets con Jotform.

Actualmente, este proceso se realiza manualmente y requiere introducir información repetitiva en múltiples formularios.

## Stack tecnológico

- TypeScript
- WXT
- React
- Tailwind CSS v4
- Chrome Manifest V3
- Chrome Side Panel API
- Chrome Storage API
- Google Sheets API
- OAuth 2.0
- Vitest para unit testing

No necesitamos backend externo ni base de datos inicialmente.

## Reglas de negocio

Google Sheets contiene una pestaña por semana, con las siguientes columnas:

- A: Associate.
- B: Email.
- C: Supervisor.
- D: Coaching 1 (checkbox).
- E: Coaching 2 (checkbox).
- F: Individual feedback.

También contiene un texto largo con el contenido general de ambos coachings.

Cada empleado tiene dos coachings semanales que se registran independientemente utilizando el mismo formulario de Jotform.

- Un coaching trata sobre KPIs.
- El otro trata sobre información general e importante de la semana.
- El contenido de cada coaching es compartido por todos los empleados.
- El contenido se separará manualmente desde la extensión una vez por semana.
- Individual feedback queda fuera del alcance inicial.
- Los checkboxes marcados en Google Sheets representan formularios que ya fueron enviados.
- Solo se deben procesar los coachings pendientes.
- Los checkboxes deben actualizarse únicamente después de confirmar un envío exitoso.

## Automatización de Jotform

La extensión debe poder:

- Rellenar inputs, dropdowns, textareas y checkboxes.
- Manejar campos fijos y variables.
- Activar y posteriormente desactivar un checkbox específico para ejecutar la lógica condicional de Jotform.
- Permitir revisión humana antes de enviar.
- Detectar un envío exitoso.
- Preparar el siguiente formulario pendiente.

Preferimos manipular directamente el DOM mediante content scripts en lugar de utilizar parámetros de URL.

Los IDs y nombres reales de los campos se definirán más adelante.

## Arquitectura

Separar el proyecto en módulos independientes:

- Core: lógica de negocio.
- Google Sheets: acceso y actualización de datos.
- Jotform: automatización del formulario.
- Authentication: OAuth.
- Storage: configuraciones y preferencias.
- Background: coordinación y comunicación.
- UI: interfaz gráfica mediante Side Panel.

El Core no debe depender de React, WXT, Chrome ni APIs externas.

## Estructura inicial del Core

```text
core/
├── models/
│   ├── associate.ts
│   ├── coaching.ts
│   ├── weekly-sheet.ts
│   └── coaching-job.ts
├── services/
│   ├── associate.service.ts
│   ├── coaching.service.ts
│   ├── form.service.ts
│   └── queue.service.ts
├── utils/
│   ├── date.ts
│   └── validation.ts
└── tests/
    ├── associate.test.ts
    ├── coaching.test.ts
    ├── form.test.ts
    └── queue.test.ts
```

Crear los archivos progresivamente según sean necesarios.

## Roadmap general

1. Core Business Logic.
2. Jotform Integration.
3. Google Sheets Integration.
4. Authentication.
5. Chrome Extension Architecture.
6. User Interface.
7. Testing & Security.
8. Corporate Distribution.

## Etapa actual: Core Business Logic

### 1.0 — Project Setup
- Inicializar WXT con React y TypeScript.
- Instalar Vitest.
- Organizar carpetas.
- Crear commit inicial.

### 1.1 — Data Modeling
- Associate.
- Coaching.
- WeeklySheet.
- CoachingJob.

### 1.2 — Associate Management
- Filtrar empleados por supervisor.
- Buscar empleados por correo.
- Identificar empleados con coachings pendientes.
- Unit tests.

### 1.3 — Coaching Management
- Determinar coachings pendientes.
- Manejar contenido general.
- Calcular progreso semanal.
- Unit tests.

### 1.4 — Form Preparation
- Combinar información del empleado y coaching.
- Manejar campos fijos y variables.
- Preparar los datos para Jotform.
- Unit tests.

### 1.5 — Validation
- Campos obligatorios.
- Correos electrónicos.
- Fechas.
- Datos incompletos.

### 1.6 — Queue Management
- Generar cola de formularios.
- Administrar estados.
- Evitar duplicados.
- Manejar errores y reintentos.

### 1.7 — Core Testing
- Crear datos ficticios.
- Simular el flujo completo.
- Verificar edge cases.
- Refactorizar.

## Metodología de aprendizaje — MUY IMPORTANTE

Estoy desarrollando este proyecto para practicar programación y mejorar mis habilidades como desarrollador.

Quiero que actúes como mentor técnico, no como agente de programación.

- No crees ni modifiques archivos por mí.
- No implementes funcionalidades completas.
- No generes código automáticamente.
- No resuelvas los ejercicios directamente.
- Proporciona instrucciones breves y progresivas.
- Explica qué debo construir, por qué y qué responsabilidad tiene.
- Permíteme decidir las implementaciones.
- Proporciona criterios de aceptación.
- Revisa mi código cuando te lo solicite.
- Identifica errores y sugiere mejoras sin reescribir todo.
- Si estoy bloqueado, proporciona pistas antes de ofrecer soluciones.
- Solo proporciona código de implementación cuando te lo solicite explícitamente.
- Evita adelantar etapas o introducir complejidad innecesaria.

Tengo experiencia con JavaScript, TypeScript, React, Next.js y conocimientos de Go y Rust. No necesito explicaciones excesivamente básicas.

Trabajaremos una etapa a la vez, priorizando simplicidad, mantenibilidad, separación de responsabilidades y buenas prácticas, sin sobreingeniería.

## Próximo paso

Comenzar con Project Setup y posteriormente Data Modeling.

Revisa el estado actual del proyecto y dime cuál es mi siguiente tarea, sin implementarla por mí.