# Práctica Examen 1 - La Tricolor 🇪🇨

Este proyecto es una aplicación móvil híbrida desarrollada en **React Native** con **Expo** (v54) para la materia **Programación para Dispositivos Móviles (SI10-001)** del Décimo Semestre en la **Universidad Central del Ecuador**.

La aplicación muestra información detallada, la plantilla y el historial de la Selección Ecuatoriana de Fútbol ("La Tricolor").

---

## 📱 Pantallas y Estructura

La aplicación utiliza la navegación basada en archivos de `expo-router` y consta de las siguientes secciones:

### 1. Splash Screen Personalizado
Al iniciar la aplicación, se muestra una pantalla de carga personalizada durante **4 segundos**:
* **Ubicación:** [components/splash-screen.tsx](file:///c:/Users/USER/Documents/Universidad%20Central%20del%20Ecuador/Decimo%20Semestre/Programaci%C3%B3n%20para%20Dispositivos%20M%C3%B3viles%20SI10-001/Deberes%20Individuales/practica-examen-1/components/splash-screen.tsx)
* **Contenido:** Imagen representativa (`gato.png`) y el título "Práctica Examen Final".

### 2. Navegación por Pestañas (Tabs Layout)
Una vez transcurrido el tiempo de carga, se accede a la navegación principal:
* **Inicio (`/` - `app/(tabs)/index.tsx`):**
  * Presenta el escudo de la Federación Ecuatoriana de Fútbol, el título "La Tricolor" y una descripción introductoria.
  * Botones de acción rápida:
    * **Ver Plantilla**: Navega a la pestaña de la plantilla.
    * **Más Información**: Abre un modal detallado sobre la historia de la selección.
* **Plantilla (`/explore` - `app/(tabs)/explore.tsx`):**
  * Muestra el título "Plantilla" y una fotografía de alta resolución de la plantilla oficial de la selección ecuatoriana.
* **Modal Informativo (`/modal` - `app/modal.tsx`):**
  * Presenta un modal con el historial de participaciones de Ecuador en las Copas Mundiales de la FIFA (2002, 2006, 2014 y 2022).

---

## 🛠️ Tecnologías Utilizadas

* **Framework:** [Expo](https://expo.dev) y [React Native](https://reactnative.dev/).
* **Ruteador:** `expo-router` con navegación basada en pestañas y soporte para vistas modales.
* **Tipado:** TypeScript.
* **Estilos:** Vanilla StyleSheet de React Native para layouts flexibles, responsivos y adaptados a dispositivos móviles.

---

## 🚀 Cómo Empezar

Sigue los siguientes pasos para ejecutar la aplicación de forma local:

### 1. Instalar Dependencias
Instala los paquetes necesarios definidos en el `package.json`:
```bash
npm install
```

### 2. Iniciar el Servidor de Desarrollo
Ejecuta el comando para inicializar el bundler de Expo limpiando la caché si es necesario:
```bash
npx expo start -c
```

### 3. Ejecutar en Dispositivo o Emulador
En la consola de comandos de Expo, presiona:
* `a` para abrir en un emulador o dispositivo físico de **Android**.
* `w` para probar en el navegador **Web**.
* Utiliza la aplicación **Expo Go** en tu smartphone escaneando el código QR generado.
