# Server main bareng (Cloudflare)

Satu Durable Object menampung semua pemain. Isinya hanya di memori.
Dipasang otomatis dari repo ini lewat Workers Builds. Setelannya di `wrangler.jsonc`, perintahnya `npx wrangler deploy`.
Kalau server ini tidak bisa dihubungi, game memakai jalur Supabase (`kampung_dunia`).
