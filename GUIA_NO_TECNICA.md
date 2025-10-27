# Guía del Sistema Fast Shipping
## Para personas no técnicas

---

## ¿Qué hace este sistema?

Fast Shipping es un **asistente automático** que:
1. Detecta cuando una persona se registra en nuestra página web
2. Guarda su información de manera ordenada
3. Le envía automáticamente un eBook de bienvenida

Todo esto sucede sin que nadie tenga que hacerlo manualmente.

---

## Flujo completo del proceso

### 📝 PASO 1: Usuario se registra en la página web

Una persona interesada visita la página web de Fast Shipping y completa un formulario de registro con:
- Su nombre
- Su correo electrónico

Cuando hace clic en "Enviar", el sistema de la página genera un correo electrónico automático.

```
┌─────────────────────────┐
│  Usuario en la web      │
│  Llena formulario       │
│  - Nombre: Juan Pérez   │
│  - Email: juan@email.com│
└───────────┬─────────────┘
            │
            ▼
      Genera correo
      automáticamente
```

---

### 📧 PASO 2: Reenvío desde Connie a Fast Shipping

El correo que genera la página web llega primero al **correo de Connie**.

Desde allí, Connie **reenvía manualmente** ese correo al **correo de Fast Shipping**.

Este correo tiene un formato especial:
- **Asunto:** "NUEVO REGISTRO"
- **Contenido:**
  ```
  nombre: Juan Pérez
  email: juan@email.com
  ```

```
┌─────────────────────────┐
│  Correo de Connie       │
│  connie@ejemplo.com     │
└───────────┬─────────────┘
            │
            │ Reenvía manualmente
            ▼
┌─────────────────────────┐
│  Correo Fast Shipping   │
│  fastshipping@ejemplo.com│
└─────────────────────────┘
```

---

### ⚙️ PASO 3: El programa detecta el nuevo correo

Una vez que el correo llega al buzón de Fast Shipping, nuestro **programa automático** entra en acción.

El programa está "escuchando" constantemente en busca de correos que tengan:
- Asunto: "NUEVO REGISTRO"
- Que no hayan sido procesados antes

Cuando encuentra uno nuevo, lo lee y extrae la información del cliente.

```
┌─────────────────────────────────┐
│  Buzón de Fast Shipping         │
│                                 │
│  ✉️ NUEVO REGISTRO              │
│  ✉️ NUEVO REGISTRO (ya visto)   │
│  ✉️ Otra cosa...                │
└───────────┬─────────────────────┘
            │
            │ El programa revisa
            ▼
┌─────────────────────────────────┐
│  Programa Apps Script           │
│  "¿Hay correos nuevos con       │
│   asunto NUEVO REGISTRO?"       │
└─────────────────────────────────┘
```

---

### 📊 PASO 4: Guardar información en la base de datos

Cuando el programa encuentra un nuevo registro, hace lo siguiente:

1. **Extrae los datos** del correo:
   - Nombre: Juan Pérez
   - Email: juan@email.com

2. **Verifica que no exista** ese correo en la base de datos (para evitar duplicados)

3. **Guarda la información** en una tabla de Google Sheets llamada "Respuestas":

| Nombre      | Correo          | Estado    |
|-------------|-----------------|-----------|
| Juan Pérez  | juan@email.com  | PENDIENTE |
| María López | maria@email.com | ENVIADO   |

4. **Marca el correo** como "procesado" para no volver a leerlo

```
┌─────────────────────────────────┐
│  Correo con registro nuevo      │
└───────────┬─────────────────────┘
            │
            │ Lee y extrae datos
            ▼
┌─────────────────────────────────┐
│  Verificación de duplicados     │
│  ¿Ya existe juan@email.com?     │
│  No ➔ Continuar                 │
│  Sí ➔ Omitir                    │
└───────────┬─────────────────────┘
            │
            │ Guarda nueva fila
            ▼
┌─────────────────────────────────┐
│  Tabla "Respuestas"             │
│  en Google Sheets               │
│  (Base de datos)                │
└─────────────────────────────────┘
```

