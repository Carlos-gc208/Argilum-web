/* Equipo de ejemplo de la web de Argilum.
   Son los datos inventados de las pruebas del programa (tests/snapshots, "sobremesa_juegos"):
   no son de ningún equipo real. Este archivo lo genera una herramienta; si lo editas a mano,
   respeta las comillas y las comas. Cambiado a mano el 22/12/2026: «Resto de tu carpeta de
   usuario» (31,2 GiB, antes 41,2), para que las partes sumen lo usado; «Otras … carpetas»
   (38,2 y 7,4 GiB, antes 17,7 GiB y 545 MiB), para que el detalle sume su parte; y «1 nuevo y 1 sigue». */
window.ARGILUM_EJEMPLO = {
 "createdUtc": "2026-11-15T10:30:00Z",
 "diag": {
  "seconds": "3,2",
  "verdict": {
   "title": "Hay 1 cosa que conviene mirar",
   "subtitle": "1 aviso y 2 notas informativas",
   "tone": "warn"
  },
  "tiles": [
   {
    "title": "Memoria",
    "value": "10,6 de 15,9 GiB",
    "bar": 0.667,
    "lines": [
     "66,7 % en uso · 2 módulos DDR4"
    ]
   },
   {
    "title": "Discos (libre)",
    "disks": [
     {
      "label": "C:",
      "fraction": 0.9,
      "value": "10 %",
      "warn": true
     },
     {
      "label": "D:",
      "fraction": 0.74,
      "value": "26 %",
      "warn": false
     },
     {
      "label": "E:",
      "fraction": 0.0005,
      "value": "100 %",
      "warn": false
     }
    ]
   },
   {
    "title": "Procesador",
    "value": "AMD Ryzen 5 5600X 6-Core Processor",
    "bar": 0.34,
    "lines": [
     "34,0 % de uso",
     "6 núcleos, 12 hilos"
    ]
   },
   {
    "title": "Tarjeta gráfica",
    "value": "NVIDIA GeForce GTX 1660 SUPER",
    "lines": [
     "Pantalla: 1920 × 1080 a 143 Hz",
     "Controlador del 06/12/2024"
    ]
   }
  ],
  "findings": [
   {
    "chip": "warn",
    "label": "AVISO",
    "title": "Poco espacio libre en C:\\",
    "confidence": "Confianza alta",
    "evidence": [
     "C:\\: 44,7 GiB libres de 446,1 GiB (10,0 % libre)"
    ],
    "meaning": "El volumen C:\\ tiene poco espacio libre. Cuando un volumen se queda sin espacio, Windows y los programas pueden no poder instalar actualizaciones ni guardar datos. Argilum avisa por debajo de unos umbrales propios, que no son una norma de Microsoft.",
    "impact": "Puede dificultar las actualizaciones y los programas que necesitan espacio de trabajo. Todavía hay margen, pero conviene actuar.",
    "todo": "Libera espacio en C:\\: mueve o elimina lo que no necesites. Si es la unidad de Windows, el análisis de espacio de Argilum (la sección Espacio de la ventana, o el comando argilum space) indica qué ocupa más. Argilum no borra nada por su cuenta: si te propone un arreglo, antes te pide permiso.",
    "check": "Vuelve a ejecutar el diagnóstico y comprueba que el espacio libre de C:\\ ha aumentado, o míralo en Este equipo, en el Explorador de archivos.",
    "id": "storage.low_free_space",
    "fix": "a2:limpieza",
    "aboutSpace": true
   },
   {
    "chip": "info",
    "label": "INFORMACIÓN",
    "title": "El controlador de la tarjeta gráfica es de hace 23 meses",
    "confidence": "Confianza media",
    "evidence": [
     "Adaptador de pantalla: NVIDIA GeForce GTX 1660 SUPER",
     "Fecha del controlador: 06/12/2024 (hace 23 meses)",
     "Versión del controlador: 31.0.15.4633"
    ],
    "meaning": "Un controlador antiguo no está roto: si todo funciona bien, puede esperar. Los fabricantes publican versiones nuevas con correcciones y mejoras de compatibilidad, sobre todo para juegos recientes. Las tarjetas gráficas antiguas a veces ya no reciben controladores nuevos, y eso también es normal. Argilum lo señala a partir de 18 meses, un criterio propio.",
    "impact": "Algunos juegos o programas recientes pueden funcionar peor o mostrar fallos que una versión nueva ya corrige.",
    "todo": "Si juegas o usas programas que dependen de la tarjeta gráfica, consulta si hay una versión más nueva en la web del fabricante de la tarjeta o del equipo. Evita las herramientas de terceros que prometen actualizar todos los controladores.",
    "check": "En el Administrador de dispositivos, Adaptadores de pantalla, Propiedades, pestaña Controlador, aparecen la fecha y la versión. Después de actualizar, vuelve a ejecutar el diagnóstico.",
    "id": "gpu.old_driver",
    "fix": null,
    "aboutSpace": false
   },
   {
    "chip": "info",
    "label": "INFORMACIÓN",
    "title": "Hay 12 programas activados para arrancar con Windows",
    "confidence": "Confianza media",
    "evidence": [
     "Entradas de inicio registradas: 18 (12 activadas y 6 desactivadas)",
     "Activadas: 3 para todos los usuarios y 9 para un usuario u otras"
    ],
    "meaning": "Cada programa que arranca con Windows alarga el encendido y ocupa memoria desde el principio. Argilum cuenta solo los que no has desactivado: lee la marca que Windows pone al desactivar uno. Esa marca no la documenta Microsoft, y Argilum no ve lo que arranca por otras vías (servicios, tareas programadas, aplicaciones de la Tienda), así que la lista de Windows puede tener alguno más o alguno menos. Argilum lo menciona desde 10 programas activados, un criterio propio.",
    "impact": "Cuantos más programas arrancan, más tarda el equipo en estar listo tras encenderlo.",
    "todo": "Abre Configuración, Aplicaciones, Inicio (Aplicaciones de inicio): ahí cada programa tiene un interruptor y el impacto que Windows calcula para él. Desactiva los que no necesites al encender; el programa sigue instalado y se puede abrir cuando quieras. Lo mismo está en el Administrador de tareas (Ctrl + Mayús + Esc), pestaña Aplicaciones de arranque (Inicio en Windows 10). Argilum no cambia nada.",
    "check": "En esa misma pantalla, el interruptor de los que hayas desactivado debe quedar en Desactivado (en el Administrador de tareas, la columna Estado dice Deshabilitado). Al volver a analizar, Argilum los cuenta como desactivados y el número de activados baja.",
    "id": "system.many_startup_programs",
    "fix": "a2:arranque",
    "aboutSpace": false
   }
  ]
 },
 "games": {
  "verdict": {
   "title": "Hay 1 cosa que puede influir en los juegos",
   "subtitle": "1 aviso y 2 notas informativas",
   "tone": "warn"
  },
  "tiles": [
   {
    "title": "Procesador",
    "value": "AMD Ryzen 5 5600X 6-Core Processor",
    "bar": 0.34,
    "lines": [
     "34,0 % de uso",
     "6 núcleos, 12 hilos"
    ]
   },
   {
    "title": "Memoria",
    "value": "10,6 de 15,9 GiB",
    "bar": 0.667,
    "lines": [
     "66,7 % en uso · 2 módulos DDR4"
    ]
   },
   {
    "title": "Tarjeta gráfica",
    "value": "NVIDIA GeForce GTX 1660 SUPER",
    "lines": [
     "Pantalla: 1920 × 1080 a 143 Hz",
     "Controlador del 06/12/2024"
    ]
   },
   {
    "title": "Discos físicos",
    "value": "SSD, SATA, 447,1 GiB",
    "lines": [
     "Windows está en C:",
     "SSD, SATA, 223,6 GiB · E:",
     "Disco duro (HDD), SATA, 931,5 GiB · D:"
    ]
   }
  ],
  "checks": [
   {
    "label": "Controlador de la tarjeta gráfica",
    "status": "1 hallazgo",
    "tone": "info"
   },
   {
    "label": "Cantidad y uso de la memoria",
    "status": "Sin nada que destacar",
    "tone": "ok"
   },
   {
    "label": "Disco donde está Windows",
    "status": "Sin nada que destacar",
    "tone": "ok"
   },
   {
    "label": "Espacio libre en los discos",
    "status": "1 hallazgo",
    "tone": "warn"
   },
   {
    "label": "Programas que arrancan con Windows",
    "status": "1 hallazgo",
    "tone": "info"
   }
  ],
  "unknown": [
   "Cuántas imágenes por segundo da un juego: Argilum no lo mide. Para saber si un cambio se nota, anota varias pasadas de la prueba de rendimiento del juego antes y después, y haz las cuentas en Comparar, pestaña Medidas.",
   "Qué tarjeta gráfica usa cada juego, en un equipo que tiene dos.",
   "En qué disco está instalado cada juego.",
   "La temperatura del procesador y de la tarjeta gráfica mientras juegas.",
   "La frecuencia máxima que admite tu pantalla: Argilum solo ve la que usa ahora (en el bloque Tarjeta gráfica, si Windows la dice). Compárala con la que anuncia el fabricante del monitor.",
   "Los ajustes de Windows y de cada juego."
  ]
 },
 "space": {
  "seconds": "41,7",
  "verdict": {
   "title": "C: tiene 44,6 GiB libres de 446,1 GiB",
   "tone": "warn"
  },
  "subtitle": "1 aviso y 6 notas informativas",
  "subtitleHidden": "1 aviso y 5 notas informativas",
  "usedFraction": 0.9,
  "used": "401,5 GiB usados",
  "free": "44,6 GiB libres (10,0 %)",
  "usedGib": 401.5,
  "parts": [
   {
    "label": "Datos de tus aplicaciones",
    "size": "99,9 GiB",
    "share": "25 %",
    "gib": 99.9,
    "note": "Parcial: 1 elemento sin permiso de lectura; Argilum no pide permisos de administrador",
    "folders": [
     {
      "name": "Local › NVIDIA",
      "size": "21,7 GiB",
      "gib": 21.7
     },
     {
      "name": "Local › Packages",
      "size": "20,7 GiB",
      "gib": 20.7
     },
     {
      "name": "Local › Google",
      "size": "13,5 GiB",
      "gib": 13.5
     },
     {
      "name": "Roaming › Lanzador",
      "size": "5,8 GiB",
      "gib": 5.8
     },
     {
      "name": "Otras 183 carpetas",
      "size": "38,2 GiB",
      "gib": 38.2
     }
    ],
    "foldersHidden": [
     {
      "name": "Programa 1",
      "size": "21,7 GiB",
      "gib": 21.7
     },
     {
      "name": "Programa 2",
      "size": "20,7 GiB",
      "gib": 20.7
     },
     {
      "name": "Programa 3",
      "size": "13,5 GiB",
      "gib": 13.5
     },
     {
      "name": "Programa 4",
      "size": "5,8 GiB",
      "gib": 5.8
     },
     {
      "name": "Otras 183 carpetas",
      "size": "38,2 GiB",
      "gib": 38.2
     }
    ]
   },
   {
    "label": "Vídeos",
    "size": "62,3 GiB",
    "share": "16 %",
    "gib": 62.3,
    "note": "",
    "folders": [],
    "foldersHidden": []
   },
   {
    "label": "Datos de programas",
    "size": "56,0 GiB",
    "share": "14 %",
    "gib": 56.0,
    "note": "Parcial: 83 elementos sin permiso de lectura; Argilum no pide permisos de administrador",
    "folders": [
     {
      "name": "Emulador",
      "size": "47,4 GiB",
      "gib": 47.4
     },
     {
      "name": "(nombre personal oculto)",
      "size": "1,2 GiB",
      "gib": 1.2
     },
     {
      "name": "Otras 28 carpetas",
      "size": "7,4 GiB",
      "gib": 7.4
     }
    ],
    "foldersHidden": [
     {
      "name": "Programa 1",
      "size": "47,4 GiB",
      "gib": 47.4
     },
     {
      "name": "Programa 2",
      "size": "1,2 GiB",
      "gib": 1.2
     },
     {
      "name": "Otras 28 carpetas",
      "size": "7,4 GiB",
      "gib": 7.4
     }
    ]
   },
   {
    "label": "Windows",
    "size": "38,3 GiB",
    "share": "10 %",
    "gib": 38.3,
    "note": "Parcial: se acabó el tiempo; lo que falta se cuenta en Protegido por Windows",
    "folders": [],
    "foldersHidden": []
   },
   {
    "label": "Resto de tu carpeta de usuario",
    "size": "31,2 GiB",
    "share": "8 %",
    "gib": 31.2,
    "note": "",
    "folders": [],
    "foldersHidden": []
   },
   {
    "label": "Descargas",
    "size": "23,6 GiB",
    "share": "6 %",
    "gib": 23.6,
    "note": "",
    "folders": [],
    "foldersHidden": []
   },
   {
    "label": "Archivos de programa (32 bits)",
    "size": "22,7 GiB",
    "share": "6 %",
    "gib": 22.7,
    "note": "",
    "folders": [],
    "foldersHidden": []
   },
   {
    "label": "Archivos de programa",
    "size": "16,3 GiB",
    "share": "4 %",
    "gib": 16.3,
    "note": "Parcial: 3 elementos sin permiso de lectura; Argilum no pide permisos de administrador",
    "folders": [],
    "foldersHidden": []
   },
   {
    "label": "Otras carpetas de la unidad",
    "size": "14,3 GiB",
    "share": "4 %",
    "gib": 14.3,
    "note": "Parcial: 6 elementos sin permiso de lectura; Argilum no pide permisos de administrador",
    "folders": [],
    "foldersHidden": []
   },
   {
    "label": "Documentos",
    "size": "12,4 GiB",
    "share": "3 %",
    "gib": 12.4,
    "note": "",
    "folders": [],
    "foldersHidden": []
   },
   {
    "label": "Protegido por Windows",
    "size": "9,5 GiB",
    "share": "2 %",
    "gib": 9.5,
    "note": "Lo que Windows no deja leer sin permisos de administrador y lo que no dio tiempo a medir",
    "folders": [],
    "foldersHidden": []
   },
   {
    "label": "Archivo de paginación",
    "size": "8,5 GiB",
    "share": "2 %",
    "gib": 8.5,
    "note": "",
    "folders": [],
    "foldersHidden": []
   },
   {
    "label": "Archivo de hibernación",
    "size": "6,4 GiB",
    "share": "2 %",
    "gib": 6.4,
    "note": "",
    "folders": [],
    "foldersHidden": []
   },
   {
    "label": "Imágenes",
    "size": "119 MiB",
    "share": "0 %",
    "gib": 0.1162,
    "note": "",
    "folders": [],
    "foldersHidden": []
   },
   {
    "label": "Archivo de intercambio",
    "size": "16 MiB",
    "share": "0 %",
    "gib": 0.0156,
    "note": "",
    "folders": [],
    "foldersHidden": []
   }
  ],
  "findings": [
   {
    "chip": "warn",
    "label": "AVISO",
    "title": "Poco espacio libre en C:\\",
    "confidence": "Confianza alta",
    "evidence": [
     "C:\\: 44,6 GiB libres de 446,1 GiB (10,0 % libre)"
    ],
    "meaning": "El volumen C:\\ tiene poco espacio libre. Cuando un volumen se queda sin espacio, Windows y los programas pueden no poder instalar actualizaciones ni guardar datos. Argilum avisa por debajo de unos umbrales propios, que no son una norma de Microsoft.",
    "impact": "Puede dificultar las actualizaciones y los programas que necesitan espacio de trabajo. Todavía hay margen, pero conviene actuar.",
    "todo": "Libera espacio en C:\\: el ranking de arriba y los demás hallazgos de este informe dicen dónde está. Mueve o elimina lo que no necesites. Argilum no borra nada por su cuenta: si te propone un arreglo, antes te pide permiso.",
    "check": "Vuelve a ejecutar el análisis de espacio y comprueba que el espacio libre de C:\\ ha aumentado, o míralo en Este equipo, en el Explorador de archivos.",
    "id": "storage.low_free_space",
    "fix": "a2:limpieza",
    "aboutSpace": false
   },
   {
    "chip": "info",
    "label": "INFORMACIÓN",
    "title": "El archivo de hibernación ocupa 6,4 GiB",
    "confidence": "Confianza alta",
    "evidence": [
     "Archivo de hibernación: 6,4 GiB (1,6 % de lo usado en C:)"
    ],
    "meaning": "Windows guarda en este archivo el contenido de la memoria al hibernar y lo usa también para el inicio rápido. Su tamaño depende de la memoria del equipo: según la documentación de Microsoft, el tipo completo ocupa por defecto en torno al 40 % de la memoria y el reducido, que solo sirve para el inicio rápido, en torno al 20 %.",
    "impact": "Es espacio reservado de forma permanente en la unidad del sistema, aunque nunca llegues a hibernar el equipo.",
    "todo": "Si usas Hibernar, déjalo como está. Si no lo usas, Windows permite dos cosas, las dos con permisos de administrador desde sus opciones de energía: pasar el archivo al tipo reducido (el inicio rápido sigue funcionando y el archivo ocupa aproximadamente la mitad) o desactivar la hibernación (el archivo desaparece, pero el inicio rápido también se desactiva). Argilum no lo cambia.",
    "check": "Vuelve a ejecutar el análisis de espacio: el archivo de hibernación debe ocupar menos o no aparecer.",
    "id": "storage.hibernation",
    "fix": null,
    "aboutSpace": false
   },
   {
    "chip": "info",
    "label": "INFORMACIÓN",
    "title": "Local › Google ocupa 13,5 GiB en Datos de tus aplicaciones",
    "confidence": "Confianza media",
    "evidence": [
     "Datos de tus aplicaciones › Local › Google: 13,5 GiB (3,4 % de lo usado en C:)"
    ],
    "meaning": "Es la carpeta de datos de Google Chrome: perfil, extensiones y la caché de las páginas visitadas. Argilum solo mide el tamaño de la carpeta: no sabe qué parte es caché y qué parte son datos que quieres conservar.",
    "impact": "Es espacio que crece con el uso y que el propio programa puede volver a necesitar: liberarlo es una ganancia parcial y temporal.",
    "todo": "En Chrome, en el menú, Eliminar datos de navegación, marcando solo las imágenes y archivos en caché, se libera la caché sin perder contraseñas ni marcadores. Hazlo siempre desde el propio programa o desde Windows, nunca borrando la carpeta a mano. Argilum no lo cambia.",
    "check": "Vuelve a ejecutar el análisis de espacio y compara el tamaño de esa carpeta en el detalle de las partes grandes.",
    "id": "storage.known_cache",
    "fix": null,
    "aboutSpace": false
   },
   {
    "chip": "info",
    "label": "INFORMACIÓN",
    "title": "Local › NVIDIA ocupa 21,7 GiB en Datos de tus aplicaciones",
    "confidence": "Confianza media",
    "evidence": [
     "Datos de tus aplicaciones › Local › NVIDIA: 21,7 GiB (5,4 % de lo usado en C:)"
    ],
    "meaning": "Es la carpeta del controlador de NVIDIA, donde guarda la caché de sombreadores de los juegos (los archivos que compila para no repetir ese trabajo cada vez). Argilum solo mide el tamaño de la carpeta: no sabe qué parte es caché y qué parte son datos que quieres conservar.",
    "impact": "Es espacio que crece con el uso y que el propio programa puede volver a necesitar: liberarlo es una ganancia parcial y temporal.",
    "todo": "El controlador tiene un límite de tamaño para esa caché, que se ajusta en el panel de control de NVIDIA o en la aplicación NVIDIA, y el soporte de NVIDIA explica cómo vaciarla; también se vacía al instalar un controlador nuevo. Los juegos la regeneran solos. Hazlo siempre desde el propio programa o desde Windows, nunca borrando la carpeta a mano. Argilum no lo cambia.",
    "check": "Vuelve a ejecutar el análisis de espacio y compara el tamaño de esa carpeta en el detalle de las partes grandes.",
    "id": "storage.known_cache",
    "fix": null,
    "aboutSpace": false
   },
   {
    "chip": "info",
    "label": "INFORMACIÓN",
    "title": "Local › Packages ocupa 20,7 GiB en Datos de tus aplicaciones",
    "confidence": "Confianza media",
    "evidence": [
     "Datos de tus aplicaciones › Local › Packages: 20,7 GiB (5,2 % de lo usado en C:)"
    ],
    "meaning": "Es donde las aplicaciones de Microsoft Store y de Windows guardan sus datos, una carpeta por aplicación. Argilum solo mide el tamaño de la carpeta: no sabe qué parte es caché y qué parte son datos que quieres conservar.",
    "impact": "Es espacio que crece con el uso y que el propio programa puede volver a necesitar: liberarlo es una ganancia parcial y temporal.",
    "todo": "En Configuración, Aplicaciones, Aplicaciones instaladas puedes ver cuánto ocupa cada aplicación, restablecerla o desinstalarla. Hazlo siempre desde el propio programa o desde Windows, nunca borrando la carpeta a mano. Argilum no lo cambia.",
    "check": "Vuelve a ejecutar el análisis de espacio y compara el tamaño de esa carpeta en el detalle de las partes grandes.",
    "id": "storage.known_cache",
    "fix": null,
    "aboutSpace": false
   },
   {
    "chip": "info",
    "label": "INFORMACIÓN",
    "title": "La carpeta Descargas ocupa 23,6 GiB",
    "confidence": "Confianza alta",
    "evidence": [
     "Descargas: 23,6 GiB (5,9 % de lo usado en C:)"
    ],
    "meaning": "Es donde el navegador y otros programas guardan lo que descargas. Suele acumular instaladores ya usados, archivos comprimidos ya extraídos y descargas que no se volvieron a abrir.",
    "impact": "Es espacio que normalmente se puede liberar sin perder nada importante, pero solo tú sabes qué conservar.",
    "todo": "Revisa la carpeta Descargas en el Explorador de archivos, ordenada por tamaño, y elimina o mueve a otra unidad lo que ya no necesites. Es tu carpeta personal: Argilum no borra nada.",
    "check": "Vuelve a ejecutar el análisis de espacio: Descargas debe ocupar menos.",
    "id": "storage.large_downloads",
    "fix": "a2:descargas",
    "aboutSpace": false
   },
   {
    "chip": "info",
    "label": "INFORMACIÓN",
    "title": "Emulador ocupa 47,4 GiB en Datos de programas",
    "confidence": "Confianza media",
    "evidence": [
     "Datos de programas › Emulador: 47,4 GiB (11,8 % de lo usado en C:)"
    ],
    "meaning": "Es la carpeta de datos o de instalación de un programa. Argilum no sabe qué guarda ahí ese programa ni si lo necesitas.",
    "impact": "Una sola carpeta supone una parte importante de lo usado en la unidad.",
    "todo": "Si usas ese programa, mira en sus propios ajustes si guarda cachés, descargas o copias que puedas limpiar o mover a otra unidad. Si ya no lo usas, desinstálalo desde Configuración, Aplicaciones, Aplicaciones instaladas. No borres la carpeta a mano: el programa podría dejar de funcionar. Argilum no lo cambia.",
    "check": "Vuelve a ejecutar el análisis de espacio y compara el tamaño de esa carpeta en el detalle de las partes grandes.",
    "id": "storage.large_program_folder",
    "fix": "a2:aplicaciones",
    "aboutSpace": false
   }
  ],
  "findingsHidden": [
   {
    "chip": "warn",
    "label": "AVISO",
    "title": "Poco espacio libre en C:\\",
    "confidence": "Confianza alta",
    "evidence": [
     "C:\\: 44,6 GiB libres de 446,1 GiB (10,0 % libre)"
    ],
    "meaning": "El volumen C:\\ tiene poco espacio libre. Cuando un volumen se queda sin espacio, Windows y los programas pueden no poder instalar actualizaciones ni guardar datos. Argilum avisa por debajo de unos umbrales propios, que no son una norma de Microsoft.",
    "impact": "Puede dificultar las actualizaciones y los programas que necesitan espacio de trabajo. Todavía hay margen, pero conviene actuar.",
    "todo": "Libera espacio en C:\\: el ranking de arriba y los demás hallazgos de este informe dicen dónde está. Mueve o elimina lo que no necesites. Argilum no borra nada por su cuenta: si te propone un arreglo, antes te pide permiso.",
    "check": "Vuelve a ejecutar el análisis de espacio y comprueba que el espacio libre de C:\\ ha aumentado, o míralo en Este equipo, en el Explorador de archivos.",
    "id": "storage.low_free_space",
    "fix": "a2:limpieza",
    "aboutSpace": false
   },
   {
    "chip": "info",
    "label": "INFORMACIÓN",
    "title": "El archivo de hibernación ocupa 6,4 GiB",
    "confidence": "Confianza alta",
    "evidence": [
     "Archivo de hibernación: 6,4 GiB (1,6 % de lo usado en C:)"
    ],
    "meaning": "Windows guarda en este archivo el contenido de la memoria al hibernar y lo usa también para el inicio rápido. Su tamaño depende de la memoria del equipo: según la documentación de Microsoft, el tipo completo ocupa por defecto en torno al 40 % de la memoria y el reducido, que solo sirve para el inicio rápido, en torno al 20 %.",
    "impact": "Es espacio reservado de forma permanente en la unidad del sistema, aunque nunca llegues a hibernar el equipo.",
    "todo": "Si usas Hibernar, déjalo como está. Si no lo usas, Windows permite dos cosas, las dos con permisos de administrador desde sus opciones de energía: pasar el archivo al tipo reducido (el inicio rápido sigue funcionando y el archivo ocupa aproximadamente la mitad) o desactivar la hibernación (el archivo desaparece, pero el inicio rápido también se desactiva). Argilum no lo cambia.",
    "check": "Vuelve a ejecutar el análisis de espacio: el archivo de hibernación debe ocupar menos o no aparecer.",
    "id": "storage.hibernation",
    "fix": null,
    "aboutSpace": false
   },
   {
    "chip": "info",
    "label": "INFORMACIÓN",
    "title": "La carpeta Descargas ocupa 23,6 GiB",
    "confidence": "Confianza alta",
    "evidence": [
     "Descargas: 23,6 GiB (5,9 % de lo usado en C:)"
    ],
    "meaning": "Es donde el navegador y otros programas guardan lo que descargas. Suele acumular instaladores ya usados, archivos comprimidos ya extraídos y descargas que no se volvieron a abrir.",
    "impact": "Es espacio que normalmente se puede liberar sin perder nada importante, pero solo tú sabes qué conservar.",
    "todo": "Revisa la carpeta Descargas en el Explorador de archivos, ordenada por tamaño, y elimina o mueve a otra unidad lo que ya no necesites. Es tu carpeta personal: Argilum no borra nada.",
    "check": "Vuelve a ejecutar el análisis de espacio: Descargas debe ocupar menos.",
    "id": "storage.large_downloads",
    "fix": "a2:descargas",
    "aboutSpace": false
   },
   {
    "chip": "info",
    "label": "INFORMACIÓN",
    "title": "Programa 1 ocupa 47,4 GiB en Datos de programas",
    "confidence": "Confianza media",
    "evidence": [
     "Datos de programas › Programa 1: 47,4 GiB (11,8 % de lo usado en C:)"
    ],
    "meaning": "Es la carpeta de datos o de instalación de un programa. Argilum no sabe qué guarda ahí ese programa ni si lo necesitas.",
    "impact": "Una sola carpeta supone una parte importante de lo usado en la unidad.",
    "todo": "Si usas ese programa, mira en sus propios ajustes si guarda cachés, descargas o copias que puedas limpiar o mover a otra unidad. Si ya no lo usas, desinstálalo desde Configuración, Aplicaciones, Aplicaciones instaladas. No borres la carpeta a mano: el programa podría dejar de funcionar. Argilum no lo cambia.",
    "check": "Vuelve a ejecutar el análisis de espacio y compara el tamaño de esa carpeta en el detalle de las partes grandes.",
    "id": "storage.large_program_folder",
    "fix": "a2:aplicaciones",
    "aboutSpace": false
   },
   {
    "chip": "info",
    "label": "INFORMACIÓN",
    "title": "Programa 1 ocupa 21,7 GiB en Datos de tus aplicaciones",
    "confidence": "Confianza media",
    "evidence": [
     "Datos de tus aplicaciones › Programa 1: 21,7 GiB (5,4 % de lo usado en C:)"
    ],
    "meaning": "Es la carpeta de datos o de instalación de un programa. Argilum no sabe qué guarda ahí ese programa ni si lo necesitas.",
    "impact": "Una sola carpeta supone una parte importante de lo usado en la unidad.",
    "todo": "Si usas ese programa, mira en sus propios ajustes si guarda cachés, descargas o copias que puedas limpiar o mover a otra unidad. Si ya no lo usas, desinstálalo desde Configuración, Aplicaciones, Aplicaciones instaladas. No borres la carpeta a mano: el programa podría dejar de funcionar. Argilum no lo cambia.",
    "check": "Vuelve a ejecutar el análisis de espacio y compara el tamaño de esa carpeta en el detalle de las partes grandes.",
    "id": "storage.large_program_folder",
    "fix": "a2:aplicaciones",
    "aboutSpace": false
   },
   {
    "chip": "info",
    "label": "INFORMACIÓN",
    "title": "Programa 2 ocupa 20,7 GiB en Datos de tus aplicaciones",
    "confidence": "Confianza media",
    "evidence": [
     "Datos de tus aplicaciones › Programa 2: 20,7 GiB (5,2 % de lo usado en C:)"
    ],
    "meaning": "Es la carpeta de datos o de instalación de un programa. Argilum no sabe qué guarda ahí ese programa ni si lo necesitas.",
    "impact": "Una sola carpeta supone una parte importante de lo usado en la unidad.",
    "todo": "Si usas ese programa, mira en sus propios ajustes si guarda cachés, descargas o copias que puedas limpiar o mover a otra unidad. Si ya no lo usas, desinstálalo desde Configuración, Aplicaciones, Aplicaciones instaladas. No borres la carpeta a mano: el programa podría dejar de funcionar. Argilum no lo cambia.",
    "check": "Vuelve a ejecutar el análisis de espacio y compara el tamaño de esa carpeta en el detalle de las partes grandes.",
    "id": "storage.large_program_folder",
    "fix": "a2:aplicaciones",
    "aboutSpace": false
   }
  ],
  "notMeasured": [
   "Escritorio: en otra unidad (no se cuenta aquí)",
   "Música: no encontrada"
  ],
  "notes": [
   "Cifras orientativas: se suma el tamaño de los archivos, que puede diferir del espacio que ocupan en el disco.",
   "Protegido por Windows es lo usado en la unidad que Windows no deja leer sin permisos de administrador (Argilum no los pide): los puntos de restauración, la recuperación de Windows, las carpetas sin permiso de lectura de las demás partes y los archivos con los que el propio disco se organiza. Incluye también lo que no dio tiempo a medir de las partes que se quedaron sin tiempo.",
   "36 archivos solo en línea (OneDrive y similares) no ocupan disco y no se han contado."
  ],
  "noteNames": "Los nombres de las carpetas del detalle revelan qué programas tienes instalados: revísalo antes de compartir el informe, o activa «Ocultar nombres de programas» en Inicio. Los nombres que parecen personales ya se muestran ocultos.",
  "noteNamesHidden": "Los nombres de programas se muestran como «Programa N», como pediste."
 },
 "compare": {
  "beforeUtc": "2026-11-15T10:30:00Z",
  "afterUtc": "2026-11-16T12:50:00Z",
  "verdict": {
   "title": "1 cambio en el equipo entre los dos informes",
   "subtitle": "Hallazgos: 2 ya no aparecen, 1 nuevo y 1 sigue · 1 día y 2 h entre uno y otro",
   "tone": "info"
  },
  "changes": [
   "Controlador de NVIDIA GeForce GTX 1660 SUPER: antes 31.0.15.4633 (06/12/2024); después 32.0.15.8129 (20/10/2026)"
  ],
  "momentary": [
   "El equipo se reinició entre los dos informes (último arranque: antes 2026-11-14 19:40 UTC, después 2026-11-16 09:05 UTC)",
   "Uso del procesador: antes 34,0 %, después 12,5 % (muestras de 1 s: orientativo)",
   "Memoria en uso: antes 10,6 GiB (66,7 %), después 14,9 GiB (93,7 %)",
   "Espacio libre en C:\\: antes 44,7 GiB, después 121,3 GiB (+76,6 GiB)",
   "Espacio libre en D:\\: antes 242,4 GiB, después 241,9 GiB (-0,5 GiB)",
   "Espacio libre en E:\\: antes 210,2 GiB, después 210,2 GiB (sin cambio)",
   "Procesos en marcha: antes 318, después 318",
   "Temporales del usuario: antes 310 MiB, después 310 MiB"
  ],
  "groups": [
   {
    "title": "Ya no aparecen",
    "findings": [
     {
      "chip": "warn",
      "label": "AVISO",
      "title": "Poco espacio libre en C:\\",
      "confidence": "Confianza alta"
     },
     {
      "chip": "info",
      "label": "INFORMACIÓN",
      "title": "El controlador de la tarjeta gráfica es de hace 23 meses",
      "confidence": "Confianza media"
     }
    ]
   },
   {
    "title": "Nuevos",
    "findings": [
     {
      "chip": "info",
      "label": "INFORMACIÓN",
      "title": "Uso de memoria alto en el momento del análisis",
      "confidence": "Confianza baja"
     }
    ]
   },
   {
    "title": "Siguen",
    "findings": [
     {
      "chip": "info",
      "label": "INFORMACIÓN",
      "title": "Hay 12 programas activados para arrancar con Windows",
      "confidence": "Confianza media"
     }
    ]
   }
  ],
  "notes": [
   "Que un hallazgo ya no aparezca no demuestra por sí solo que esté resuelto: los de confianza baja dependen del instante en que se midieron.",
   "Argilum ha comparado dos informes ya guardados: no ha vuelto a analizar el equipo ni ha cambiado nada."
  ]
 },
 "reports": {
  "diag": "Argilum 0.1.0 - informe de diagnóstico\nGenerado: 2026-11-15 10:30 UTC | duración: 3,2 s\n\nSISTEMA\n  Windows: Microsoft Windows 11 Pro\n  Versión: 10.0.26300 (compilación 26300)\n  Versión de Windows 11: 26H2 (deducida de la compilación)\n  Arquitectura: AMD64\n  Último arranque completo: 2026-11-14 19:40 UTC (hace menos de 1 día)\n\nPROCESADOR\n  Modelo: AMD Ryzen 5 5600X 6-Core Processor\n  Núcleos: 6 físicos, 12 hilos\n  Frecuencia nominal: 3701 MHz (la que informa el sistema, no una medición en vivo)\n  Uso medio: 34,0 % (media de una muestra de 1,0 s: orientativo)\n\nMEMORIA\n  Física: 10,6 GiB usados de 15,9 GiB (66,7 %), 5,3 GiB disponibles\n  Archivo de paginación: 0,6 GiB usados de 10,0 GiB\n\nMÓDULOS DE MEMORIA\n  2 módulos instalados, 16,0 GiB en total\n    DIMM_A2: 8,0 GiB, DDR4, 3200 MHz, módulo de sobremesa (DIMM)\n    DIMM_B2: 8,0 GiB, DDR4, 3200 MHz, módulo de sobremesa (DIMM)\n  (La velocidad es la configurada ahora, según Windows. La memoria que Windows puede\n    usar es algo menor que la instalada: una parte queda reservada para el equipo.)\n\nDISCOS\n  C:\\ (NTFS): 446,1 GiB en total, 44,7 GiB libres (10,0 % libre)\n  D:\\ (NTFS): 931,5 GiB en total, 242,4 GiB libres (26,0 % libre)\n  E:\\ (NTFS): 210,3 GiB en total, 210,2 GiB libres (100,0 % libre)\n\nDISCOS FÍSICOS\n  KINGSTON SA400S37480G: SSD, SATA, 447,1 GiB. Unidades: C:. Estado según Windows:\n    correcto\n  KINGSTON SA400S37240G: SSD, SATA, 223,6 GiB. Unidades: E:. Estado según Windows:\n    correcto\n  WDC WD10EZEX-00BBHA0: disco duro (HDD), SATA, 931,5 GiB. Unidades: D:. Estado según\n    Windows: correcto\n\nGPU\n  NVIDIA GeForce GTX 1660 SUPER (NVIDIA)\n    Controlador: 31.0.15.4633 (06/12/2024)\n    Memoria dedicada: al menos 4 GiB (valor real no disponible)\n    Pantalla: 1920 x 1080 a 143 Hz (en uso ahora; Windows no da los decimales)\n\nPROCESOS\n  318 procesos analizados (9 no se pudieron leer)\n  Más CPU (media de una muestra de 1,0 s):\n    juego.exe (PID 9004): 31,5 %\n    chat.exe (PID 7012): 0,8 %\n    lanzador.exe (PID 6120): 0,3 %\n  Más memoria (conjunto de trabajo):\n    juego.exe (PID 9004): 5,1 GiB\n    chat.exe (PID 7012): 640 MiB\n    lanzador.exe (PID 6120): 410 MiB\n  Más memoria por programa (suma de sus procesos; puede contar más de una vez la memoria\n    que comparten):\n    juego.exe (1 proceso): 5,1 GiB\n    navegador.exe (23 procesos): 2,4 GiB\n    chat.exe (6 procesos): 820 MiB\n\nPROGRAMAS DE INICIO\n  18 entradas registradas para arrancar con Windows: 12 activadas y 6 desactivadas.\n  Para todos los usuarios (3): Antivirus, Periféricos, Sonido\n  Para un usuario (15): Lanzador de juegos 1 (desactivado), Lanzador de juegos 2\n    (desactivado), Lanzador de juegos 3 (desactivado), Lanzador de juegos 4\n    (desactivado), Lanzador de juegos 5 (desactivado), Lanzador de juegos 6\n    (desactivado), Lanzador de juegos 7, Lanzador de juegos 8, Lanzador de juegos 9,\n    Lanzador de juegos 10, Lanzador de juegos 11, Lanzador de juegos 12, Chat, Nube,\n    Grabador\n\nARCHIVOS TEMPORALES\n  Temporales del usuario: 310 MiB en 1.204 archivos; 2 MiB con más de 7 días\n  Temporales de Windows: sin permiso para leerla (Windows solo la deja leer con permisos\n    de administrador; Argilum no los pide)\n\nHALLAZGOS\n\n  [AVISO | confianza alta] Poco espacio libre en C:\\\n    Evidencia:\n      - C:\\: 44,7 GiB libres de 446,1 GiB (10,0 % libre)\n    Qué significa: El volumen C:\\ tiene poco espacio libre. Cuando un volumen se queda\n      sin espacio, Windows y los programas pueden no poder instalar actualizaciones ni\n      guardar datos. Argilum avisa por debajo de unos umbrales propios, que no son una\n      norma de Microsoft.\n    Impacto: Puede dificultar las actualizaciones y los programas que necesitan espacio\n      de trabajo. Todavía hay margen, pero conviene actuar.\n    Qué hacer: Libera espacio en C:\\: mueve o elimina lo que no necesites. Si es la\n      unidad de Windows, el análisis de espacio de Argilum (la sección Espacio de la\n      ventana, o el comando argilum space) indica qué ocupa más. Argilum no borra nada\n      por su cuenta: si te propone un arreglo, antes te pide permiso.\n    Cómo comprobarlo: Vuelve a ejecutar el diagnóstico y comprueba que el espacio libre\n      de C:\\ ha aumentado, o míralo en Este equipo, en el Explorador de archivos.\n\n  [INFORMACIÓN | confianza media] El controlador de la tarjeta gráfica es de hace 23\n    meses\n    Evidencia:\n      - Adaptador de pantalla: NVIDIA GeForce GTX 1660 SUPER\n      - Fecha del controlador: 06/12/2024 (hace 23 meses)\n      - Versión del controlador: 31.0.15.4633\n    Qué significa: Un controlador antiguo no está roto: si todo funciona bien, puede\n      esperar. Los fabricantes publican versiones nuevas con correcciones y mejoras de\n      compatibilidad, sobre todo para juegos recientes. Las tarjetas gráficas antiguas a\n      veces ya no reciben controladores nuevos, y eso también es normal. Argilum lo\n      señala a partir de 18 meses, un criterio propio.\n    Impacto: Algunos juegos o programas recientes pueden funcionar peor o mostrar fallos\n      que una versión nueva ya corrige.\n    Qué hacer: Si juegas o usas programas que dependen de la tarjeta gráfica, consulta\n      si hay una versión más nueva en la web del fabricante de la tarjeta o del equipo.\n      Evita las herramientas de terceros que prometen actualizar todos los\n      controladores.\n    Cómo comprobarlo: En el Administrador de dispositivos, Adaptadores de pantalla,\n      Propiedades, pestaña Controlador, aparecen la fecha y la versión. Después de\n      actualizar, vuelve a ejecutar el diagnóstico.\n\n  [INFORMACIÓN | confianza media] Hay 12 programas activados para arrancar con Windows\n    Evidencia:\n      - Entradas de inicio registradas: 18 (12 activadas y 6 desactivadas)\n      - Activadas: 3 para todos los usuarios y 9 para un usuario u otras\n    Qué significa: Cada programa que arranca con Windows alarga el encendido y ocupa\n      memoria desde el principio. Argilum cuenta solo los que no has desactivado: lee la\n      marca que Windows pone al desactivar uno. Esa marca no la documenta Microsoft, y\n      Argilum no ve lo que arranca por otras vías (servicios, tareas programadas,\n      aplicaciones de la Tienda), así que la lista de Windows puede tener alguno más o\n      alguno menos. Argilum lo menciona desde 10 programas activados, un criterio\n      propio.\n    Impacto: Cuantos más programas arrancan, más tarda el equipo en estar listo tras\n      encenderlo.\n    Qué hacer: Abre Configuración, Aplicaciones, Inicio (Aplicaciones de inicio): ahí\n      cada programa tiene un interruptor y el impacto que Windows calcula para él.\n      Desactiva los que no necesites al encender; el programa sigue instalado y se puede\n      abrir cuando quieras. Lo mismo está en el Administrador de tareas (Ctrl + Mayús +\n      Esc), pestaña Aplicaciones de arranque (Inicio en Windows 10). Argilum no cambia\n      nada.\n    Cómo comprobarlo: En esa misma pantalla, el interruptor de los que hayas desactivado\n      debe quedar en Desactivado (en el Administrador de tareas, la columna Estado dice\n      Deshabilitado). Al volver a analizar, Argilum los cuenta como desactivados y el\n      número de activados baja.\n\nNOTAS\n  - Las cantidades están en GiB (múltiplos de 1.024), que Windows muestra como GB.\n  - Argilum solo lee información: no ha cambiado nada en tu equipo.\n",
  "diagHidden": "Argilum 0.1.0 - informe de diagnóstico\nGenerado: 2026-11-15 10:30 UTC | duración: 3,2 s\n\nSISTEMA\n  Windows: Microsoft Windows 11 Pro\n  Versión: 10.0.26300 (compilación 26300)\n  Versión de Windows 11: 26H2 (deducida de la compilación)\n  Arquitectura: AMD64\n  Último arranque completo: 2026-11-14 19:40 UTC (hace menos de 1 día)\n\nPROCESADOR\n  Modelo: AMD Ryzen 5 5600X 6-Core Processor\n  Núcleos: 6 físicos, 12 hilos\n  Frecuencia nominal: 3701 MHz (la que informa el sistema, no una medición en vivo)\n  Uso medio: 34,0 % (media de una muestra de 1,0 s: orientativo)\n\nMEMORIA\n  Física: 10,6 GiB usados de 15,9 GiB (66,7 %), 5,3 GiB disponibles\n  Archivo de paginación: 0,6 GiB usados de 10,0 GiB\n\nMÓDULOS DE MEMORIA\n  2 módulos instalados, 16,0 GiB en total\n    DIMM_A2: 8,0 GiB, DDR4, 3200 MHz, módulo de sobremesa (DIMM)\n    DIMM_B2: 8,0 GiB, DDR4, 3200 MHz, módulo de sobremesa (DIMM)\n  (La velocidad es la configurada ahora, según Windows. La memoria que Windows puede\n    usar es algo menor que la instalada: una parte queda reservada para el equipo.)\n\nDISCOS\n  C:\\ (NTFS): 446,1 GiB en total, 44,7 GiB libres (10,0 % libre)\n  D:\\ (NTFS): 931,5 GiB en total, 242,4 GiB libres (26,0 % libre)\n  E:\\ (NTFS): 210,3 GiB en total, 210,2 GiB libres (100,0 % libre)\n\nDISCOS FÍSICOS\n  KINGSTON SA400S37480G: SSD, SATA, 447,1 GiB. Unidades: C:. Estado según Windows:\n    correcto\n  KINGSTON SA400S37240G: SSD, SATA, 223,6 GiB. Unidades: E:. Estado según Windows:\n    correcto\n  WDC WD10EZEX-00BBHA0: disco duro (HDD), SATA, 931,5 GiB. Unidades: D:. Estado según\n    Windows: correcto\n\nGPU\n  NVIDIA GeForce GTX 1660 SUPER (NVIDIA)\n    Controlador: 31.0.15.4633 (06/12/2024)\n    Memoria dedicada: al menos 4 GiB (valor real no disponible)\n    Pantalla: 1920 x 1080 a 143 Hz (en uso ahora; Windows no da los decimales)\n\nPROCESOS\n  318 procesos analizados (9 no se pudieron leer)\n  Más CPU (media de una muestra de 1,0 s):\n    proceso oculto (PID 9004): 31,5 %\n    proceso oculto (PID 7012): 0,8 %\n    proceso oculto (PID 6120): 0,3 %\n  Más memoria (conjunto de trabajo):\n    proceso oculto (PID 9004): 5,1 GiB\n    proceso oculto (PID 7012): 640 MiB\n    proceso oculto (PID 6120): 410 MiB\n  Más memoria por programa (suma de sus procesos; puede contar más de una vez la memoria\n    que comparten):\n    proceso oculto (1 proceso): 5,1 GiB\n    proceso oculto (23 procesos): 2,4 GiB\n    proceso oculto (6 procesos): 820 MiB\n\nPROGRAMAS DE INICIO\n  18 entradas registradas para arrancar con Windows: 12 activadas y 6 desactivadas.\n  Para todos los usuarios (3): Programa de inicio 1, Programa de inicio 2, Programa de\n    inicio 3\n  Para un usuario (15): Programa de inicio 4 (desactivado), Programa de inicio 5\n    (desactivado), Programa de inicio 6 (desactivado), Programa de inicio 7\n    (desactivado), Programa de inicio 8 (desactivado), Programa de inicio 9\n    (desactivado), Programa de inicio 10, Programa de inicio 11, Programa de inicio 12,\n    Programa de inicio 13, Programa de inicio 14, Programa de inicio 15, Programa de\n    inicio 16, Programa de inicio 17, Programa de inicio 18\n\nARCHIVOS TEMPORALES\n  Temporales del usuario: 310 MiB en 1.204 archivos; 2 MiB con más de 7 días\n  Temporales de Windows: sin permiso para leerla (Windows solo la deja leer con permisos\n    de administrador; Argilum no los pide)\n\nHALLAZGOS\n\n  [AVISO | confianza alta] Poco espacio libre en C:\\\n    Evidencia:\n      - C:\\: 44,7 GiB libres de 446,1 GiB (10,0 % libre)\n    Qué significa: El volumen C:\\ tiene poco espacio libre. Cuando un volumen se queda\n      sin espacio, Windows y los programas pueden no poder instalar actualizaciones ni\n      guardar datos. Argilum avisa por debajo de unos umbrales propios, que no son una\n      norma de Microsoft.\n    Impacto: Puede dificultar las actualizaciones y los programas que necesitan espacio\n      de trabajo. Todavía hay margen, pero conviene actuar.\n    Qué hacer: Libera espacio en C:\\: mueve o elimina lo que no necesites. Si es la\n      unidad de Windows, el análisis de espacio de Argilum (la sección Espacio de la\n      ventana, o el comando argilum space) indica qué ocupa más. Argilum no borra nada\n      por su cuenta: si te propone un arreglo, antes te pide permiso.\n    Cómo comprobarlo: Vuelve a ejecutar el diagnóstico y comprueba que el espacio libre\n      de C:\\ ha aumentado, o míralo en Este equipo, en el Explorador de archivos.\n\n  [INFORMACIÓN | confianza media] El controlador de la tarjeta gráfica es de hace 23\n    meses\n    Evidencia:\n      - Adaptador de pantalla: NVIDIA GeForce GTX 1660 SUPER\n      - Fecha del controlador: 06/12/2024 (hace 23 meses)\n      - Versión del controlador: 31.0.15.4633\n    Qué significa: Un controlador antiguo no está roto: si todo funciona bien, puede\n      esperar. Los fabricantes publican versiones nuevas con correcciones y mejoras de\n      compatibilidad, sobre todo para juegos recientes. Las tarjetas gráficas antiguas a\n      veces ya no reciben controladores nuevos, y eso también es normal. Argilum lo\n      señala a partir de 18 meses, un criterio propio.\n    Impacto: Algunos juegos o programas recientes pueden funcionar peor o mostrar fallos\n      que una versión nueva ya corrige.\n    Qué hacer: Si juegas o usas programas que dependen de la tarjeta gráfica, consulta\n      si hay una versión más nueva en la web del fabricante de la tarjeta o del equipo.\n      Evita las herramientas de terceros que prometen actualizar todos los\n      controladores.\n    Cómo comprobarlo: En el Administrador de dispositivos, Adaptadores de pantalla,\n      Propiedades, pestaña Controlador, aparecen la fecha y la versión. Después de\n      actualizar, vuelve a ejecutar el diagnóstico.\n\n  [INFORMACIÓN | confianza media] Hay 12 programas activados para arrancar con Windows\n    Evidencia:\n      - Entradas de inicio registradas: 18 (12 activadas y 6 desactivadas)\n      - Activadas: 3 para todos los usuarios y 9 para un usuario u otras\n    Qué significa: Cada programa que arranca con Windows alarga el encendido y ocupa\n      memoria desde el principio. Argilum cuenta solo los que no has desactivado: lee la\n      marca que Windows pone al desactivar uno. Esa marca no la documenta Microsoft, y\n      Argilum no ve lo que arranca por otras vías (servicios, tareas programadas,\n      aplicaciones de la Tienda), así que la lista de Windows puede tener alguno más o\n      alguno menos. Argilum lo menciona desde 10 programas activados, un criterio\n      propio.\n    Impacto: Cuantos más programas arrancan, más tarda el equipo en estar listo tras\n      encenderlo.\n    Qué hacer: Abre Configuración, Aplicaciones, Inicio (Aplicaciones de inicio): ahí\n      cada programa tiene un interruptor y el impacto que Windows calcula para él.\n      Desactiva los que no necesites al encender; el programa sigue instalado y se puede\n      abrir cuando quieras. Lo mismo está en el Administrador de tareas (Ctrl + Mayús +\n      Esc), pestaña Aplicaciones de arranque (Inicio en Windows 10). Argilum no cambia\n      nada.\n    Cómo comprobarlo: En esa misma pantalla, el interruptor de los que hayas desactivado\n      debe quedar en Desactivado (en el Administrador de tareas, la columna Estado dice\n      Deshabilitado). Al volver a analizar, Argilum los cuenta como desactivados y el\n      número de activados baja.\n\nNOTAS\n  - Las cantidades están en GiB (múltiplos de 1.024), que Windows muestra como GB.\n  - Argilum solo lee información: no ha cambiado nada en tu equipo.\n",
  "games": "Argilum 0.1.0 - revisión para juegos\nGenerado: 2026-11-15 10:30 UTC | duración: 3,2 s\n\nPROCESADOR\n  Modelo: AMD Ryzen 5 5600X 6-Core Processor\n  Núcleos: 6 físicos, 12 hilos\n  Frecuencia nominal: 3701 MHz (la que informa el sistema, no una medición en vivo)\n  Uso medio: 34,0 % (media de una muestra de 1,0 s: orientativo)\n\nMEMORIA\n  Física: 10,6 GiB usados de 15,9 GiB (66,7 %), 5,3 GiB disponibles\n  Archivo de paginación: 0,6 GiB usados de 10,0 GiB\n\nMÓDULOS DE MEMORIA\n  2 módulos instalados, 16,0 GiB en total\n    DIMM_A2: 8,0 GiB, DDR4, 3200 MHz, módulo de sobremesa (DIMM)\n    DIMM_B2: 8,0 GiB, DDR4, 3200 MHz, módulo de sobremesa (DIMM)\n  (La velocidad es la configurada ahora, según Windows. La memoria que Windows puede\n    usar es algo menor que la instalada: una parte queda reservada para el equipo.)\n\nGPU\n  NVIDIA GeForce GTX 1660 SUPER (NVIDIA)\n    Controlador: 31.0.15.4633 (06/12/2024)\n    Memoria dedicada: al menos 4 GiB (valor real no disponible)\n    Pantalla: 1920 x 1080 a 143 Hz (en uso ahora; Windows no da los decimales)\n\nDISCOS FÍSICOS\n  KINGSTON SA400S37480G: SSD, SATA, 447,1 GiB. Unidades: C:. Estado según Windows:\n    correcto\n  KINGSTON SA400S37240G: SSD, SATA, 223,6 GiB. Unidades: E:. Estado según Windows:\n    correcto\n  WDC WD10EZEX-00BBHA0: disco duro (HDD), SATA, 931,5 GiB. Unidades: D:. Estado según\n    Windows: correcto\n\nREVISIÓN PARA JUEGOS\n  (Lo que el diagnóstico de Argilum comprueba y puede influir en los juegos.)\n  - Controlador de la tarjeta gráfica: 1 hallazgo, explicado más abajo\n  - Cantidad y uso de la memoria: sin nada que destacar\n  - Disco donde está Windows: sin nada que destacar\n  - Espacio libre en los discos: 1 hallazgo, explicado más abajo\n  - Programas que arrancan con Windows: 1 hallazgo, explicado más abajo\n\nHALLAZGOS QUE PUEDEN INFLUIR EN LOS JUEGOS\n\n  [AVISO | confianza alta] Poco espacio libre en C:\\\n    Evidencia:\n      - C:\\: 44,7 GiB libres de 446,1 GiB (10,0 % libre)\n    Qué significa: El volumen C:\\ tiene poco espacio libre. Cuando un volumen se queda\n      sin espacio, Windows y los programas pueden no poder instalar actualizaciones ni\n      guardar datos. Argilum avisa por debajo de unos umbrales propios, que no son una\n      norma de Microsoft.\n    Impacto: Puede dificultar las actualizaciones y los programas que necesitan espacio\n      de trabajo. Todavía hay margen, pero conviene actuar.\n    Qué hacer: Libera espacio en C:\\: mueve o elimina lo que no necesites. Si es la\n      unidad de Windows, el análisis de espacio de Argilum (la sección Espacio de la\n      ventana, o el comando argilum space) indica qué ocupa más. Argilum no borra nada\n      por su cuenta: si te propone un arreglo, antes te pide permiso.\n    Cómo comprobarlo: Vuelve a ejecutar el diagnóstico y comprueba que el espacio libre\n      de C:\\ ha aumentado, o míralo en Este equipo, en el Explorador de archivos.\n\n  [INFORMACIÓN | confianza media] El controlador de la tarjeta gráfica es de hace 23\n    meses\n    Evidencia:\n      - Adaptador de pantalla: NVIDIA GeForce GTX 1660 SUPER\n      - Fecha del controlador: 06/12/2024 (hace 23 meses)\n      - Versión del controlador: 31.0.15.4633\n    Qué significa: Un controlador antiguo no está roto: si todo funciona bien, puede\n      esperar. Los fabricantes publican versiones nuevas con correcciones y mejoras de\n      compatibilidad, sobre todo para juegos recientes. Las tarjetas gráficas antiguas a\n      veces ya no reciben controladores nuevos, y eso también es normal. Argilum lo\n      señala a partir de 18 meses, un criterio propio.\n    Impacto: Algunos juegos o programas recientes pueden funcionar peor o mostrar fallos\n      que una versión nueva ya corrige.\n    Qué hacer: Si juegas o usas programas que dependen de la tarjeta gráfica, consulta\n      si hay una versión más nueva en la web del fabricante de la tarjeta o del equipo.\n      Evita las herramientas de terceros que prometen actualizar todos los\n      controladores.\n    Cómo comprobarlo: En el Administrador de dispositivos, Adaptadores de pantalla,\n      Propiedades, pestaña Controlador, aparecen la fecha y la versión. Después de\n      actualizar, vuelve a ejecutar el diagnóstico.\n\n  [INFORMACIÓN | confianza media] Hay 12 programas activados para arrancar con Windows\n    Evidencia:\n      - Entradas de inicio registradas: 18 (12 activadas y 6 desactivadas)\n      - Activadas: 3 para todos los usuarios y 9 para un usuario u otras\n    Qué significa: Cada programa que arranca con Windows alarga el encendido y ocupa\n      memoria desde el principio. Argilum cuenta solo los que no has desactivado: lee la\n      marca que Windows pone al desactivar uno. Esa marca no la documenta Microsoft, y\n      Argilum no ve lo que arranca por otras vías (servicios, tareas programadas,\n      aplicaciones de la Tienda), así que la lista de Windows puede tener alguno más o\n      alguno menos. Argilum lo menciona desde 10 programas activados, un criterio\n      propio.\n    Impacto: Cuantos más programas arrancan, más tarda el equipo en estar listo tras\n      encenderlo.\n    Qué hacer: Abre Configuración, Aplicaciones, Inicio (Aplicaciones de inicio): ahí\n      cada programa tiene un interruptor y el impacto que Windows calcula para él.\n      Desactiva los que no necesites al encender; el programa sigue instalado y se puede\n      abrir cuando quieras. Lo mismo está en el Administrador de tareas (Ctrl + Mayús +\n      Esc), pestaña Aplicaciones de arranque (Inicio en Windows 10). Argilum no cambia\n      nada.\n    Cómo comprobarlo: En esa misma pantalla, el interruptor de los que hayas desactivado\n      debe quedar en Desactivado (en el Administrador de tareas, la columna Estado dice\n      Deshabilitado). Al volver a analizar, Argilum los cuenta como desactivados y el\n      número de activados baja.\n\nLO QUE ARGILUM NO PUEDE SABER\n  - Cuántas imágenes por segundo da un juego: Argilum no lo mide. Para saber si un\n    cambio se nota, anota varias pasadas de la prueba de rendimiento del juego antes y\n    después, y usa el comando argilum measure para hacer las cuentas.\n  - Qué tarjeta gráfica usa cada juego, en un equipo que tiene dos.\n  - En qué disco está instalado cada juego.\n  - La temperatura del procesador y de la tarjeta gráfica mientras juegas.\n  - La frecuencia máxima que admite tu pantalla: Argilum solo ve la que usa ahora (está\n    en la sección GPU, si Windows la dice). Compárala con la que anuncia el fabricante\n    del monitor.\n  - Los ajustes de Windows y de cada juego.\n\nNOTAS\n  - Esta revisión reúne lo que ya ve el diagnóstico; no promete más rendimiento ni\n    cambia ningún ajuste.\n  - Las cantidades están en GiB (múltiplos de 1.024), que Windows muestra como GB.\n  - Argilum solo lee información: no ha cambiado nada en tu equipo.\n",
  "space": "Argilum 0.1.0 - espacio en disco\nGenerado: 2026-11-15 10:30 UTC | duración: 41,7 s\n\nUnidad C: 401,5 GiB usados de 446,1 GiB (44,6 GiB libres)\n\nQUÉ OCUPA EL ESPACIO (de mayor a menor)\n  Datos de tus aplicaciones         99,9 GiB   25 %  (parcial: 1 elemento sin permiso de lectura; Argilum no pide permisos de administrador)\n  Vídeos                            62,3 GiB   16 %\n  Datos de programas                56,0 GiB   14 %  (parcial: 83 elementos sin permiso de lectura; Argilum no pide permisos de administrador)\n  Windows                           38,3 GiB   10 %  (parcial: se acabó el tiempo; lo que falta se cuenta en Protegido por Windows)\n  Resto de tu carpeta de usuario    31,2 GiB    8 %\n  Descargas                         23,6 GiB    6 %\n  Archivos de programa (32 bits)    22,7 GiB    6 %\n  Archivos de programa              16,3 GiB    4 %  (parcial: 3 elementos sin permiso de lectura; Argilum no pide permisos de administrador)\n  Otras carpetas de la unidad       14,3 GiB    4 %  (parcial: 6 elementos sin permiso de lectura; Argilum no pide permisos de administrador)\n  Documentos                        12,4 GiB    3 %\n  Protegido por Windows              9,5 GiB    2 %  (lo que Windows no deja leer sin permisos de administrador y lo que no dio tiempo a medir)\n  Archivo de paginación              8,5 GiB    2 %\n  Archivo de hibernación             6,4 GiB    2 %\n  Imágenes                           119 MiB    0 %\n  Archivo de intercambio              16 MiB    0 %\n\nDETALLE DE LAS PARTES GRANDES (las carpetas que más ocupan)\n  Datos de tus aplicaciones (99,9 GiB)\n    Local › NVIDIA              21,7 GiB\n    Local › Packages            20,7 GiB\n    Local › Google              13,5 GiB\n    Roaming › Lanzador           5,8 GiB\n    Otras 183 carpetas          38,2 GiB\n  Datos de programas (56,0 GiB)\n    Emulador                    47,4 GiB\n    (nombre personal oculto)     1,2 GiB\n    Otras 28 carpetas            7,4 GiB\n\nNO MEDIDO\n  Escritorio: en otra unidad (no se cuenta aquí)\n  Música: no encontrada\n\nHALLAZGOS SOBRE EL ESPACIO\n\n  [AVISO | confianza alta] Poco espacio libre en C:\\\n    Evidencia:\n      - C:\\: 44,6 GiB libres de 446,1 GiB (10,0 % libre)\n    Qué significa: El volumen C:\\ tiene poco espacio libre. Cuando un volumen se queda\n      sin espacio, Windows y los programas pueden no poder instalar actualizaciones ni\n      guardar datos. Argilum avisa por debajo de unos umbrales propios, que no son una\n      norma de Microsoft.\n    Impacto: Puede dificultar las actualizaciones y los programas que necesitan espacio\n      de trabajo. Todavía hay margen, pero conviene actuar.\n    Qué hacer: Libera espacio en C:\\: el ranking de arriba y los demás hallazgos de este\n      informe dicen dónde está. Mueve o elimina lo que no necesites. Argilum no borra\n      nada por su cuenta: si te propone un arreglo, antes te pide permiso.\n    Cómo comprobarlo: Vuelve a ejecutar el análisis de espacio y comprueba que el\n      espacio libre de C:\\ ha aumentado, o míralo en Este equipo, en el Explorador de\n      archivos.\n\n  [INFORMACIÓN | confianza alta] El archivo de hibernación ocupa 6,4 GiB\n    Evidencia:\n      - Archivo de hibernación: 6,4 GiB (1,6 % de lo usado en C:)\n    Qué significa: Windows guarda en este archivo el contenido de la memoria al hibernar\n      y lo usa también para el inicio rápido. Su tamaño depende de la memoria del\n      equipo: según la documentación de Microsoft, el tipo completo ocupa por defecto en\n      torno al 40 % de la memoria y el reducido, que solo sirve para el inicio rápido,\n      en torno al 20 %.\n    Impacto: Es espacio reservado de forma permanente en la unidad del sistema, aunque\n      nunca llegues a hibernar el equipo.\n    Qué hacer: Si usas Hibernar, déjalo como está. Si no lo usas, Windows permite dos\n      cosas, las dos con permisos de administrador desde sus opciones de energía: pasar\n      el archivo al tipo reducido (el inicio rápido sigue funcionando y el archivo ocupa\n      aproximadamente la mitad) o desactivar la hibernación (el archivo desaparece, pero\n      el inicio rápido también se desactiva). Argilum no lo cambia.\n    Cómo comprobarlo: Vuelve a ejecutar el análisis de espacio: el archivo de\n      hibernación debe ocupar menos o no aparecer.\n\n  [INFORMACIÓN | confianza media] Local › Google ocupa 13,5 GiB en Datos de tus\n    aplicaciones\n    Evidencia:\n      - Datos de tus aplicaciones › Local › Google: 13,5 GiB (3,4 % de lo usado en C:)\n    Qué significa: Es la carpeta de datos de Google Chrome: perfil, extensiones y la\n      caché de las páginas visitadas. Argilum solo mide el tamaño de la carpeta: no sabe\n      qué parte es caché y qué parte son datos que quieres conservar.\n    Impacto: Es espacio que crece con el uso y que el propio programa puede volver a\n      necesitar: liberarlo es una ganancia parcial y temporal.\n    Qué hacer: En Chrome, en el menú, Eliminar datos de navegación, marcando solo las\n      imágenes y archivos en caché, se libera la caché sin perder contraseñas ni\n      marcadores. Hazlo siempre desde el propio programa o desde Windows, nunca borrando\n      la carpeta a mano. Argilum no lo cambia.\n    Cómo comprobarlo: Vuelve a ejecutar el análisis de espacio y compara el tamaño de\n      esa carpeta en el detalle de las partes grandes.\n\n  [INFORMACIÓN | confianza media] Local › NVIDIA ocupa 21,7 GiB en Datos de tus\n    aplicaciones\n    Evidencia:\n      - Datos de tus aplicaciones › Local › NVIDIA: 21,7 GiB (5,4 % de lo usado en C:)\n    Qué significa: Es la carpeta del controlador de NVIDIA, donde guarda la caché de\n      sombreadores de los juegos (los archivos que compila para no repetir ese trabajo\n      cada vez). Argilum solo mide el tamaño de la carpeta: no sabe qué parte es caché y\n      qué parte son datos que quieres conservar.\n    Impacto: Es espacio que crece con el uso y que el propio programa puede volver a\n      necesitar: liberarlo es una ganancia parcial y temporal.\n    Qué hacer: El controlador tiene un límite de tamaño para esa caché, que se ajusta en\n      el panel de control de NVIDIA o en la aplicación NVIDIA, y el soporte de NVIDIA\n      explica cómo vaciarla; también se vacía al instalar un controlador nuevo. Los\n      juegos la regeneran solos. Hazlo siempre desde el propio programa o desde Windows,\n      nunca borrando la carpeta a mano. Argilum no lo cambia.\n    Cómo comprobarlo: Vuelve a ejecutar el análisis de espacio y compara el tamaño de\n      esa carpeta en el detalle de las partes grandes.\n\n  [INFORMACIÓN | confianza media] Local › Packages ocupa 20,7 GiB en Datos de tus\n    aplicaciones\n    Evidencia:\n      - Datos de tus aplicaciones › Local › Packages: 20,7 GiB (5,2 % de lo usado en C:)\n    Qué significa: Es donde las aplicaciones de Microsoft Store y de Windows guardan sus\n      datos, una carpeta por aplicación. Argilum solo mide el tamaño de la carpeta: no\n      sabe qué parte es caché y qué parte son datos que quieres conservar.\n    Impacto: Es espacio que crece con el uso y que el propio programa puede volver a\n      necesitar: liberarlo es una ganancia parcial y temporal.\n    Qué hacer: En Configuración, Aplicaciones, Aplicaciones instaladas puedes ver cuánto\n      ocupa cada aplicación, restablecerla o desinstalarla. Hazlo siempre desde el\n      propio programa o desde Windows, nunca borrando la carpeta a mano. Argilum no lo\n      cambia.\n    Cómo comprobarlo: Vuelve a ejecutar el análisis de espacio y compara el tamaño de\n      esa carpeta en el detalle de las partes grandes.\n\n  [INFORMACIÓN | confianza alta] La carpeta Descargas ocupa 23,6 GiB\n    Evidencia:\n      - Descargas: 23,6 GiB (5,9 % de lo usado en C:)\n    Qué significa: Es donde el navegador y otros programas guardan lo que descargas.\n      Suele acumular instaladores ya usados, archivos comprimidos ya extraídos y\n      descargas que no se volvieron a abrir.\n    Impacto: Es espacio que normalmente se puede liberar sin perder nada importante,\n      pero solo tú sabes qué conservar.\n    Qué hacer: Revisa la carpeta Descargas en el Explorador de archivos, ordenada por\n      tamaño, y elimina o mueve a otra unidad lo que ya no necesites. Es tu carpeta\n      personal: Argilum no borra nada.\n    Cómo comprobarlo: Vuelve a ejecutar el análisis de espacio: Descargas debe ocupar\n      menos.\n\n  [INFORMACIÓN | confianza media] Emulador ocupa 47,4 GiB en Datos de programas\n    Evidencia:\n      - Datos de programas › Emulador: 47,4 GiB (11,8 % de lo usado en C:)\n    Qué significa: Es la carpeta de datos o de instalación de un programa. Argilum no\n      sabe qué guarda ahí ese programa ni si lo necesitas.\n    Impacto: Una sola carpeta supone una parte importante de lo usado en la unidad.\n    Qué hacer: Si usas ese programa, mira en sus propios ajustes si guarda cachés,\n      descargas o copias que puedas limpiar o mover a otra unidad. Si ya no lo usas,\n      desinstálalo desde Configuración, Aplicaciones, Aplicaciones instaladas. No borres\n      la carpeta a mano: el programa podría dejar de funcionar. Argilum no lo cambia.\n    Cómo comprobarlo: Vuelve a ejecutar el análisis de espacio y compara el tamaño de\n      esa carpeta en el detalle de las partes grandes.\n\nNOTAS\n  - El porcentaje es sobre lo usado en la unidad.\n  - Protegido por Windows es lo usado en la unidad que Windows no deja leer sin permisos\n    de administrador (Argilum no los pide): los puntos de restauración, la recuperación\n    de Windows, las carpetas sin permiso de lectura de las demás partes y los archivos\n    con los que el propio disco se organiza. Incluye también lo que no dio tiempo a\n    medir de las partes que se quedaron sin tiempo.\n  - Cifras orientativas: se suma el tamaño de los archivos, que puede diferir del\n    espacio real que ocupan en el disco.\n  - 36 archivos solo en línea (OneDrive y similares) no ocupan disco y no se han\n    contado.\n  - Los nombres de carpetas del detalle revelan qué programas tienes instalados:\n    revísalo antes de compartir este informe, o usa --redact. Los nombres que parecen\n    personales ya se muestran ocultos.\n  - Argilum solo lee información: no ha cambiado nada en tu equipo.\n",
  "spaceHidden": "Argilum 0.1.0 - espacio en disco\nGenerado: 2026-11-15 10:30 UTC | duración: 41,7 s\n\nUnidad C: 401,5 GiB usados de 446,1 GiB (44,6 GiB libres)\n\nQUÉ OCUPA EL ESPACIO (de mayor a menor)\n  Datos de tus aplicaciones         99,9 GiB   25 %  (parcial: 1 elemento sin permiso de lectura; Argilum no pide permisos de administrador)\n  Vídeos                            62,3 GiB   16 %\n  Datos de programas                56,0 GiB   14 %  (parcial: 83 elementos sin permiso de lectura; Argilum no pide permisos de administrador)\n  Windows                           38,3 GiB   10 %  (parcial: se acabó el tiempo; lo que falta se cuenta en Protegido por Windows)\n  Resto de tu carpeta de usuario    31,2 GiB    8 %\n  Descargas                         23,6 GiB    6 %\n  Archivos de programa (32 bits)    22,7 GiB    6 %\n  Archivos de programa              16,3 GiB    4 %  (parcial: 3 elementos sin permiso de lectura; Argilum no pide permisos de administrador)\n  Otras carpetas de la unidad       14,3 GiB    4 %  (parcial: 6 elementos sin permiso de lectura; Argilum no pide permisos de administrador)\n  Documentos                        12,4 GiB    3 %\n  Protegido por Windows              9,5 GiB    2 %  (lo que Windows no deja leer sin permisos de administrador y lo que no dio tiempo a medir)\n  Archivo de paginación              8,5 GiB    2 %\n  Archivo de hibernación             6,4 GiB    2 %\n  Imágenes                           119 MiB    0 %\n  Archivo de intercambio              16 MiB    0 %\n\nDETALLE DE LAS PARTES GRANDES (las carpetas que más ocupan)\n  Datos de tus aplicaciones (99,9 GiB)\n    Programa 1            21,7 GiB\n    Programa 2            20,7 GiB\n    Programa 3            13,5 GiB\n    Programa 4             5,8 GiB\n    Otras 183 carpetas    38,2 GiB\n  Datos de programas (56,0 GiB)\n    Programa 1            47,4 GiB\n    Programa 2             1,2 GiB\n    Otras 28 carpetas      7,4 GiB\n\nNO MEDIDO\n  Escritorio: en otra unidad (no se cuenta aquí)\n  Música: no encontrada\n\nHALLAZGOS SOBRE EL ESPACIO\n\n  [AVISO | confianza alta] Poco espacio libre en C:\\\n    Evidencia:\n      - C:\\: 44,6 GiB libres de 446,1 GiB (10,0 % libre)\n    Qué significa: El volumen C:\\ tiene poco espacio libre. Cuando un volumen se queda\n      sin espacio, Windows y los programas pueden no poder instalar actualizaciones ni\n      guardar datos. Argilum avisa por debajo de unos umbrales propios, que no son una\n      norma de Microsoft.\n    Impacto: Puede dificultar las actualizaciones y los programas que necesitan espacio\n      de trabajo. Todavía hay margen, pero conviene actuar.\n    Qué hacer: Libera espacio en C:\\: el ranking de arriba y los demás hallazgos de este\n      informe dicen dónde está. Mueve o elimina lo que no necesites. Argilum no borra\n      nada por su cuenta: si te propone un arreglo, antes te pide permiso.\n    Cómo comprobarlo: Vuelve a ejecutar el análisis de espacio y comprueba que el\n      espacio libre de C:\\ ha aumentado, o míralo en Este equipo, en el Explorador de\n      archivos.\n\n  [INFORMACIÓN | confianza alta] El archivo de hibernación ocupa 6,4 GiB\n    Evidencia:\n      - Archivo de hibernación: 6,4 GiB (1,6 % de lo usado en C:)\n    Qué significa: Windows guarda en este archivo el contenido de la memoria al hibernar\n      y lo usa también para el inicio rápido. Su tamaño depende de la memoria del\n      equipo: según la documentación de Microsoft, el tipo completo ocupa por defecto en\n      torno al 40 % de la memoria y el reducido, que solo sirve para el inicio rápido,\n      en torno al 20 %.\n    Impacto: Es espacio reservado de forma permanente en la unidad del sistema, aunque\n      nunca llegues a hibernar el equipo.\n    Qué hacer: Si usas Hibernar, déjalo como está. Si no lo usas, Windows permite dos\n      cosas, las dos con permisos de administrador desde sus opciones de energía: pasar\n      el archivo al tipo reducido (el inicio rápido sigue funcionando y el archivo ocupa\n      aproximadamente la mitad) o desactivar la hibernación (el archivo desaparece, pero\n      el inicio rápido también se desactiva). Argilum no lo cambia.\n    Cómo comprobarlo: Vuelve a ejecutar el análisis de espacio: el archivo de\n      hibernación debe ocupar menos o no aparecer.\n\n  [INFORMACIÓN | confianza alta] La carpeta Descargas ocupa 23,6 GiB\n    Evidencia:\n      - Descargas: 23,6 GiB (5,9 % de lo usado en C:)\n    Qué significa: Es donde el navegador y otros programas guardan lo que descargas.\n      Suele acumular instaladores ya usados, archivos comprimidos ya extraídos y\n      descargas que no se volvieron a abrir.\n    Impacto: Es espacio que normalmente se puede liberar sin perder nada importante,\n      pero solo tú sabes qué conservar.\n    Qué hacer: Revisa la carpeta Descargas en el Explorador de archivos, ordenada por\n      tamaño, y elimina o mueve a otra unidad lo que ya no necesites. Es tu carpeta\n      personal: Argilum no borra nada.\n    Cómo comprobarlo: Vuelve a ejecutar el análisis de espacio: Descargas debe ocupar\n      menos.\n\n  [INFORMACIÓN | confianza media] Programa 1 ocupa 47,4 GiB en Datos de programas\n    Evidencia:\n      - Datos de programas › Programa 1: 47,4 GiB (11,8 % de lo usado en C:)\n    Qué significa: Es la carpeta de datos o de instalación de un programa. Argilum no\n      sabe qué guarda ahí ese programa ni si lo necesitas.\n    Impacto: Una sola carpeta supone una parte importante de lo usado en la unidad.\n    Qué hacer: Si usas ese programa, mira en sus propios ajustes si guarda cachés,\n      descargas o copias que puedas limpiar o mover a otra unidad. Si ya no lo usas,\n      desinstálalo desde Configuración, Aplicaciones, Aplicaciones instaladas. No borres\n      la carpeta a mano: el programa podría dejar de funcionar. Argilum no lo cambia.\n    Cómo comprobarlo: Vuelve a ejecutar el análisis de espacio y compara el tamaño de\n      esa carpeta en el detalle de las partes grandes.\n\n  [INFORMACIÓN | confianza media] Programa 1 ocupa 21,7 GiB en Datos de tus aplicaciones\n    Evidencia:\n      - Datos de tus aplicaciones › Programa 1: 21,7 GiB (5,4 % de lo usado en C:)\n    Qué significa: Es la carpeta de datos o de instalación de un programa. Argilum no\n      sabe qué guarda ahí ese programa ni si lo necesitas.\n    Impacto: Una sola carpeta supone una parte importante de lo usado en la unidad.\n    Qué hacer: Si usas ese programa, mira en sus propios ajustes si guarda cachés,\n      descargas o copias que puedas limpiar o mover a otra unidad. Si ya no lo usas,\n      desinstálalo desde Configuración, Aplicaciones, Aplicaciones instaladas. No borres\n      la carpeta a mano: el programa podría dejar de funcionar. Argilum no lo cambia.\n    Cómo comprobarlo: Vuelve a ejecutar el análisis de espacio y compara el tamaño de\n      esa carpeta en el detalle de las partes grandes.\n\n  [INFORMACIÓN | confianza media] Programa 2 ocupa 20,7 GiB en Datos de tus aplicaciones\n    Evidencia:\n      - Datos de tus aplicaciones › Programa 2: 20,7 GiB (5,2 % de lo usado en C:)\n    Qué significa: Es la carpeta de datos o de instalación de un programa. Argilum no\n      sabe qué guarda ahí ese programa ni si lo necesitas.\n    Impacto: Una sola carpeta supone una parte importante de lo usado en la unidad.\n    Qué hacer: Si usas ese programa, mira en sus propios ajustes si guarda cachés,\n      descargas o copias que puedas limpiar o mover a otra unidad. Si ya no lo usas,\n      desinstálalo desde Configuración, Aplicaciones, Aplicaciones instaladas. No borres\n      la carpeta a mano: el programa podría dejar de funcionar. Argilum no lo cambia.\n    Cómo comprobarlo: Vuelve a ejecutar el análisis de espacio y compara el tamaño de\n      esa carpeta en el detalle de las partes grandes.\n\nNOTAS\n  - El porcentaje es sobre lo usado en la unidad.\n  - Protegido por Windows es lo usado en la unidad que Windows no deja leer sin permisos\n    de administrador (Argilum no los pide): los puntos de restauración, la recuperación\n    de Windows, las carpetas sin permiso de lectura de las demás partes y los archivos\n    con los que el propio disco se organiza. Incluye también lo que no dio tiempo a\n    medir de las partes que se quedaron sin tiempo.\n  - Cifras orientativas: se suma el tamaño de los archivos, que puede diferir del\n    espacio real que ocupan en el disco.\n  - 36 archivos solo en línea (OneDrive y similares) no ocupan disco y no se han\n    contado.\n  - Con --redact, los nombres de programas se sustituyen por \"Programa N\".\n  - Argilum solo lee información: no ha cambiado nada en tu equipo.\n",
  "compare": "Argilum - comparación de dos informes de diagnóstico\nAntes:   2026-11-15 10:30 UTC (Argilum 0.1.0)\nDespués: 2026-11-16 12:50 UTC (Argilum 0.1.0), 1 día y 2 h de diferencia\n\nCAMBIOS EN EL EQUIPO\n  (Lo que no cambia solo: Windows, controladores, memoria, discos y programas de\n    inicio.)\n  - Controlador de NVIDIA GeForce GTX 1660 SUPER: antes 31.0.15.4633 (06/12/2024);\n    después 32.0.15.8129 (20/10/2026)\n\nESTADO EN CADA MOMENTO\n  (Varía de un rato a otro; sirve para saber si las condiciones eran parecidas.)\n  - El equipo se reinició entre los dos informes (último arranque: antes 2026-11-14\n    19:40 UTC, después 2026-11-16 09:05 UTC)\n  - Uso del procesador: antes 34,0 %, después 12,5 % (muestras de 1 s: orientativo)\n  - Memoria en uso: antes 10,6 GiB (66,7 %), después 14,9 GiB (93,7 %)\n  - Espacio libre en C:\\: antes 44,7 GiB, después 121,3 GiB (+76,6 GiB)\n  - Espacio libre en D:\\: antes 242,4 GiB, después 241,9 GiB (-0,5 GiB)\n  - Espacio libre en E:\\: antes 210,2 GiB, después 210,2 GiB (sin cambio)\n  - Procesos en marcha: antes 318, después 318\n  - Temporales del usuario: antes 310 MiB, después 310 MiB\n\nHALLAZGOS\n  Ya no aparecen (2):\n    - [AVISO | confianza alta] Poco espacio libre en C:\\\n    - [INFORMACIÓN | confianza media] El controlador de la tarjeta gráfica es de hace 23\n      meses\n  Nuevos (1):\n    - [INFORMACIÓN | confianza baja] Uso de memoria alto en el momento del análisis\n  Siguen (1):\n    - [INFORMACIÓN | confianza media] Hay 12 programas activados para arrancar con\n      Windows\n\nNOTAS\n  - Que un hallazgo ya no aparezca no demuestra por sí solo que esté resuelto: los de\n    confianza baja dependen del instante en que se midieron.\n  - Argilum ha comparado dos informes ya guardados: no ha vuelto a analizar el equipo ni\n    ha cambiado nada.\n"
 }
};
