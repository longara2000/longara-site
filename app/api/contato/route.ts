import { NextResponse } from "next/server";

export const runtime = "edge";

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const nome = String(form.get("nome") || "");
    const email = String(form.get("email") || "");
    const telefone = String(form.get("telefone") || "");
    const assunto = String(form.get("assunto") || "");
    const mensagem = String(form.get("mensagem") || "");

    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const RESEND_FROM = process.env.RESEND_FROM || "contato@longara.adv.br";
    const RESEND_TO = process.env.RESEND_TO || "guilherme.longara@gmail.com";

    if (!RESEND_API_KEY) {
      return NextResponse.json({ ok: false, message: "RESEND_API_KEY ausente" }, { status: 500 });
    }

    // Envio via Resend API (fetch)
    const subject = `Novo contato do site – ${assunto || "Sem assunto"}`;
    const html = `
      <h2>Novo contato do site</h2>
      <p><strong>Nome:</strong> ${nome}</p>
      <p><strong>E-mail:</strong> ${email}</p>
      <p><strong>Telefone:</strong> ${telefone}</p>
      <p><strong>Assunto:</strong> ${assunto}</p>
      <p><strong>Mensagem:</strong><br/>${mensagem.replace(/\n/g, "<br/>")}</p>
    `;

    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: RESEND_FROM,
        to: [RESEND_TO],
        subject,
        html
      })
    });

    if (!r.ok) {
      const txt = await r.text();
      return NextResponse.json({ ok: false, error: txt }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ ok: false, message: e?.message || "Erro" }, { status: 500 });
  }
}
