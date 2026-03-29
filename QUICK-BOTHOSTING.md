# Bot-Hosting.net - Quick Deploy Guide

## 🚀 5 Menit Setup

### 1️⃣ Prepare Files
```
SKIESY-Bot/
├── index-bothosting.js  ← rename jadi index.js saat upload
├── package.json
└── .env.example
```

### 2️⃣ Create Account
- Buka https://bot-hosting.net/panel
- Sign up dengan Discord

### 3️⃣ Create Project
- Klik "New Project"
- Nama: SKIESY-Bot
- Paste Discord bot token

### 4️⃣ Upload Files
- Upload `index-bothosting.js` (rename to `index.js`)
- Upload `package.json`

### 5️⃣ Set Environment Variable
- Environment → Add Variable
- Name: `DISCORD_TOKEN`
- Value: `YOUR_BOT_TOKEN`

### 6️⃣ Start Bot
- Klik "Start" atau "Deploy"
- Tunggu... Bot online! ✅

---

## 📁 File Structure untuk Bot-Hosting.net

```
Project Files:
├── index.js              (dari index-bothosting.js, sudah simplified)
├── package.json
└── .env (via Environment Variables di panel)
```

**TIDAK perlu upload:**
- `.env` file (gunakan dashboard)
- `keep-alive.js` (Bot-Hosting.net manage uptime)
- `.gitignore`
- node_modules/

---

## 🔑 Important Notes

1. **Token Management**
   - JANGAN hardcode token di index.js
   - Gunakan Environment Variables di panel
   - Aman & best practice

2. **Restart Bot**
   - Kalau error, ada tombol "Restart" di dashboard
   - Logs tersedia real-time

3. **Update Code**
   - Edit di File Manager → Save → Auto restart
   - Atau push ke GitHub (kalau setup Git integration)

---

## ✅ Verification Checklist

- [ ] Bot appears online di Discord server
- [ ] Bot join voice channel (check logs)
- [ ] Logs show: `✅ Bot online: SKIESY#6873`
- [ ] Logs show: `🎤 Stay di VC: ✧━━━✧ PILLOWTALK ✧━━━✧`

---

## 📖 Full Guide

Lihat `BOT-HOSTING-SETUP.md` untuk detail lengkap & troubleshooting.

---

**Done!** Bot siap 24/7 🎉
