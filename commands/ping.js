const { SlashCommandBuilder } = require('vacua.js')

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Affiche la latence du bot'),

  async execute(interaction) {
    const latency = Date.now() - interaction.createdAt.getTime()
    await interaction.reply(`🏓 **Pong!** Latence : \`${latency}ms\``)
  }
}
