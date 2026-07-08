// COMO USAR:
// 1. Abra o Google Sheets onde os leads serão salvos.
// 2. Vá em Extensões > Apps Script.
// 3. Apague o conteúdo padrão e cole todo este arquivo.
// 4. Clique em Implantar > Nova implantação > tipo "App da Web".
//    - Executar como: Eu (sua conta)
//    - Quem tem acesso: Qualquer pessoa
// 5. Copie a URL gerada e cole na variável GOOGLE_SCRIPT_URL do Vercel.

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);

  // Cria o cabeçalho automaticamente se a planilha estiver vazia
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "timestamp",
      "nome",
      "whatsapp",
      "status",
      "resultado",
      "respostas",
      "utm_source",
      "utm_campaign",
      "utm_medium",
    ]);
  }

  sheet.appendRow([
    new Date(),
    data.name || "",
    data.whatsapp || "",
    data.status || "",
    data.resultado || "",
    data.respostas || "",
    data.utm_source || "",
    data.utm_campaign || "",
    data.utm_medium || "",
  ]);

  return ContentService.createTextOutput(
    JSON.stringify({ ok: true })
  ).setMimeType(ContentService.MimeType.JSON);
}
