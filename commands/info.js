const { SlashCommandBuilder, EmbedBuilder } = require('vacua.js')

module.exports = {
  data: new SlashCommandBuilder()
    .setName('info')
    .setDescription('Affiche les informations du serveur'),

  async execute(interaction, client) {
    const guild = client.guilds.get(interaction.guildId)
    const embed = new EmbedBuilder()
      .setTitle(`🏠 ${guild?.name ?? 'Serveur'}`)
      .setDescription('Informations sur ce serveur.')
      .addField('👥 Membres', String(guild?.memberCount ?? '?'), true)
      .addField('🆔 ID', interaction.guildId ?? '?', true)
      .addField('📅 Créé le', guild?.createdAt
        ? new Date(guild.createdAt).toLocaleDateString('fr-FR')
        : '?', true)
      .setColor('#5865F2')
      .setTimestamp()
    await interaction.reply({ embeds: [embed] })
  }
}
