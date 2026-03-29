# Oracle Cloud Free Tier - SKIESY Bot Setup Guide

## 📋 Persiapan

**Requirements:**
- Account Oracle Cloud (gratis)
- Bot files (index.js, package.json, keep-alive.js)
- Discord bot token
- Basic SSH knowledge (ls, cd, nano, etc)

---

## ✅ Step 1: Buat Oracle Cloud Account

1. Buka [Oracle Cloud Free Tier](https://www.oracle.com/cloud/free/)
2. Klik "Start for free"
3. Sign up dengan email
4. Verify email Anda
5. Login ke Oracle Cloud Console

---

## 🖥️ Step 2: Create VM Instance

1. **Navigate to Compute**
   - Di dashboard, pilih "Compute" → "Instances"

2. **Create Instance**
   - Klik "Create Instance"
   - Isi form:

```
Name: SKIESY-Bot
Image: Ubuntu 22.04 LTS (free tier eligible)
Shape: Ampere (ARM) - A1 Compute (free tier)
  → Always Free eligible: Yes
OCPU: 4
Memory: 24 GB
```

3. **Network Settings**
   - Pilih existing VCN atau buat baru
   - Subnet: Default OK
   - Assign Public IPv4 Address: YES (penting!)

4. **SSH Key**
   - Generate SSH key pair (penting!)
   - Save private key file (.key) ke komputer
   - **JANGAN HILANGKAN FILE INI!**

5. Klik "Create"
   - Tunggu (1-2 menit) sampai status "RUNNING"

---

## 🔐 Step 3: Setup Security Rules

1. Di Instance details, cari "Primary VNIC"
2. Klik "Network Security Groups"
3. Edit Ingress Rules:

```
Protocol: TCP
Source: 0.0.0.0/0
Destination Port: 22 (SSH)
Description: SSH Access
```

```
Protocol: TCP
Source: 0.0.0.0/0
Destination Port: 3000 (Bot Server)
Description: Bot Keep-Alive
```

---

## 🚀 Step 4: Connect via SSH

### Windows (PowerShell):
```powershell
# Navigate ke folder tempat private key disimpan
cd C:\Users\YourName\Downloads

# Set permission untuk private key
icacls "your-key.key" /inheritance:r

# SSH ke instance
ssh -i "your-key.key" ubuntu@YOUR-INSTANCE-IP
```

### Mac/Linux:
```bash
chmod 600 your-key.key
ssh -i your-key.key ubuntu@YOUR-INSTANCE-IP
```

Ganti `YOUR-INSTANCE-IP` dengan IP publik instance Anda (lihat di Oracle Console)

---

## 📦 Step 5: Install Dependencies di VM

Setelah connected via SSH, jalankan:

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js & npm
curl -sL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node -v
npm -v

# Install PM2 (process manager)
sudo npm install -g pm2
```

---

## 📁 Step 6: Upload Bot Files

### Opsi 1: Clone dari Git
```bash
# Install git
sudo apt install -y git

# Clone repository (ganti dengan URL repo Anda)
git clone https://github.com/YOUR-USERNAME/SKIESY-Bot.git
cd SKIESY-Bot
```

### Opsi 2: Upload via SCP
Terminal baru di laptop (jangan tutup SSH connection):
```bash
scp -i "your-key.key" index.js ubuntu@YOUR-INSTANCE-IP:/home/ubuntu/
scp -i "your-key.key" package.json ubuntu@YOUR-INSTANCE-IP:/home/ubuntu/
scp -i "your-key.key" keep-alive.js ubuntu@YOUR-INSTANCE-IP:/home/ubuntu/
scp -i "your-key.key" .env ubuntu@YOUR-INSTANCE-IP:/home/ubuntu/
```

### Opsi 3: Copy-Paste Manual
Di SSH terminal:
```bash
# Create files manually
nano index.js
# Paste content, Ctrl+X → Y → Enter

nano package.json
# Paste content, Ctrl+X → Y → Enter

nano keep-alive.js
# Paste content, Ctrl+X → Y → Enter

nano .env
# Paste: DISCORD_TOKEN=YOUR_TOKEN_HERE
# Ctrl+X → Y → Enter
```

---

## 🎯 Step 7: Install & Run Bot

Di SSH terminal:
```bash
# Navigate ke bot folder
cd ~  # atau cd SKIESY-Bot kalau clone dari git

# Install dependencies
npm install

# Test run
node index.js
```

Kalau output:
```
✅ Bot online: SKIESY#6873
🎤 Stay di VC: ✧━━━✧ PILLOWTALK ✧━━━✧
```

Maka bot sudah berjalan! ✅

---

## 🔄 Step 8: Setup PM2 (Auto-Restart & Persistent)

```bash
# Start bot dengan PM2
pm2 start index.js --name "SKIESY-Bot"

# Konfigurasi startup
pm2 startup
# Copy-paste command yang muncul, jalankan dengan sudo

# Save PM2 config
pm2 save

# Verify
pm2 status
pm2 logs
```

Sekarang bot akan:
- ✅ Auto-restart kalau crash
- ✅ Jalan otomatis saat VM restart
- ✅ 24/7 online

---

## 🔌 Step 9: Test Keep-Alive Endpoint

Dari browser laptop, buka:
```
http://YOUR-INSTANCE-IP:3000/health
```

Response:
```json
{
  "status": "ok",
  "timestamp": "2026-03-20T..."
}
```

Kalau berhasil, bot siap 24/7! 🎉

---

## 📊 Monitoring & Logs

```bash
# Lihat logs real-time
pm2 logs SKIESY-Bot

# Lihat status semua process
pm2 status

# Restart bot
pm2 restart SKIESY-Bot

# Stop bot
pm2 stop SKIESY-Bot

# Start bot
pm2 start SKIESY-Bot
```

---

## 🛑 Troubleshooting

**Bot tidak jalan**
```bash
pm2 logs SKIESY-Bot
# Lihat error message
```

**Port 3000 tidak accessible**
- Check security rules di Oracle Console (port 3000 sudah dibuka?)
- Check firewall VM: `sudo ufw status`

**SSH connection timeout**
- Check security rules (port 22 sudah dibuka?)
- Verify instance status = RUNNING

**npm install error**
```bash
sudo apt install -y build-essential python3
npm install --unsafe-perm
```

---

## 💰 Cost

- ✅ **FREE selamanya!**
- VM: 4 OCPU, 24GB RAM
- Storage: 200GB
- Public IP: 1
- Bandwidth: Cukup untuk bot

Asal tidak exceed free tier limit, tidak ada biaya.

---

## 🎊 Selesai!

Bot Anda sekarang:
- ✅ 24/7 online
- ✅ Gratis selamanya (truly free!)
- ✅ Auto-restart otomatis
- ✅ Persistent storage

Enjoy! 🚀