---

### 📨 PASO 5: Envío automático del eBook

El programa revisa periódicamente la tabla "Respuestas" buscando registros con estado **PENDIENTE**.

Para cada persona pendiente:

1. **Carga las imágenes** necesarias:
   - Logo de Fast Shipping
   - Mascota "Boxy"
   - Fondo decorativo

2. **Crea un correo personalizado** en formato HTML (con diseño bonito):
   - Saluda al cliente por su nombre
   - Incluye el logo y la mascota
   - Agrega un botón para descargar el eBook
   - Usa los colores corporativos

3. **Envía el correo** desde la cuenta de Fast Shipping

4. **Actualiza el estado** de PENDIENTE a ENVIADO

5. **Registra la acción** en un log (bitácora) con fecha y hora

```
┌─────────────────────────────────┐
│  Tabla "Respuestas"             │
│  Estado: PENDIENTE              │
└───────────┬─────────────────────┘
            │
            │ Programa detecta pendientes
            ▼
┌─────────────────────────────────┐
│  Generador de correos           │
│  - Carga imágenes               │
│  - Personaliza mensaje          │
│  - Agrega botón de descarga     │
└───────────┬─────────────────────┘
            │
            │ Envía correo
            ▼
┌─────────────────────────────────┐
│  Gmail envía correo a           │
│  juan@email.com                 │
└───────────┬─────────────────────┘
            │
            │ Actualiza estado
            ▼
┌─────────────────────────────────┐
│  Tabla "Respuestas"             │
│  Estado: PENDIENTE ➔ ENVIADO    │
└─────────────────────────────────┘
```

---

### 🎉 PASO 6: Cliente recibe el eBook

El cliente abre su correo y ve un mensaje personalizado:

> Hola Juan,
>
> ¡Gracias por registrarte en Fast Shipping!
>
> Haz clic en el botón para descargar tu eBook gratuito.
>
> [DESCARGAR EBOOK]

El cliente hace clic y descarga el eBook. ¡Misión cumplida!

---

## Diagrama completo del flujo

