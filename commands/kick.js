const { SlashCommandBuilder, EmbedBuilder } = require('vacua.js')

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Expulse un membre du serveur')
    .addUserOption(opt =>
      opt.setName('membre')
        .setDescription('Le membre à expulser')
        .setRequired(true)
    )
    .addStringOption(opt =>
      opt.setName('raison')
        .setDescription('Raison du kick')
        .setRequired(false)
    ),

  async execute(interaction) {
    const memberRoles = interaction.member?.roles ?? []
    const hasPermission = memberRoles.some(r =>
      r.name?.toLowerCase() === 'admin' ||
      r.name?.toLowerCase() === 'modérateur' ||
      r.permissions?.includes?.('KICK_MEMBERS')
    )

    if (!hasPermission) {
      return interaction.reply({ content: '❌ Tu n\'as pas la permission d\'expulser.', ephemeral: true })
    }

    const target = interaction.options?.getUser?.('membre')
    const raison = interaction.options?.getString?.('raison') ?? 'Aucune raison fournie'

    if (!target) return interaction.reply({ content: '❌ Membre introuvable.', ephemeral: true })

    const embed = new EmbedBuilder()
      .setTitle('👢 Membre expulsé')
      .addField('Utilisateur', target.username ?? target.name ?? target.id, true)
      .addField('Modérateur', interaction.member?.user?.username ?? '?', true)
      .addField('Raison', raison, false)
      .setColor('#FEE75C')
      .setTimestamp()

    await interaction.reply({ embeds: [embed] })
  }
}
