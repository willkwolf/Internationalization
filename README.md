# Internationalization Study Project

**Autor:** William Camilo Artunduaga

## Descripción

Este es un proyecto de estudio para aprender y demostrar el uso de internacionalización (i18n) en aplicaciones web utilizando React y la biblioteca i18next. El proyecto incluye una aplicación simple que permite cambiar el idioma dinámicamente entre inglés, español y árabe, mostrando cómo implementar traducciones en una interfaz de usuario.

## Tecnologías Utilizadas

- **React**: Biblioteca para construir interfaces de usuario.
- **i18next**: Biblioteca para internacionalización.
- **react-i18next**: Integración de i18next con React.
- **Parcel**: Empaquetador para desarrollo y construcción.
- **Playwright**: Framework para pruebas end-to-end automatizadas.

## Instalación

1. Clona el repositorio:
   ```
   git clone https://github.com/willkwolf/Internationalization.git
   cd Internationalization
   ```

2. Instala las dependencias:
   ```
   npm install
   ```

3. Instala los navegadores para Playwright (opcional, para ejecutar pruebas):
   ```
   npx playwright install
   ```

## Uso

1. Inicia el servidor de desarrollo:
   ```
   npm start
   ```
   La aplicación estará disponible en `http://localhost:56066`.

2. Abre tu navegador y navega a la URL anterior. Verás una página con un título y un selector de idioma.

3. Cambia el idioma usando el selector desplegable para ver las traducciones en acción.

## Pruebas

Para ejecutar las pruebas automatizadas con Playwright:
```
npx playwright test
```

Las pruebas verifican que las traducciones cambien correctamente al seleccionar diferentes idiomas y generan capturas de pantalla en la carpeta `screenshots/`.

## Lo que se hizo

- Configuración de un proyecto React con Parcel.
- Integración de i18next para manejar traducciones.
- Creación de un componente React que cambia el idioma dinámicamente.
- Configuración de traducciones para inglés, español y árabe.
- Implementación de pruebas automatizadas con Playwright.
- Generación de capturas de pantalla durante las pruebas.
- Preparación del proyecto para compartir en GitHub, incluyendo .gitignore y README.

Este proyecto sirve como ejemplo práctico para entender cómo implementar internacionalización en aplicaciones React.