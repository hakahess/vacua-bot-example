const { SlashCommandBuilder, EmbedBuilder } = require('vacua.js')

module.exports = {
  data: new SlashCommandBuilder()
    .setName('color')
    .setDescription('Affiche une couleur hexadécimale')
    .addStringOption(opt =>
      opt.setName('hex')
        .setDescription('Code couleur (ex: #FF5733 ou FF5733)')
        .setRequired(true)
    ),

  async execute(interaction) {
    let hex = interaction.options?.getString?.('hex') ?? ''
    if (!hex.startsWith('#')) hex = '#' + hex

    if (!/^#[0-9A-Fa-f]{6}$/.test(hex)) {
      return interaction.reply({ content: '❌ Code couleur invalide. Exemple : `#FF5733`', ephemeral: true })
    }

    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)

    const embed = new EmbedBuilder()
      .setTitle(`🎨 Couleur ${hex.toUpperCase()}`)
      .addField('HEX', hex.toUpperCase(), true)
      .addField('RGB', `rgb(${r}, ${g}, ${b})`, true)
      .setColor(hex)
      .setTimestamp()

    await interaction.reply({ embeds: [embed] })
  }
}
