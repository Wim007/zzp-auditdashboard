import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

// Placeholder-weergave voor geüploade documenten totdat een echte documentopslag
// (bijv. S3/Blob met signed URLs) is gekoppeld aan bestandsverwijzing.
export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Niet ingelogd' }, { status: 401 })

  const html = `<!doctype html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Document ${params.id}</title></head>
<body style="font-family: -apple-system, Segoe UI, Roboto, sans-serif; max-width: 640px; margin: 40px auto; color:#111827; padding:0 20px;">
  <div style="border:1px solid #e5e7eb; border-radius:12px; overflow:hidden;">
    <div style="background:#0f766e; color:#fff; padding:16px 20px;">
      <div style="font-size:13px; opacity:.85;">SamenOntzorgen, Veiligheidsdashboard</div>
      <div style="font-size:18px; font-weight:600;">Testdocument</div>
    </div>
    <div style="padding:20px;">
      <p style="font-size:14px; color:#374151;">Dit is een voorbeelddocument voor demonstratiedoeleinden (referentie ${params.id}). In de productieversie toont deze pagina het echte geüploade document via beveiligde documentopslag.</p>
      <table style="width:100%; font-size:14px; border-collapse:collapse; margin-top:12px;">
        <tr><td style="padding:6px 0; color:#6b7280;">Referentie</td><td style="padding:6px 0; font-weight:500;">${params.id}</td></tr>
        <tr><td style="padding:6px 0; color:#6b7280;">Type</td><td style="padding:6px 0; font-weight:500;">Voorbeeld, demo</td></tr>
        <tr><td style="padding:6px 0; color:#6b7280;">Status</td><td style="padding:6px 0; font-weight:500; color:#15803d;">Gecontroleerd</td></tr>
      </table>
      <p style="font-size:12px; color:#9ca3af; margin-top:16px;">De externe controles zoals KVK en het BIG-register blijven in het dossier beschikbaar via de knop Controleer extern.</p>
    </div>
  </div>
</body></html>`

  return new NextResponse(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
}
