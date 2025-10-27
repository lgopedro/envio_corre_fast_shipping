# 📘 Fast Shipping - Sistema de Registro y Envío de eBooks

## 📋 Índice
1. [¿Qué es Fast Shipping?](#qué-es-fast-shipping)
2. [¿Cómo funciona?](#cómo-funciona)
3. [Configuración Inicial](#configuración-inicial)
4. [Diagrama de Flujo del Sistema](#diagrama-de-flujo-del-sistema)
5. [Uso del Sistema](#uso-del-sistema)
6. [Sistema de Registro de Actividad](#sistema-de-registro-de-actividad)
7. [Solución de Problemas](#solución-de-problemas)

---

## 🎯 ¿Qué es Fast Shipping?

**Fast Shipping** es un sistema automatizado integrado con Google Sheets que:

✅ **Importa automáticamente** registros de usuarios desde Gmail
✅ **Envía correos personalizados** con un eBook de regalo
✅ **Registra todas las actividades** con fecha y hora
✅ **Evita duplicados** y correos repetidos

---

## 🔄 ¿Cómo funciona?

El sistema tiene **2 funciones principales**:

### 1️⃣ Importar Registros desde Gmail
Busca correos con el asunto "NUEVO REGISTRO" en tu Gmail, extrae el nombre y correo electrónico, y los guarda en una hoja de cálculo.

### 2️⃣ Enviar Correos de eBook
Lee la lista de registros y envía un correo personalizado con un enlace de descarga del eBook a cada persona que aún no lo ha recibido.

---

## ⚙️ Configuración Inicial

### Paso 1: Crear tu Google Sheet
1. Abre Google Sheets
2. Crea una nueva hoja de cálculo
3. Nómbrala como prefieras (ej: "Fast Shipping - Registros")

### Paso 2: Agregar el código
1. En tu Google Sheet, ve a **Extensiones** → **Apps Script**
2. Borra todo el código que aparece por defecto
3. Copia y pega el código completo del archivo `code.gs`
4. Guarda el proyecto (Ctrl/Cmd + S)

### Paso 3: Configurar los IDs de Google Drive

Necesitas configurar 3 archivos en Google Drive:

#### 🔹 eBook (PDF o documento)
1. Sube tu eBook a Google Drive
2. Haz clic derecho → **Compartir** → **Cualquier persona con el enlace**
3. Copia el ID del enlace (la parte entre `/d/` y `/view`)
   - Ejemplo: `https://drive.google.com/file/d/1abc123xyz/view`
   - El ID es: `1abc123xyz`
4. Reemplaza en el código (línea 19):
   ```javascript
   const EBOOK_URL = "https://drive.google.com/uc?export=download&id=TU_ID_AQUI";
   ```

#### 🔹 Logo de Fast Shipping
1. Sube tu logo (PNG recomendado)
2. Compártelo públicamente
3. Copia el ID del archivo
4. Reemplaza en el código (línea 21):
   ```javascript
   const LOGO_FILE_ID = "TU_ID_AQUI";
   ```

#### 🔹 Imagen de Boxy (mascota)
1. Sube la imagen de Boxy
2. Compártelo públicamente
3. Copia el ID del archivo
4. Reemplaza en el código (línea 22):
   ```javascript
   const BOXY_FILE_ID = "TU_ID_AQUI";
   ```

#### 🔹 Imagen de fondo (opcional)
1. Sube la imagen de fondo
2. Compártelo públicamente con "Ver"
3. Copia el ID del archivo
4. Reemplaza en el código (línea 20):
   ```javascript
   const BG_URL = "https://drive.google.com/uc?export=view&id=TU_ID_AQUI";
   ```

### Paso 4: Configurar Gmail (opcional)
Si quieres cambiar el asunto del correo que busca (por defecto busca "NUEVO REGISTRO"):
1. Ve a la línea 154 del código
2. Modifica:
   ```javascript
   const GMAIL_QUERY = 'subject:"TU_ASUNTO_AQUI"';
   ```

### Paso 5: Autorizar permisos
1. En Apps Script, haz clic en el icono de ▶️ **Ejecutar**
2. Selecciona la función `onOpen`
3. Aparecerá un mensaje pidiendo permisos
4. Haz clic en **Revisar permisos**
5. Selecciona tu cuenta de Google
6. Haz clic en **Avanzado** → **Ir a [nombre del proyecto]**
7. Haz clic en **Permitir**

### Paso 6: ¡Listo!
Recarga tu Google Sheet y verás el nuevo menú **📘 Fast Shipping** en la barra superior.

---

## 📊 Diagrama de Flujo del Sistema

### 🔄 Proceso Completo

```
┌─────────────────────────────────────────────────────────────┐
│                    INICIO DEL SISTEMA                        │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ▼
        ┌─────────────────────────────┐
        │  Usuario abre Google Sheet  │
        └─────────────┬───────────────┘
                      │
                      ▼
        ┌─────────────────────────────┐
        │   Aparece menú Fast Shipping │
        └─────────────┬───────────────┘
                      │
        ┌─────────────┴─────────────┐
        │                           │
        ▼                           ▼
┌───────────────┐           ┌──────────────────┐
│  IMPORTAR     │           │  ENVIAR CORREOS  │
│  REGISTROS    │           │  DE EBOOK        │
└───────┬───────┘           └────────┬─────────┘
        │                            │
        ▼                            ▼
```

---

### 📥 Flujo: IMPORTAR REGISTROS DESDE GMAIL

```
┌─────────────────────────────────────────────────────┐
│  1. Usuario hace clic en "Importar registros"      │
└─────────────────┬───────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────┐
│  2. Sistema registra: "Iniciando búsqueda..."      │
│     📝 LOG: INICIO                                  │
└─────────────────┬───────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────┐
│  3. Busca en Gmail correos con:                     │
│     - Asunto: "NUEVO REGISTRO"                      │
│     - Sin etiqueta: "FS/Procesado"                  │
│     - Últimos 365 días                              │
└─────────────────┬───────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────┐
│  4. Sistema registra: "Encontrados X hilos..."      │
│     📝 LOG: INFO                                    │
└─────────────────┬───────────────────────────────────┘
                  │
                  ▼
        ┌─────────────────┐
        │  ¿Hay correos?  │
        └────┬──────┬─────┘
             │ NO   │ SÍ
             ▼      ▼
    ┌─────────┐    ┌──────────────────────────────────┐
    │  FIN    │    │  5. Por cada correo:             │
    └─────────┘    │     - Extrae nombre y correo     │
                   │     - Verifica si ya existe      │
                   └──────────┬───────────────────────┘
                              │
                              ▼
                   ┌──────────────────────────────────┐
                   │  ¿Ya existe el correo?           │
                   └────┬──────────────┬──────────────┘
                        │ SÍ           │ NO
                        ▼              ▼
                  ┌──────────┐   ┌────────────────────────────┐
                  │ Omitir   │   │ 6. Agrega registro:        │
                  └──────────┘   │    - Nombre                │
                                 │    - Correo                │
                                 │    - Estado: PENDIENTE     │
                                 └──────────┬─────────────────┘
                                            │
                                            ▼
                                 ┌────────────────────────────┐
                                 │ 7. Sistema registra:        │
                                 │    "Nuevo registro agregado"│
                                 │    📝 LOG: REGISTRO        │
                                 └──────────┬─────────────────┘
                                            │
                                            ▼
                                 ┌────────────────────────────┐
                                 │ 8. Marca correo con        │
                                 │    etiqueta "FS/Procesado" │
                                 └──────────┬─────────────────┘
                                            │
                                            ▼
                                 ┌────────────────────────────┐
                                 │ 9. Sistema registra:        │
                                 │    "Importación finalizada" │
                                 │    📝 LOG: FIN             │
                                 └──────────┬─────────────────┘
                                            │
                                            ▼
                                 ┌────────────────────────────┐
                                 │ 10. Muestra alerta con      │
                                 │     total de registros      │
                                 └─────────────────────────────┘
```

---

### 📧 Flujo: ENVIAR CORREOS DE EBOOK

```
┌─────────────────────────────────────────────────────┐
│  1. Usuario hace clic en "Enviar correos de eBook" │
└─────────────────┬───────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────┐
│  2. Sistema registra: "Iniciando envío..."          │
│     📝 LOG: INICIO                                  │
└─────────────────┬───────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────┐
│  3. Lee la hoja "Respuestas"                        │
└─────────────────┬───────────────────────────────────┘
                  │
                  ▼
        ┌─────────────────────┐
        │  ¿Existe la hoja?   │
        └────┬──────────┬─────┘
             │ NO       │ SÍ
             ▼          ▼
    ┌──────────────┐   ┌────────────────────────────┐
    │ ERROR        │   │ 4. Cuenta registros        │
    │ 📝 LOG: ERROR│   │    📝 LOG: INFO            │
    └──────────────┘   └──────────┬─────────────────┘
                                  │
                                  ▼
                       ┌──────────────────────────────┐
                       │ 5. Por cada registro:        │
                       │    - Lee nombre, correo,     │
                       │      estado                  │
                       └──────────┬───────────────────┘
                                  │
                                  ▼
                       ┌──────────────────────────────┐
                       │ ¿Estado es "ENVIADO"?        │
                       └────┬──────────────┬──────────┘
                            │ SÍ           │ NO
                            ▼              ▼
                       ┌─────────┐   ┌────────────────────────┐
                       │ Omitir  │   │ 6. Carga imágenes:     │
                       └─────────┘   │    - Logo              │
                                     │    - Boxy              │
                                     └──────────┬─────────────┘
                                                │
                                                ▼
                                     ┌────────────────────────┐
                                     │ 7. Genera HTML del     │
                                     │    correo personalizado│
                                     └──────────┬─────────────┘
                                                │
                                                ▼
                                     ┌────────────────────────┐
                                     │ 8. Envía correo vía    │
                                     │    GmailApp            │
                                     └──────────┬─────────────┘
                                                │
                                                ▼
                                     ┌────────────────────────┐
                                     │ 9. Marca como ENVIADO  │
                                     │    en la hoja          │
                                     └──────────┬─────────────┘
                                                │
                                                ▼
                                     ┌────────────────────────┐
                                     │ 10. Sistema registra:   │
                                     │     "Correo enviado a" │
                                     │     📝 LOG: ENVIO      │
                                     └──────────┬─────────────┘
                                                │
                                                ▼
                                     ┌────────────────────────┐
                                     │ 11. Sistema registra:   │
                                     │     "Proceso finalizado"│
                                     │     📝 LOG: FIN        │
                                     └──────────┬─────────────┘
                                                │
                                                ▼
                                     ┌────────────────────────┐
                                     │ 12. Muestra alerta con  │
                                     │     total enviados      │
                                     └─────────────────────────┘
```

---

## 🚀 Uso del Sistema

### Importar Registros
1. Abre tu Google Sheet
2. Haz clic en el menú **📘 Fast Shipping**
3. Selecciona **"Importar registros desde Gmail"**
4. Espera a que termine el proceso
5. Verás una alerta con el resumen

### Enviar Correos de eBook
1. Abre tu Google Sheet
2. Haz clic en el menú **📘 Fast Shipping**
3. Selecciona **"Enviar correos de eBook"**
4. Espera a que termine el proceso
5. Verás una alerta con el total de correos enviados

### Revisar el Registro de Actividad
1. Abre tu Google Sheet
2. Busca la pestaña **"Registro de actividad"**
3. Allí verás todos los logs con:
   - Fecha y hora exacta
   - Tipo de actividad
   - Mensaje descriptivo

---

## 📝 Sistema de Registro de Actividad

### ¿Qué registra el sistema?

El sistema crea automáticamente una hoja llamada **"Registro de actividad"** donde guarda:

| Fecha y Hora | Tipo | Mensaje |
|-------------|------|---------|
| 2024-01-15 10:30:25 | INICIO | 🔍 Iniciando búsqueda e importación de registros desde Gmail |
| 2024-01-15 10:30:28 | INFO | 📧 Encontrados 5 hilos de correo para procesar |
| 2024-01-15 10:30:30 | REGISTRO | ➕ Nuevo registro agregado: Juan Pérez (juan@email.com) |
| 2024-01-15 10:30:45 | FIN | ✅ Importación finalizada. Hilos revisados: 5, Nuevos registros: 3 |
| 2024-01-15 11:00:12 | INICIO | 📨 Iniciando proceso de envío de correos de eBook |
| 2024-01-15 11:00:15 | INFO | 📋 Se encontraron 3 registros para revisar |
| 2024-01-15 11:00:22 | ENVIO | 📧 Correo enviado exitosamente a: Juan Pérez (juan@email.com) |
| 2024-01-15 11:00:45 | FIN | ✅ Proceso de envío finalizado. Total de correos enviados: 3 |

### Tipos de Logs

| Tipo | Descripción | Cuándo se usa |
|------|-------------|---------------|
| 🟢 **INICIO** | Inicio de proceso | Al comenzar cualquier función principal |
| 🔵 **INFO** | Información general | Para comunicar estados y conteos |
| 🟡 **REGISTRO** | Nuevo registro | Cada vez que se agrega un nuevo contacto |
| 📧 **ENVIO** | Correo enviado | Cada vez que se envía un correo exitosamente |
| 🟢 **FIN** | Proceso terminado | Al finalizar cualquier función principal |
| 🔴 **ERROR** | Error crítico | Cuando algo sale mal |
| 🟠 **ADVERTENCIA** | Alerta | Para situaciones que requieren atención |

---

## 🔧 Solución de Problemas

### ❌ Error: "No existe la hoja Respuestas"
**Solución:**
- Asegúrate de que tu hoja se llama exactamente "Respuestas"
- O cambia el nombre en el código (línea 15):
  ```javascript
  const NOMBRE_HOJA = "TU_NOMBRE_DE_HOJA";
  ```

### ❌ No se importan registros de Gmail
**Posibles causas:**
1. **No hay correos con ese asunto** → Verifica que los correos tengan el asunto "NUEVO REGISTRO"
2. **Ya están marcados como procesados** → Busca la etiqueta "FS/Procesado" en Gmail
3. **Formato del correo incorrecto** → El correo debe tener líneas con "nombre:" y "email:"

**Ejemplo de formato correcto del correo:**
```
nombre: Juan Pérez
email: juan@example.com
```

### ❌ Las imágenes no se ven en los correos
**Solución:**
1. Verifica que los archivos estén compartidos como **"Cualquier persona con el enlace"**
2. Verifica que los IDs sean correctos
3. Asegúrate de que sean archivos de imagen (PNG, JPG)

### ❌ Error de permisos
**Solución:**
1. Ve a Apps Script
2. Ejecuta la función `onOpen` manualmente
3. Autoriza todos los permisos solicitados

### 📊 No aparece la hoja "Registro de actividad"
**Solución:**
- La hoja se crea automáticamente la primera vez que ejecutas alguna función
- Si no aparece, verifica que el código esté guardado correctamente

---

## 📞 Estructura de las Hojas

Tu Google Sheet debe tener estas pestañas:

### 📄 Respuestas
| Nombre | Correo | Estado |
|--------|--------|--------|
| Juan Pérez | juan@email.com | PENDIENTE |
| María García | maria@email.com | ENVIADO |

### 📝 Registro de actividad
| Fecha y Hora | Tipo | Mensaje |
|-------------|------|---------|
| 2024-01-15 10:30:25 | INICIO | 🔍 Iniciando búsqueda... |
| 2024-01-15 10:30:30 | REGISTRO | ➕ Nuevo registro agregado... |

---

## 💡 Consejos y Buenas Prácticas

1. **Ejecuta primero "Importar registros"** antes de enviar correos
2. **Revisa el "Registro de actividad"** para monitorear todas las operaciones
3. **Haz una prueba** enviando a un correo de prueba primero
4. **No elimines la etiqueta "FS/Procesado"** en Gmail para evitar duplicados
5. **Mantén actualizado el eBook** en Google Drive
6. **Revisa periódicamente** que los archivos de Drive sigan compartidos

---

## 📈 Ventajas del Sistema

✅ **Automatización completa** - No necesitas copiar y pegar manualmente
✅ **Sin duplicados** - El sistema verifica que no se repitan registros
✅ **Trazabilidad total** - Cada acción queda registrada con fecha y hora
✅ **Correos personalizados** - Cada persona recibe su nombre en el correo
✅ **Fácil de usar** - Solo dos clics desde el menú
✅ **Sin costos adicionales** - Todo funciona con herramientas gratuitas de Google

---

## 🎓 Glosario

- **Apps Script**: Plataforma de Google para automatizar Google Workspace
- **GmailApp**: API de Google Apps Script para interactuar con Gmail
- **SpreadsheetApp**: API para trabajar con Google Sheets
- **DriveApp**: API para acceder a archivos de Google Drive
- **Inline Images**: Imágenes incrustadas directamente en el correo
- **Blob**: Objeto binario que representa un archivo (imagen, PDF, etc.)

---

## 📅 Historial de Cambios

**Versión 2.0** (Actual)
- ✅ Sistema completo de registro de actividad
- ✅ Logs detallados por cada operación
- ✅ Hoja automática "Registro de actividad"

**Versión 1.0**
- Importación de registros desde Gmail
- Envío de correos con eBook
- Prevención de duplicados

---

## 📬 Soporte

Si tienes problemas:
1. Revisa la sección [Solución de Problemas](#solución-de-problemas)
2. Consulta el "Registro de actividad" en tu Google Sheet
3. Verifica que todos los IDs de Drive estén correctos

---

**¡Gracias por usar Fast Shipping! 🚀📦**
