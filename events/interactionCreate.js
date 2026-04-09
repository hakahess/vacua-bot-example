module.exports = {
  name: 'interactionCreate',
  async execute(interaction, client) {
    if (!interaction.isCommand?.()) return

    const command = client.commands.get(interaction.commandName)
    if (!command) return

    try {
      await command.execute(interaction, client)
    } catch (err) {
      console.error(`❌ Erreur [${interaction.commandName}] :`, err?.message ?? err)
      const msg = { content: '❌ Une erreur est survenue.', ephemeral: true }
      if (interaction.replied) {
        await interaction.followUp(msg).catch(() => {})
      } else {
        await interaction.reply(msg).catch(() => {})
      }
    }
  }
}
