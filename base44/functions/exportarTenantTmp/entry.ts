import { createClientFromRequest } from 'npm:@base44/sdk@0.8.6';

// TEMPORÁRIA guardada por token — exporta dados do app (service role) para migração. Remover após uso.
const TOKEN = "exp-proo-9Zk";

Deno.serve(async (req) => {
  try {
    if (req.method !== 'POST') return Response.json({ error: 'POST only' }, { status: 405 });
    const b = await req.json();
    if (b.token !== TOKEN) return Response.json({ error: 'forbidden' }, { status: 403 });
    const base44 = createClientFromRequest(req);
    const svc = base44.asServiceRole.entities;
    const E = svc[b.entity];
    if (!E) return Response.json({ error: 'entidade inválida' }, { status: 400 });
    const skip = b.skip || 0;
    const limit = b.limit || 500;
    const lote = await E.list('-created_date', limit, skip);
    return Response.json({ ok: true, count: (lote || []).length, records: lote || [] });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
});
