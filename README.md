# Calculadora de Edad (Age Calculator)

Proyecto simple que muestra una calculadora de edad usando Flatpickr (date picker) y Luxon para calcular años, meses y días exactos.

Archivos:
- `index.html` — página principal (incluye Flatpickr y Luxon vía CDN)
- `styles.css` — estilos y responsive
- `script.js` — inicializa el datepicker, valida y calcula la edad

Cómo probar (opciones):

1) Abrir `index.html` directamente en el navegador (doble clic).

2) Servidor local con Python (si tienes Python instalado):

```powershell
cd "C:\Users\Alejandro Amado\Desktop\Proyecto 14"; python -m http.server 8000
# luego abrir http://localhost:8000/index.html
```

Notas:
- La entrada de fecha evita el datepicker nativo y usa Flatpickr.
- El cálculo de edad se hace con Luxon y una lógica que ajusta años/meses/días para obtener valores exactos.
