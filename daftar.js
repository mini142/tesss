// Perantara: URL Apps Script dan SECRET tidak terlihat di browser
export async function onRequestPost({ request, env }) {
  const gagal = (error, status) => Response.json({ ok: false, error }, { status });
  try {
    const raw = await request.text();
    if (raw.length > 4.5e6) return gagal("File terlalu besar", 413);
    const data = JSON.parse(raw);
    if (data.website) return gagal("Ditolak", 400);
    const res = await fetch(env.SCRIPT_URL, {
      method: "POST",
      body: JSON.stringify({ ...data, secret: env.SECRET }),
    });
    return Response.json(await res.json());
  } catch {
    return gagal("Server sedang bermasalah", 500);
  }
}
