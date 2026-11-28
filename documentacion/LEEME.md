# Documentación de UMBRA

Edición del **28/11/2026**, basada en el frontend del repositorio.

| Archivo | Contenido |
| --- | --- |
| [Manual PDF](UMBRA-manual-completo.pdf) | Guía funcional y técnica con índice, texto seleccionable y listados numerados. |
| [Manual HTML](UMBRA-manual-completo.html) | Edición autónoma para navegar y buscar en el manual. |
| [Documentación y código ZIP](UMBRA-documentacion-y-codigo.zip) | Manual, informes y carpeta `codigo/` con los archivos editables, recursos y dependencias fijadas. |
| [Contenido técnico](contenido_manual.json) | Descripciones de los archivos y sus funciones. |
| [Manifiesto](manifiesto.json) | Rutas, tamaños, líneas y hashes SHA-256 de los archivos reproducidos. |
| [Verificación](verificacion.json) | Resultados de la comprobación de archivos, listados y PDF. |

## Qué cubre esta edición

- Capturas actuales de Inicio, Biblioteca, Inspiración, Ayuda HTML y Accesibilidad con datos ficticios, y enlaces a los repositorios y al archivo SQL.
- Portada y acciones según la sesión, cabecera con cierre de sesión y diseño de las pantallas de fichas, editor y Perfil.
- Menú de la cabecera, preguntas frecuentes en React y guía HTML con estilos propios.
- Accesibilidad con sesión desde Perfil o Ayuda, valores activos por perfil y enlaces de vuelta.
- Privacidad y uso desde Perfil, con el alcance de la sesión, la visibilidad, las preferencias y las copias.
- Sesión de Spring Boot y acceso a las funciones que requieren cuenta.
- Biblioteca privada en MariaDB, catálogo público, filtros compartidos y rutas de detalle según la propiedad de la ficha.
- Creación, edición, duplicado, favoritos, eliminación y subida de retratos en una petición independiente.
- Importación aditiva de copias JSON antiguas y alcance de la exportación actual.
- Generación, edición y guardado con retrato desde Inspiración, preferencias locales de accesibilidad, diseño adaptable, imágenes WebP, fuentes WOFF2 y PWA.
- Contrato HTTP que consume el frontend, proxy local, publicación y alcance de las pruebas.

## Abrir el proyecto del ZIP

1. Extrae el ZIP y abre `codigo/` en tu editor.
2. Arranca el backend Spring Boot en `http://localhost:8080`, con MariaDB configurada.
3. Instala las dependencias y arranca Vite desde `codigo/`:

```powershell
npm.cmd ci
npm.cmd run dev
```

Abre la dirección que muestre Vite y accede con tu cuenta. Puedes consultar también las instrucciones en el [README bilingüe](../README.md). El ZIP excluye backend, credenciales, datos de usuarios, dependencias instaladas, compilados e historial Git. En el ZIP, el README está en `codigo/README.md`.

## Herramientas y verificación

Desde la raíz del proyecto, genera el HTML y el manifiesto con Python. Para exportar el PDF, inicia Chrome o Edge en modo de depuración local con un perfil temporal. El exportador usa el puerto 9223 de forma predeterminada y admite otro mediante `UMBRA_PDF_CDP_PORT`. Ejecuta la verificación con Python y `lxml` antes de empaquetar.

```powershell
python documentacion/generar_manual.py --fecha 28/11/2026
node documentacion/exportar_pdf.mjs
python documentacion/verificar_manual.py
python documentacion/empaquetar_manual.py
```

El generador combina la [plantilla del manual](plantilla_manual.html), las capturas y las descripciones del código. El verificador compara los hashes y cada línea del HTML con los originales y comprueba el texto del PDF. El ZIP incluye `package-lock.json` para reproducir la instalación.

El manual refleja el contrato observado en el cliente. El código de Spring Boot, la configuración de MariaDB y las pruebas de extremo a extremo del backend quedan fuera de este repositorio.
