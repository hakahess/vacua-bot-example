const { SlashCommandBuilder, EmbedBuilder } = require('vacua.js')

module.exports = {
  data: new SlashCommandBuilder()
    .setName('embed')
    .setDescription('Crée un embed personnalisé')
    .addStringOption(opt =>
      opt.setName('titre')
        .setDescription('Titre de l\'embed')
        .setRequired(true)
    )
    .addStringOption(opt =>
      opt.setName('description')
        .setDescription('Description de l\'embed')
        .setRequired(false)
    )
    .addStringOption(opt =>
      opt.setName('couleur')
        .setDescription('Couleur hex (ex: #FF5733) — défaut : #7C3AED')
        .setRequired(false)
    ),

  async execute(interaction) {
    const titre       = interaction.options?.getString?.('titre')
    const description = interaction.options?.getString?.('description') ?? ''
    const couleur     = interaction.options?.getString?.('couleur') ?? '#7C3AED'

    const embed = new EmbedBuilder()
      .setTitle(titre)
      .setDescription(description)
      .setColor(couleur)
      .setTimestamp()

    await interaction.reply({ embeds: [embed] })
  }
}
