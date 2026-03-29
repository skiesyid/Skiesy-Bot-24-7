# SKIESY Discord Bot - Replit Setup Guide

## 📋 Langkah Setup di Replit

### 1. Buat Project di Replit
- Buka [Replit.com](https://replit.com)
- Click "Create Repl" → Pilih "Node.js"
- Nama project: `SKIESY-Bot`

### 2. Upload Files
Copy-paste file berikut ke Replit:
- `index.js` - Main bot code
- `package.json` - Dependencies
- `keep-alive.js` - Auto-ping script (sudah disediakan)

### 3. Setup .env File
Di Replit, klik "Secrets" (icon gembok) dan tambahkan:
```
DISCORD_TOKEN=YOUR_BOT_TOKEN_HERE
```

### 4. Jalankan Bot
```bash
npm install
npm start
# atau
node index.js
```

Bot akan menjalankan web server di `https://REPLIT_USERNAME.replit.dev`

---

## 🔄 Setup Auto-Ping (24/7 Keep-Alive)

### Opsi 1: Pakai Uptime Robot (Gratis & Gampang)
1. Buka [Uptime Robot](https://uptimerobot.com)
2. Login / Daftar (gratis)
3. Klik "Add Monitor" → "HTTP(s)"
4. URL: `https://YOUR-REPLIT-NAME.replit.dev/health`
5. Check Interval: 5 menit (minimum)
6. Klik "Create Monitor"

✅ Uptime Robot akan ping bot Anda setiap 5 menit → Bot tidak akan tidur!

### Opsi 2: Pakai Replit Deployment (Berbayar)
- Upgrade ke Replit Pro (~$7/bulan)
- Bot akan selalu running

### Opsi 3: Pakai Bot PM2 (Advanced)
```bash
npm install pm2 -g
pm2 start index.js
```

---

## 📊 Monitoring

Kunjungi endpoint ini untuk cek status bot:
- `https://YOUR-REPLIT-NAME.replit.dev/` → Response: "✅ Bot masih aktif!"
- `https://YOUR-REPLIT-NAME.replit.dev/health` → JSON status

---

## ⚠️ Penting
1. **JANGAN** commit `.env` ke Git
2. Gunakan Secrets di Replit untuk token
3. Pastikan `.gitignore` sudah ada
4.Monitoring dengan Uptime Robot agar bot tidak sleep

---

## 🐛 Troubleshooting

**Bot offline after 1 jam?**
→ Setup Uptime Robot ping

**Port error?**
→ Replit otomatis assign port, gunakan `process.env.PORT || 3000`

**Token invalid?**
→ Regenerate token di Discord Developer Portal

---

Selamat! Bot siap 24/7! 🚀
