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

// 🔁 Auto reconnect kalau ke-disconnect
client.on('voiceStateUpdate', (oldState, newState) => {
  // Hanya check untuk bot sendiri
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

// 🔐 Error handler
client.on('error', error => {
  console.error('❌ Client error:', error);
});

process.on('unhandledRejection', error => {
  console.error('❌ Unhandled rejection:', error);
});

// 🤖 Login dengan token dari .env
if (!process.env.DISCORD_TOKEN) {
  console.error('❌ DISCORD_TOKEN tidak ditemukan di .env file!');
  process.exit(1);
}

client.login(process.env.DISCORD_TOKEN);
