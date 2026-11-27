# MyPortfolio

Aplicación de portafolio personal creada con **React Native y Expo**. Se conservó el diseño original y se completaron las secciones solicitadas en la actividad.

## Requisitos

- Node.js y npm instalados.
- Expo Go en el teléfono, o un emulador Android/iOS. También se puede ejecutar en navegador.

## Instalación y ejecución

1. Abre una terminal dentro de la carpeta `MyPortfolio`.
2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Inicia Expo:

   ```bash
   npx expo start
   ```

4. Escanea el código QR con Expo Go, o presiona `a` para Android. Para abrir en navegador ejecuta `npm run web`.

## Secciones incluidas

- Presentación principal y perfil profesional.
- Información personal y ubicación.
- Tecnologías y habilidades.
- Proyectos con descripción y tecnologías utilizadas.
- Contacto por correo electrónico y enlaces opcionales a GitHub y LinkedIn.
- Visualización y descarga/compartir del CV en PDF.

## Personalizar el portafolio

Abre `App.js` y modifica el objeto `person` para actualizar nombre, descripción, ocupación, correo, ubicación y tus enlaces reales de GitHub y LinkedIn. Los botones de GitHub y LinkedIn aparecen cuando agregas una URL válida.

La foto del perfil es actualmente una imagen de ejemplo cargada desde internet. Puedes sustituir la URL de `uri` en el componente `Image` por una fotografía propia o por un recurso local.

Los proyectos y las habilidades se editan en los arreglos `projects` y `skills` dentro de `App.js`.

## Estructura del proyecto

```text
MyPortfolio/
├── App.js
├── index.js
├── app.json
├── babel.config.js
├── package.json
├── package-lock.json
├── eslint.config.js
├── assets/
│   ├── icon.png
│   ├── favicon.png
│   └── archivos de iconos de Android y pantalla de inicio
└── components/
    └── CV_Doustan_Mireles.pdf
```

`node_modules` no se incluye en el ZIP: npm lo crea automáticamente al ejecutar `npm install`.
