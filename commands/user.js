const { SlashCommandBuilder, EmbedBuilder } = require('vacua.js')

module.exports = {
  data: new SlashCommandBuilder()
    .setName('user')
    .setDescription('Affiche les infos d\'un utilisateur')
    .addUserOption(opt =>
      opt.setName('cible')
        .setDescription('L\'utilisateur à inspecter (toi par défaut)')
        .setRequired(false)
    ),

  async execute(interaction) {
    const target = interaction.options?.getUser?.('cible') ?? interaction.member?.user
    const member = interaction.member

    const embed = new EmbedBuilder()
      .setTitle(`👤 ${target?.username ?? target?.name ?? 'Utilisateur'}`)
      .addField('🆔 ID', target?.id ?? '?', true)
      .addField('📛 Pseudo', member?.nickname ?? target?.username ?? '?', true)
      .addField('📅 Rejoint le', member?.joinedAt
        ? new Date(member.joinedAt).toLocaleDateString('fr-FR')
        : '?', true)
      .addField('🎭 Rôles', member?.roles?.length
        ? member.roles.map(r => r.name).join(', ')
        : 'Aucun', false)
      .setColor('#57F287')
      .setTimestamp()

    if (target?.avatar) embed.setThumbnail(target.avatar)

    await interaction.reply({ embeds: [embed] })
  }
}