```
INICIO
  │
  ▼
┌──────────────────────────────────────────────────────┐
│ 1. USUARIO SE REGISTRA EN LA PÁGINA WEB             │
│    - Completa formulario                             │
│    - Envía información                               │
└────────────────────┬─────────────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────────────┐
│ 2. CORREO LLEGA AL BUZÓN DE CONNIE                  │
│    - Email automático de la página web               │
│    - Asunto: "NUEVO REGISTRO"                        │
└────────────────────┬─────────────────────────────────┘
                     │
                     │ REENVÍO MANUAL
                     ▼
┌──────────────────────────────────────────────────────┐
│ 3. CORREO LLEGA AL BUZÓN DE FAST SHIPPING           │
│    - Mismo asunto: "NUEVO REGISTRO"                  │
│    - Mismo contenido (nombre y email)                │
└────────────────────┬─────────────────────────────────┘
                     │
                     │ AQUÍ INICIA NUESTRO PROGRAMA ⚙️
                     ▼
┌──────────────────────────────────────────────────────┐
│ 4. PROGRAMA BUSCA CORREOS NUEVOS                    │
│    - Filtro: asunto "NUEVO REGISTRO"                 │
│    - Filtro: sin etiqueta "procesado"                │
└────────────────────┬─────────────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────────────┐
│ 5. EXTRAE INFORMACIÓN DEL CORREO                    │
│    - Nombre del cliente                              │
│    - Email del cliente                               │
└────────────────────┬─────────────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────────────┐
│ 6. VERIFICA QUE NO EXISTA DUPLICADO                 │
│    - Busca email en la base de datos                 │
│    - Si existe ➔ omite                              │
│    - Si no existe ➔ continúa                        │
└────────────────────┬─────────────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────────────┐
│ 7. GUARDA EN GOOGLE SHEETS (Base de datos)          │
│    - Hoja: "Respuestas"                              │
│    - Columnas: Nombre | Email | Estado               │
│    - Estado inicial: PENDIENTE                       │
└────────────────────┬─────────────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────────────┐
│ 8. MARCA CORREO COMO PROCESADO                      │
│    - Agrega etiqueta "FS/Procesado"                  │
│    - No se volverá a procesar                        │
└────────────────────┬─────────────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────────────┐
│ 9. REGISTRA EN BITÁCORA (Log)                       │
│    - Fecha y hora                                    │
│    - Tipo: REGISTRO                                  │
│    - Mensaje: "Nuevo registro: Juan (juan@email.com)"│
└────────────────────┬─────────────────────────────────┘
                     │
                     │ ESPERA... (puede ser inmediato o horas después)
                     ▼
┌──────────────────────────────────────────────────────┐
│ 10. PROGRAMA BUSCA REGISTROS PENDIENTES             │
│     - Lee hoja "Respuestas"                          │
│     - Filtra: Estado = PENDIENTE                     │
└────────────────────┬─────────────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────────────┐
│ 11. PREPARA CORREO PERSONALIZADO                    │
│     - Carga logo de Fast Shipping                    │
│     - Carga mascota Boxy                             │
│     - Carga imagen de fondo                          │
│     - Genera HTML con diseño corporativo             │
│     - Personaliza con nombre del cliente             │
│     - Agrega botón de descarga del eBook             │
└────────────────────┬─────────────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────────────┐
│ 12. ENVÍA CORREO DESDE GMAIL                        │
│     - De: fastshipping@ejemplo.com                   │
│     - Para: juan@email.com                           │
│     - Asunto: "Tu eBook de Fast Shipping"            │
│     - Cuerpo: HTML con diseño completo               │
└────────────────────┬─────────────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────────────┐
│ 13. ACTUALIZA ESTADO EN BASE DE DATOS               │
│     - Hoja: "Respuestas"                             │
│     - Cambia: PENDIENTE ➔ ENVIADO                   │
└────────────────────┬─────────────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────────────┐
│ 14. REGISTRA ENVÍO EN BITÁCORA                      │
│     - Fecha y hora                                   │
│     - Tipo: ENVIO                                    │
│     - Mensaje: "Correo enviado a: Juan"              │
└────────────────────┬─────────────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────────────┐
│ 15. CLIENTE RECIBE Y DESCARGA EBOOK                 │
│     - Abre correo                                    │
│     - Ve mensaje personalizado                       │
│     - Hace clic en botón                             │
│     - Descarga eBook                                 │
└──────────────────────────────────────────────────────┘
  │
  ▼
FIN
```

---

## ¿Qué hace cada componente?

### 🌐 Página Web
- Muestra el formulario de registro
- Genera un correo automático cuando alguien se registra
- Envía el correo al buzón de Connie

### 📧 Correo de Connie
- Recibe correos de la página web
- Punto intermedio antes de llegar a Fast Shipping
- Connie reenvía manualmente al buzón de Fast Shipping

### 📨 Correo de Fast Shipping
- Buzón principal donde llegan los registros
- El programa revisa este buzón constantemente
- Desde aquí se envían los eBooks

### ⚙️ Programa Apps Script (Cerebro del sistema)
- Lee correos del buzón de Fast Shipping
- Extrae información de clientes
- Guarda datos en Google Sheets
- Genera y envía correos personalizados
- Registra todo en una bitácora

### 📊 Google Sheets (Base de datos)
- **Hoja "Respuestas"**: Almacena información de clientes
- **Hoja "Registro de actividad"**: Bitácora de todo lo que hace el programa
- Permite ver quién ha recibido el eBook y quién está pendiente

### 🖼️ Google Drive (Almacén de archivos)
- Guarda el logo de Fast Shipping
- Guarda la mascota Boxy
- Guarda el eBook en PDF
- Guarda imagen de fondo para correos

