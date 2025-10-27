/***** MENÚ *****/
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("📘 Fast Shipping")
    .addItem("Importar registros desde Gmail", "importarRegistrosDesdeGmail")
    .addItem("Enviar correos de eBook", "enviarCorreosEbook") // si ya la tienes, mantiene compatibilidad
    .addToUi();
}


function enviarCorreosEbook() {
  registrarActividad_("📨 Iniciando proceso de envío de correos de eBook", "INICIO");

  // ---------- CONFIG ----------
  const NOMBRE_HOJA = "Respuestas";
  const COL_NOMBRE = 0;   // "Nombre y apellido"
  const COL_CORREO = 1;   // "Correo"
  const COL_ESTADO = 2;   // "Estado" (debe existir)
  const EBOOK_URL = "https://drive.google.com/uc?export=download&id=1mna1KWCasCy-loxrc0iaYZi_-ZGGKG-g"; // TODO: pon aquí la URL de descarga directa
  const BG_URL = "https://drive.google.com/uc?export=view&id=1jMKNRHBqCkp_bssOuRzSXyVR46tqg5rY"; // TODO: fondo público
  const LOGO_FILE_ID = "1DvFbdOR_90VCxbX9gW15khENwZNIgBrC"; // TODO
  const BOXY_FILE_ID = "1PE4Kf4T88rtqgUWHedw5cBr-bvT8xZcO"; // TODO

  // Paleta / estilos base
  const brand = {
    ink: "#03172d",
    blue: "#1b5096",
    light: "#e6f3fb",      // fondo del card
    accent: "#2f3e2d",     // botón (verde oscuro similar al mock)
    accentText: "#ffffff"
  };

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const hoja = ss.getSheetByName(NOMBRE_HOJA);
  if (!hoja) {
    registrarActividad_(`❌ Error: No existe la hoja "${NOMBRE_HOJA}"`, "ERROR");
    throw new Error(`No existe la hoja "${NOMBRE_HOJA}".`);
  }

  const datos = hoja.getDataRange().getValues();
  if (datos.length < 2) {
    registrarActividad_("⚠️ No hay filas para procesar", "ADVERTENCIA");
    SpreadsheetApp.getUi().alert("No hay filas para procesar.");
    return;
  }

  registrarActividad_(`📋 Se encontraron ${datos.length - 1} registros para revisar`, "INFO");

  let enviados = 0;

  for (let i = 1; i < datos.length; i++) {
    const fila = datos[i];
    const nombre = String(fila[COL_NOMBRE] || "").trim();
    const correo = String(fila[COL_CORREO] || "").trim();
    const estado = String(fila[COL_ESTADO] || "").trim();

    if (!correo || estado.toUpperCase() === "ENVIADO") continue;

    const nombreCorto = (nombre && nombre.split(" ")[0]) || "¡Hola!";
    const asunto = "¡Tu e-book de Fast Shipping ya está aquí!";

    // Imágenes inline (no requieren publicación)
    const logoBlob = DriveApp.getFileById(LOGO_FILE_ID).getBlob().setName("logo.png");
    const boxyBlob = DriveApp.getFileById(BOXY_FILE_ID).getBlob().setName("boxy.png");

    // HTML “bulletproof” para email
    // - Layout con <table> (mejor compatibilidad).
    // - Fondo con background + CSS; si el cliente bloquea imágenes, queda color sólido.
    const htmlBody = `
<!-- PREHEADER (oculto) -->
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">Tu guía práctica para dominar los envíos ya está lista.</div>

<table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0"
  style="margin:0;padding:0;background:${brand.light};background-image:url('${BG_URL}');
         background-size:cover;background-position:center top;">
  <tr>
    <td align="center" style="padding:24px;">
      <!-- CONTENEDOR -->
      <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" 
             style="max-width:600px;background:#${brand.light.replace('#','')};border-radius:16px;
                    box-shadow:0 2px 12px rgba(0,0,0,0.06);">
        <tr>
          <td align="center" style="padding:28px 24px 8px 24px;">
            <!-- LOGO (inline) -->
            <img src="cid:logoFastShipping" alt="Fast Shipping" 
                 style="display:block;width:240px;max-width:90%;height:auto;margin:0 auto;">
          </td>
        </tr>
        <tr>
          <td align="center" style="padding:0 24px 8px 24px;">
            <!-- BOXY (inline) -->
            <img src="cid:boxyMascot" alt="Tu e-book llegó" 
                 style="display:block;width:340px;max-width:95%;height:auto;margin:0 auto;">
          </td>
        </tr>
        <tr>
          <td align="center" style="padding:8px 24px 0 24px;">
            <h1 style="margin:0 0 4px 0;font-family:Arial,Helvetica,sans-serif;
                       font-size:24px;line-height:1.3;color:${brand.ink};font-weight:700;">
              ¡${nombreCorto}, tu e-book llegó!
            </h1>
          </td>
        </tr>
        <tr>
          <td align="center" style="padding:4px 32px 16px 32px;">
            <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:16px;
                      line-height:1.6;color:${brand.ink};">
              Gracias por registrarte. Tal como prometimos, aquí tienes tu e-book de
              <strong>Fast Shipping</strong> para optimizar tus envíos y tiempos de entrega.
            </p>
          </td>
        </tr>
        <tr>
          <td align="center" style="padding:8px 24px 28px 24px;">
            <!-- BOTÓN -->
            <a href="${EBOOK_URL}" target="_blank"
               style="background:${brand.accent};color:${brand.accentText};text-decoration:none;
                      display:inline-block;padding:14px 28px;border-radius:28px;font-weight:700;
                      font-family:Arial,Helvetica,sans-serif;font-size:15px;">
              Descargar e-book
            </a>
          </td>
        </tr>
      </table>

      <!-- FOOTER -->
      <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" 
             style="max-width:600px;margin-top:12px;">
        <tr>
          <td align="center" 
              style="padding:14px 10px;font-family:Arial,Helvetica,sans-serif;font-size:12px;
                     color:${brand.ink};opacity:0.7;">
            © ${new Date().getFullYear()} Fast Shipping · Todos los derechos reservados
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`.trim();

    GmailApp.sendEmail(correo, asunto, "", {
      htmlBody: htmlBody,
      inlineImages: {
        logoFastShipping: logoBlob,
        boxyMascot: boxyBlob
      }
    });

    hoja.getRange(i + 1, COL_ESTADO + 1).setValue("ENVIADO");
    enviados++;
    registrarActividad_(`📧 Correo enviado exitosamente a: ${nombre || "Sin nombre"} (${correo})`, "ENVIO");
    SpreadsheetApp.flush();
  }

  registrarActividad_(`✅ Proceso de envío finalizado. Total de correos enviados: ${enviados}`, "FIN");
  SpreadsheetApp.getUi().alert(`✅ Correos enviados: ${enviados}`);
}



