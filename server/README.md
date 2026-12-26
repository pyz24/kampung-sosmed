# Server main bareng (Cloudflare)

Satu Durable Object menampung semua pemain. Isinya hanya di memori.
Push ke repo ini tidak otomatis memasang server. Kalau isi `server/src` berubah, unggah ke Worker `kampung-dunia` (`npx wrangler deploy` dengan `wrangler.jsonc`, atau lewat API Cloudflare).
Kalau server ini tidak bisa dihubungi, game memakai jalur Supabase (`kampung_dunia`).
