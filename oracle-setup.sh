#!/bin/bash
# SKIESY Bot - Oracle Cloud Auto-Setup Script
# Run this on the VM after SSH connection
# Usage: bash setup.sh

echo "🤖 SKIESY Bot - Oracle Cloud Setup Script"
echo "=========================================="

# Check if running as regular user (not root)
if [ "$EUID" -eq 0 ]; then 
   echo "❌ Please do NOT run as sudo/root"
   exit 1
fi

echo "📦 Step 1: Update system..."
sudo apt update && sudo apt upgrade -y

echo "📦 Step 2: Install Node.js..."
curl -sL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

echo "📦 Step 3: Install PM2..."
sudo npm install -g pm2

echo "✅ Verification..."
echo "Node version: $(node -v)"
echo "NPM version: $(npm -v)"
echo "PM2 version: $(pm2 -v)"

echo ""
echo "📝 Next steps:"
echo "1. Upload your bot files:"
echo "   - index.js"
echo "   - package.json"
echo "   - keep-alive.js"
echo "   - .env (with your token)"
echo ""
echo "2. Navigate to bot folder and run:"
echo "   cd ~/SKIESY-Bot  # or wherever your files are"
echo "   npm install"
echo "   node index.js    # Test run first"
echo ""
echo "3. Setup PM2:"
echo "   pm2 start index.js --name 'SKIESY-Bot'"
echo "   pm2 startup"
echo "   pm2 save"
echo ""
echo "✅ Setup complete!"
