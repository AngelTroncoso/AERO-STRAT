# AERO-STRAT // Anatomía de Vehículos Militares & Laboratorio ARTUμ

Plataforma educativa interactiva OSINT desarrollada con React, TypeScript, Vite y Three.js para analizar y descomponer componentes de ingeniería de vehículos militares (aviones, tanques y barcos) y simular el algoritmo **ARTUμ** (adaptación táctica de MuZero de DeepMind volada por la USAF en el Lockheed U-2S Dragon Lady el 15 de diciembre de 2020).

## Módulos Principales

1. **Despiece Interactivo 2D CAD + Visor 3D WebGL (`VehicleAnalyzer`, `BlueprintCanvas`, `Vehicle3DViewport`)**
   - **Aviones**: Lockheed U-2S "Dragon Lady" (12 piezas) y Lockheed Martin F-22A Raptor (13 piezas).
   - **Helicópteros**: Boeing AH-64E Apache Guardian (12 piezas) y Sikorsky UH-60M Black Hawk (12 piezas).
   - **Tanques**: M1A2 SEP v3 Abrams (13 piezas) y Krauss-Maffei Wegmann Leopard 2A7V (12 piezas).
   - **Barcos**: Destructor Clase Arleigh Burke Flight III (13 piezas) y Portaaviones Nuclear Clase Gerald R. Ford CVN-78 (12 piezas).
   - **Misiles**: Tomahawk Block V BGM-109 (12 piezas) y MBDA Meteor BVRAAM Ramjet (12 piezas).
   - **Controles**: Despiece Explosivo (`0%–100%`), Rayos X, flujos sistémicos animados, zoom/paneo 2D, órbita 3D con plano de corte transversal (`Corte 3D`) e interdependencias navegables.

2. **Historia Interactiva Scrollytelling (`MissionScrollytelling`)**
   - Tour de 4 capítulos sobre la misión histórica U-2S × ARTUμ (estratosfera, contenedores Kubernetes DO-178, radar `ASARS-2A` y *Human-Machine Teaming*).

3. **Laboratorio ARTUμ (`ArtumuLab`, `artumuMcts.ts`)**
   - Análisis de las 3 redes de MuZero ($h_\theta$, $g_\theta$, $f_\theta$) + árbol MCTS (PUCT).
   - Simulador táctico paso a paso y **Modo Desafío: Tú vs ARTUμ**.

4. **Laboratorios Físicos "What-If" (`PhysicsLabs`, `physicsLabs.ts`)**
   - Simulador polar de Sección Radar (RCS) y sigilo (`F-22A` vs 4.ª generación).
   - Simulador de balística terminal APFSDS (`M256 L/44` vs `Rh-120 L/55A1`) frente a blindaje inclinado.

5. **Comparador 1v1, Certificación XP y Planes OSINT (`EngineeringMatrix`, `EducationalQuiz`, `CommercialShowcase`)**
   - Comparador lado a lado entre plataformas y buscador transversal de las 75 piezas.
   - Evaluación de 10 preguntas con retos de diagnóstico, XP, 4 insignias, credencial compartible y modo presentación con puntero láser + audio táctico opcional.

## Ejecución Local

```bash
npm install
npm run dev
```

## Pruebas y Compilación

```bash
npm test
npm run build
```
