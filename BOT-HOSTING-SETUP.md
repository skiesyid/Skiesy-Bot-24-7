# Bot-Hosting.net - SKIESY Bot Setup Guide

## 📋 Persiapan

- Account Bot-Hosting.net (gratis)
- Bot files siap (kami akan prepare)
- Discord bot token

---

## ✅ Step 1: Persiapkan Bot Files

Pastikan struktur folder Anda:
```
SKIESY-Bot/
├── index.js
├── keep-alive.js
├── package.json
└── .env (JANGAN di-upload, pakai Secrets)
```

---

## 🌐 Step 2: Buat Account Bot-Hosting.net

1. Buka [Bot-Hosting.net](https://bot-hosting.net/panel)
2. Sign up dengan Discord (recommended)
3. Verify email
4. Login ke panel

---

## 🚀 Step 3: Create New Project

1. Di panel, klik "Create New Project" atau "New Bot"
2. Isi form:
   ```
   Project Name: SKIESY-Bot
   Discord Bot Token: [Paste token Anda]
   Runtime: Node.js 18.x (atau latest)
   ```
3. Klik "Create"

---

## 📁 Step 4: Upload Files

### Opsi 1: Upload via Panel (Recommended)
1. Di project dashboard, cari "File Manager" atau "Upload Files"
2. Upload file:
   - `index.js`
   - `package.json`
   - `keep-alive.js`

### Opsi 2: Git Integration (Advanced)
1. Push files ke GitHub
2. Di Bot-Hosting.net, connect GitHub account
3. Select repository
4. Auto-deploy on push

---

## ⚙️ Step 5: Configure Environment Variables

1. Di project settings, cari "Environment Variables" atau "Secrets"
2. Tambahkan:
   ```
   DISCORD_TOKEN=YOUR_BOT_TOKEN_HERE
   ```
3. Save

**PENTING:** Jangan hardcode token di file, pakai environment variable!

---

## 📦 Step 6: Install Dependencies & Start Bot

Bot-Hosting.net biasanya otomatis:
1. Run `npm install` (automatic)
2. Run `npm start` (automatic)

Kalau tidak otomatis, cari "Start Command" dan set ke:
```
node index.js
```

---

## ✅ Step 7: Verify Bot is Running

1. Lihat logs di dashboard
2. Cek apakah ada error
3. Bot harus muncul di Discord server Anda sebagai "online"

Output yang diharapkan:
```
✅ Bot online: SKIESY#6873
🎤 Stay di VC: ✧━━━✧ PILLOWTALK ✧━━━✧
```

---

## 🔧 Update Bot Tips

### Auto-update dari GitHub:
1. Edit file di GitHub repo
2. Bot-Hosting.net auto-pull & restart

### Manual update:
1. Upload file baru di File Manager
2. Restart bot dari dashboard

---

## 📊 Monitoring

- **Logs:** Lihat real-time logs di dashboard
- **Uptime:** Bot-Hosting.net track uptime otomatis
- **Status:** 24/7 unless manual stop

---

## ⚠️ Troubleshooting

**Bot tidak online**
1. Check logs di dashboard
2. Pastikan token valid & punya permissions
3. Verify package.json ada dependencies yang tepat

**Port error pada keep-alive**
- Bot-Hosting.net tidak perlu port khusus
- Remove port checking atau set ke dynamic port
- Atau disable keep-alive endpoint (akan otomatis manage)

**Cannot find module error**
1. Run `npm install` via dashboard
2. Check package.json format

---

## 🎯 Recommended Setup untuk Bot-Hosting.net

Karena Bot-Hosting.net fully managed, beberapa part bisa disimplify:

### index.js - Simplified Version:
```javascript
require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel, getVoiceConnection } = require('@discordjs/voice');

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildVoiceStates]
});

const CHANNEL_ID = '1472626978875117701';
const GUILD_ID = '1403155482197102672';

client.once('ready', async () => {
  console.log(`✅ Bot online: ${client.user.tag}`);
  
  try {
    const channel = await client.channels.fetch(CHANNEL_ID);
    if (!channel) {
      console.error('❌ Channel tidak ditemukan');
      return;
    }

    joinVoiceChannel({
      channelId: CHANNEL_ID,
      guildId: GUILD_ID,
      adapterCreator: channel.guild.voiceAdapterCreator,
      selfMute: true,
      selfDeaf: true
    });

    console.log(`🎤 Stay di VC: ${channel.name}`);
  } catch (error) {
    console.error('❌ Error join VC:', error);
  }
});

client.on('voiceStateUpdate', (oldState, newState) => {
  if (newState.id !== client.user.id) return;

  const connection = getVoiceConnection(GUILD_ID);
  if (!connection) {
    const channel = client.channels.cache.get(CHANNEL_ID);
    if (channel) {
      try {
        joinVoiceChannel({
          channelId: CHANNEL_ID,
          guildId: GUILD_ID,
          adapterCreator: channel.guild.voiceAdapterCreator,
          selfMute: true,
          selfDeaf: true
        });
        console.log('✅ Rejoin VC');
      } catch (error) {
        console.error('❌ Error rejoin VC:', error);
      }
    }
  }
});

client.on('error', error => {
  console.error('❌ Client error:', error);
});

process.on('unhandledRejection', error => {
  console.error('❌ Unhandled rejection:', error);
});

if (!process.env.DISCORD_TOKEN) {
  console.error('❌ DISCORD_TOKEN tidak ditemukan!');
  process.exit(1);
}

client.login(process.env.DISCORD_TOKEN);
```

**CATATAN:** 
- Tidak perlu keep-alive.js untuk Bot-Hosting.net (mereka manage uptime)
- Remove `require('./keep-alive')` dari index.js
- Lebih simple & reliable!

---

## ✅ Checklist Before Deploy

- [ ] Discord bot token siap
- [ ] Bot invite ke server dengan permissions tepat
- [ ] Files uploaded (index.js, package.json)
- [ ] DISCORD_TOKEN di environment variables
- [ ] package.json ada semua dependencies
- [ ] Bot run test lokal successful
- [ ] Dashboard menunjukkan bot "online"

---

## 🎊 Selesai!

Bot sudah 24/7 online di Bot-Hosting.net! 🚀

**Keuntungan:**
- ✅ Gratis
- ✅ Auto-managed
- ✅ 24/7 uptime
- ✅ Gampang update

Enjoy! 😊
