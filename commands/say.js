const { SlashCommandBuilder } = require('vacua.js')

module.exports = {
  data: new SlashCommandBuilder()
    .setName('say')
    .setDescription('Fait parler le bot')
    .addStringOption(opt =>
      opt.setName('message')
        .setDescription('Le message à envoyer')
        .setRequired(true)
    ),

  async execute(interaction) {
    const message = interaction.options?.getString?.('message')
    if (!message) return interaction.reply({ content: 'Message vide.', ephemeral: true })
    await interaction.reply(message)
  }
}
