const { SlashCommandBuilder, EmbedBuilder } = require('vacua.js')

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Liste toutes les commandes disponibles'),

  async execute(interaction, client) {
    const embed = new EmbedBuilder()
      .setTitle('📖 Commandes disponibles')
      .setDescription('Voici toutes les commandes de ce bot.')
      .addField('🛠️ Utilitaires', '`/ping` `/info` `/help` `/say`', false)
      .addField('👤 Utilisateur', '`/user` `/avatar`', false)
      .addField('🎲 Fun', '`/coin` `/dice` `/8ball` `/poll`', false)
      .addField('🛡️ Modération', '`/ban` `/kick` `/mute` `/clear`', false)
      .addField('🎨 Embed', '`/embed` `/color`', false)
      .setColor('#5865F2')
      .setTimestamp()
    await interaction.reply({ embeds: [embed] })
  }
}