---

## Ventajas de este sistema

✅ **Automático**: No requiere hacer nada manualmente (excepto el reenvío inicial)

✅ **Rápido**: Procesa registros en segundos

✅ **Sin duplicados**: Nunca envía el mismo eBook dos veces a la misma persona

✅ **Auditable**: Todo queda registrado con fecha y hora

✅ **Personalizado**: Cada cliente recibe un correo con su nombre

✅ **Profesional**: Los correos tienen diseño corporativo con colores y logos

✅ **Económico**: Usa herramientas gratuitas de Google

✅ **Escalable**: Puede procesar desde 1 hasta cientos de registros

---

## Cómo usar el sistema manualmente

### Para importar nuevos registros:

1. Abre el archivo de Google Sheets
2. Ve al menú superior y busca "📘 Fast Shipping"
3. Haz clic en "Importar registros de Gmail"
4. Espera unos segundos
5. Verás nuevas filas en la hoja "Respuestas" con estado PENDIENTE

### Para enviar eBooks a los pendientes:

1. Abre el archivo de Google Sheets
2. Ve al menú "📘 Fast Shipping"
3. Haz clic en "Enviar correos de eBook"
4. Espera unos segundos (depende de cuántos hay pendientes)
5. Los estados cambiarán de PENDIENTE a ENVIADO

### Para revisar la bitácora:

1. Abre el archivo de Google Sheets
2. Ve a la pestaña "Registro de actividad"
3. Verás todo lo que ha hecho el programa con fechas y horas

---

## Preguntas frecuentes

### ¿Con qué frecuencia revisa el programa el correo?
El programa revisa SOLO cuando haces clic manualmente en el menú. No es automático por defecto, pero se puede configurar para que revise cada hora.

### ¿Qué pasa si hay un correo duplicado?
El programa lo detecta automáticamente y lo omite. No se guardará dos veces la misma persona.

### ¿Qué pasa si falla el envío de un correo?
El programa lo registra en la bitácora como ERROR y mantiene el estado en PENDIENTE para intentar de nuevo más tarde.

### ¿Puedo personalizar el diseño del correo?
Sí, un programador puede modificar el código para cambiar colores, textos e imágenes.

### ¿Dónde están guardados los datos?
En Google Sheets (nube de Google). Están seguros y respaldados automáticamente.

### ¿Cuántos registros puede procesar?
Hasta 200 correos por ejecución. Si hay más, se procesan en la siguiente ejecución.

---

## Glosario de términos

| Término | Significado |
|---------|-------------|
| **Apps Script** | Lenguaje de programación de Google que permite automatizar tareas |
| **Gmail API** | Herramienta que permite que el programa lea y envíe correos |
| **Google Sheets** | Hoja de cálculo de Google, como Excel pero en la nube |
| **HTML** | Lenguaje para crear páginas web y correos con diseño bonito |
| **Etiqueta** | Marca que se pone a los correos para organizarlos |
| **Estado PENDIENTE** | Cliente registrado que aún no ha recibido el eBook |
| **Estado ENVIADO** | Cliente que ya recibió el eBook |
| **Bitácora / Log** | Registro de todas las acciones con fechas y horas |
| **Duplicado** | Misma persona registrada dos veces |
| **Deduplicación** | Proceso de eliminar duplicados |

---

## Resumen en una frase

**"Sistema automático que detecta nuevos registros en el correo de Fast Shipping, guarda la información en una tabla y envía eBooks personalizados a cada cliente."**

---

## Contacto técnico

Si necesitas hacer cambios al sistema o tienes problemas técnicos, contacta al desarrollador del código.

Archivos principales:
- Código: `code.gs`
- Base de datos: Google Sheets "Respuestas"
- Bitácora: Google Sheets "Registro de actividad"

---

*Documentación creada para Fast Shipping - Versión 1.0*
