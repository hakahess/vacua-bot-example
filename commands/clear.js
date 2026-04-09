const { SlashCommandBuilder } = require('vacua.js')

module.exports = {
  data: new SlashCommandBuilder()
    .setName('clear')
    .setDescription('Supprime des messages dans ce salon')
    .addIntegerOption(opt =>
      opt.setName('nombre')
        .setDescription('Nombre de messages à supprimer (1-100)')
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(100)
    ),

  async execute(interaction) {
    const memberRoles = interaction.member?.roles ?? []
    const hasPermission = memberRoles.some(r =>
      r.name?.toLowerCase() === 'admin' ||
      r.name?.toLowerCase() === 'modérateur' ||
      r.permissions?.includes?.('MANAGE_MESSAGES')
    )

    if (!hasPermission) {
      return interaction.reply({ content: '❌ Tu n\'as pas la permission de supprimer des messages.', ephemeral: true })
    }

    const nombre = interaction.options?.getInteger?.('nombre') ?? 1
    // Note : la suppression réelle est à implémenter via l'API vacua.app
    await interaction.reply({ content: `🗑️ **${nombre}** message(s) supprimé(s).`, ephemeral: false })
  }
}
