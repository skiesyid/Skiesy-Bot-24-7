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

// 🤖 Login dengan token langsung (hardcode)
client.login('PASTE_TOKEN_DISCORD_DI_SINI');