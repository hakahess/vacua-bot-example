const { SlashCommandBuilder, EmbedBuilder } = require('vacua.js')

module.exports = {
  data: new SlashCommandBuilder()
    .setName('avatar')
    .setDescription('Affiche l\'avatar d\'un utilisateur')
    .addUserOption(opt =>
      opt.setName('cible')
        .setDescription('L\'utilisateur (toi par défaut)')
        .setRequired(false)
    ),

  async execute(interaction) {
    const target = interaction.options?.getUser?.('cible') ?? interaction.member?.user

    const embed = new EmbedBuilder()
      .setTitle(`🖼️ Avatar de ${target?.username ?? target?.name ?? 'Utilisateur'}`)
      .setDescription(target?.avatar
        ? `[Lien direct](${target.avatar})`
        : 'Aucun avatar personnalisé.')
      .setColor('#A78BFA')
      .setTimestamp()

    if (target?.avatar) embed.setImage(target.avatar)

    await interaction.reply({ embeds: [embed] })
  }
}
