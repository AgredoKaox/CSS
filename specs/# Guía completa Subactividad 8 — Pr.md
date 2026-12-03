# Guía completa: Subactividad 8 — Programar la adaptabilidad multiplataforma (Diseño Responsivo y Mobile First)

## Información general
- **Centro:** Centro Industrial de Mantenimiento Integral
- **Programa de formación:** Análisis y desarrollo de software
- **Ficha:** 3234206
- **Instructor-tutor:** John Freddy Becerra Castellanos
- **Subactividad:** 8 Programar la adaptabilidad multiplataforma (Diseño Responsivo y Mobile First)
- **Tiempo estimado:** 3 horas
- **Tipo de evidencia:** Desempeño / Producto / Conocimiento

## Contexto y puente lógico
Tu Catálogo de Productos luce increíble en la pantalla de tu computador gracias a la
arquitectura Grid y Flexbox, pero si lo abres en un celular en este momento, el menú
lateral aplastará las tarjetas y el diseño colapsará. Llegó el momento de cambiar el
paradigma mental: los profesionales no diseñan para monitores y luego intentan "encoger"
la web; diseñan primero para celulares y luego la "expanden".

En esta fase aplicarás la filosofía estricta de **Mobile First**: escribirás el código CSS
base para la pantalla más pequeña posible (donde todo fluye en una sola columna) y usarás
**Media Queries** para inyectar el diseño complejo de escritorio únicamente cuando la
pantalla del usuario tenga el tamaño suficiente.

## Objetivo
Transformar un layout de escritorio (Grid de dos columnas) en un diseño responsivo
Mobile First, usando la etiqueta `viewport`, CSS base para móvil, `flex-direction: column`,
y `@media (min-width: 768px)` para escalar a tabletas y escritorio, sin romper la
arquitectura existente.

---

## Momento 1 — Sesión de Entrenamiento (Instructor + Aprendiz)

### 1.1 Comprender el paradigma del rendimiento web móvil
Analiza, mediante la explicación técnica del instructor:
- Por qué forzar a un celular a descargar y procesar reglas CSS complejas de escritorio
  para luego sobrescribirlas **destruye el rendimiento** (performance).
- Cómo el enfoque **Mobile First** (usando `min-width`) **optimiza la carga** de la página.

### 1.2 Alistar el entorno para la metamorfosis espacial
Crear una nueva rama de trabajo para proteger la arquitectura Grid de escritorio mientras
se replantea todo el código desde los cimientos móviles.

```bash
git checkout -b feature/diseno-responsivo