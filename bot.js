const { text } = require('body-parser');
const { Events } = require('discord.js');
const { Client, Intents } = require('discord.js');
const { SlashCommandBuilder } = require('discord.js');
const TOKEN = 'YOUR_BOT_TOKEN_HERE';

const client = new Client({ intents: [Intents.FLAGS.GUILDS, Intents.FLAGS.GUILD_MESSAGES] });

client.once('ready', () => {
    console.log('elindult cset' + client.user.tag);    
})


module.exports = {
  data: new SlashCommandBuilder()
    .setName('say')
    .setDescription('Make the bot say something')
    .addStringOption(option =>
      option
        .setName('message')
        .setDescription('What should I say?')
        .setRequired(true)
    ),

  async execute(interaction) {
    const message = interaction.options.getString('message');
    await interaction.reply({ content: message });
  },
};



client.login(TOKEN);
