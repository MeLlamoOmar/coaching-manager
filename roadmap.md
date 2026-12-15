# Roadmap de Coaching Manager

## Estado actual

**Etapa 1.0 · Project Setup en curso.** El repositorio tiene la plantilla de WXT con React y TypeScript, las dependencias instaladas con pnpm y los puntos de entrada de la plantilla. `pnpm compile` pasa. Vitest, la estructura del Core y el primer commit están pendientes.

**Siguiente tarea.** Instalar Vitest como dependencia de desarrollo y agregar un script `test` que ejecute la suite una vez. Esto deja listo el entorno para probar las reglas del Core conforme se implementen.

**Criterios de aceptación.** Vitest figura en `devDependencies`, `pnpm test` invoca Vitest en modo de ejecución única y `pnpm compile` sigue pasando. Mientras no existan pruebas, Vitest puede informar que no encontró archivos de prueba.

## Etapa 1 · Core Business Logic

El Core será TypeScript independiente de React, WXT, Chrome y APIs externas. Crear los archivos conforme hagan falta.

### 1.0 · Project Setup

- [x] Inicializar WXT con React y TypeScript.
- [x] Verificar `pnpm compile`.
- [ ] Instalar Vitest y agregar el script de pruebas.
- [ ] Organizar la estructura inicial del Core.
- [ ] Crear el commit inicial.

### 1.1 · Data Modeling

- [ ] Definir `Associate`, `Coaching`, `WeeklySheet` y `CoachingJob`.

### 1.2 · Associate Management

- [ ] Filtrar empleados por supervisor y buscarlos por correo.
- [ ] Identificar empleados con coachings pendientes y cubrir estos casos con pruebas unitarias.

### 1.3 · Coaching Management

- [ ] Determinar por separado si está pendiente el coaching de KPIs o el de información semanal.
- [ ] Manejar el contenido general compartido por los empleados y calcular el progreso semanal.
- [ ] Agregar pruebas unitarias.

### 1.4 · Form Preparation

- [ ] Combinar los datos del empleado y del coaching con los campos fijos y variables para Jotform.
- [ ] Agregar pruebas unitarias.

### 1.5 · Validation

- [ ] Validar campos obligatorios, correos, fechas y registros incompletos.

### 1.6 · Queue Management

- [ ] Generar la cola de formularios pendientes y administrar sus estados.
- [ ] Evitar duplicados y manejar errores y reintentos.

### 1.7 · Core Testing

- [ ] Simular el flujo completo con datos ficticios y verificar casos límite.
- [ ] Refactorizar según lo que revele la cobertura del flujo.

## Etapas posteriores

- [ ] **2 · Jotform Integration.** Definir los campos reales cuando estén disponibles. Rellenar el formulario mediante el DOM, activar y desactivar la casilla que dispara la lógica condicional, permitir la revisión humana, detectar el envío exitoso y preparar el siguiente formulario pendiente.
- [ ] **3 · Google Sheets Integration.** Leer la pestaña semanal y los estados de ambos coachings por empleado. Marcar cada casilla únicamente tras confirmar el envío correspondiente. El feedback individual queda fuera del alcance inicial.
- [ ] **4 · Authentication.** Incorporar OAuth 2.0 para acceder a Google Sheets.
- [ ] **5 · Chrome Extension Architecture.** Coordinar los módulos con el servicio en segundo plano y los scripts de contenido de Manifest V3. Guardar configuraciones y preferencias con Chrome Storage.
- [ ] **6 · User Interface.** Crear el panel lateral con React y Tailwind CSS v4. Permitir separar manualmente el contenido de los dos coachings cada semana, revisar la cola y consultar el progreso.
- [ ] **7 · Testing & Security.** Verificar el flujo integrado, los permisos de la extensión y el manejo de datos.
- [ ] **8 · Corporate Distribution.** Preparar la distribución corporativa.

## Registro de progreso

Al cerrar una tarea, marca su casilla, registra la verificación y actualiza el estado actual con el siguiente paso.

| Fecha | Avance | Verificación |
| --- | --- | --- |
| 2026-12-14 | Plantilla inicial de WXT, React y TypeScript disponible. | `pnpm compile` ejecutado correctamente. |