/***** CONFIG BÁSICA *****/
const SHEET_NAME = "Respuestas";                 // Hoja destino
const LABEL_PROCESADO = "FS/Procesado";          // Etiqueta Gmail para no reprocesar
const GMAIL_QUERY = 'subject:"NUEVO REGISTRO"';  // Ajusta si cambia el asunto
const NEWER_THAN = "newer_than:365d";            // Ventana de búsqueda

/***** IMPORTAR SOLO NOMBRE, CORREO, ESTADO *****/
function importarRegistrosDesdeGmail() {
  registrarActividad_("🔍 Iniciando búsqueda e importación de registros desde Gmail", "INICIO");

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

  // Encabezados exactos requeridos
  const headers = ["Nombre", "Correo", "Estado"];
  if (sh.getLastRow() === 0) sh.appendRow(headers);

  // índice de columnas
  const COL_NOMBRE = 1, COL_CORREO = 2, COL_ESTADO = 3;

  // Mapa de correos ya existentes para evitar duplicados
  const lastRow = sh.getLastRow();
  const existentes = new Set(
    lastRow > 1 ? sh.getRange(2, COL_CORREO, lastRow - 1, 1).getValues().flat().map(String) : []
  );

  const label = getOrCreateLabel_(LABEL_PROCESADO);
  const query = `${GMAIL_QUERY} -label:"${LABEL_PROCESADO}" ${NEWER_THAN}`;
  const threads = GmailApp.search(query, 0, 200);

  registrarActividad_(`📧 Encontrados ${threads.length} hilos de correo para procesar`, "INFO");

  const filas = [];
  for (const th of threads) {
    for (const msg of th.getMessages()) {
      const { nombre, correo } = parseNombreCorreo_(msg);
      if (!correo) continue;             // sin correo no registramos
      if (existentes.has(correo)) continue; // ya está

      filas.push([nombre || "", correo, "PENDIENTE"]);
      existentes.add(correo);
      registrarActividad_(`➕ Nuevo registro agregado: ${nombre || "Sin nombre"} (${correo})`, "REGISTRO");
    }
    th.addLabel(label); // marca el hilo como procesado
  }

  if (filas.length) {
    sh.getRange(sh.getLastRow() + 1, 1, filas.length, 3).setValues(filas);
  }

  registrarActividad_(`✅ Importación finalizada. Hilos revisados: ${threads.length}, Nuevos registros: ${filas.length}`, "FIN");
  SpreadsheetApp.getUi().alert(`✅ Importación lista.\nHilos revisados: ${threads.length}\nNuevos registros: ${filas.length}`);
}

