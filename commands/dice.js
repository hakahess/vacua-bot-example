const { SlashCommandBuilder } = require('vacua.js')

module.exports = {
  data: new SlashCommandBuilder()
    .setName('dice')
    .setDescription('Lance un ou plusieurs dés')
    .addIntegerOption(opt =>
      opt.setName('faces')
        .setDescription('Nombre de faces (défaut : 6)')
        .setRequired(false)
        .setMinValue(2)
        .setMaxValue(100)
    )
    .addIntegerOption(opt =>
      opt.setName('nombre')
        .setDescription('Nombre de dés (défaut : 1)')
        .setRequired(false)
        .setMinValue(1)
        .setMaxValue(10)
    ),

  async execute(interaction) {
    const faces  = interaction.options?.getInteger?.('faces')  ?? 6
    const nombre = interaction.options?.getInteger?.('nombre') ?? 1

    const rolls = Array.from({ length: nombre }, () => Math.floor(Math.random() * faces) + 1)
    const total = rolls.reduce((a, b) => a + b, 0)

    const detail = rolls.length > 1 ? `\nDétail : ${rolls.join(', ')}` : ''
    await interaction.reply(`🎲 **${total}** (d${faces} × ${nombre})${detail}`)
  }
}
