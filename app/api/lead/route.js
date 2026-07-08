export async function POST(request) {
  const body = await request.json();
  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;

  if (!scriptUrl) {
    console.error("GOOGLE_SCRIPT_URL não configurada.");
    return Response.json({ ok: false, error: "missing_config" }, { status: 500 });
  }

  try {
    await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      redirect: "follow",
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Erro ao enviar para o Google Sheets:", err);
    return Response.json({ ok: false }, { status: 500 });
  }
}