/***** PARSER MUY SIMPLE (solo nombre y correo) *****/
function parseNombreCorreo_(msg) {
  // Preferimos texto plano; si viene vacío, convertimos HTML a texto
  let body = msg.getPlainBody() || stripHtml_(msg.getBody() || "");
  body = body.replace(/\r\n/g, "\n").replace(/\r/g, "\n");

  // Busca líneas típicas del ejemplo
  const rxNombre = /(?:^|\n)\s*(?:name|nombre)\s*:\s*(.+?)\s*(?:\n|$)/i;
  const rxCorreo = /(?:^|\n)\s*(?:email|correo)\s*:\s*([^\s]+@[^\s]+)\s*(?:\n|$)/i;

  const nombre = (body.match(rxNombre) || [])[1]?.trim();
  const correo = (body.match(rxCorreo) || [])[1]?.trim().toLowerCase();

  return { nombre, correo };
}

/***** HELPERS *****/
function getOrCreateLabel_(name) {
  let label = GmailApp.getUserLabelByName(name);
  if (!label) {
    const parts = name.split("/");
    let path = "";
    for (const p of parts) {
      path = path ? path + "/" + p : p;
      label = GmailApp.getUserLabelByName(path) || GmailApp.createLabel(path);
    }
    label = GmailApp.getUserLabelByName(name);
  }
  return label;
}

function stripHtml_(html) {
  return String(html)
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}

/***** REGISTRO DE ACTIVIDAD *****/
function registrarActividad_(mensaje, tipo = "INFO") {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let hoja = ss.getSheetByName("Registro de actividad");

    // Crear la hoja si no existe
    if (!hoja) {
      hoja = ss.insertSheet("Registro de actividad");
      hoja.appendRow(["Fecha y Hora", "Tipo", "Mensaje"]);
      hoja.getRange("A1:C1").setFontWeight("bold").setBackground("#1b5096").setFontColor("#ffffff");
      hoja.setFrozenRows(1);
    }

    const fechaHora = new Date();
    hoja.appendRow([fechaHora, tipo, mensaje]);
    SpreadsheetApp.flush();
  } catch (e) {
    console.error("Error al registrar actividad: " + e.toString());
  }
}
