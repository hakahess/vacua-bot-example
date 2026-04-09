const { SlashCommandBuilder, EmbedBuilder } = require('vacua.js')

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mute')
    .setDescription('Rend muet un membre')
    .addUserOption(opt =>
      opt.setName('membre')
        .setDescription('Le membre à muter')
        .setRequired(true)
    )
    .addIntegerOption(opt =>
      opt.setName('duree')
        .setDescription('Durée en minutes (défaut : 10)')
        .setRequired(false)
        .setMinValue(1)
        .setMaxValue(1440)
    )
    .addStringOption(opt =>
      opt.setName('raison')
        .setDescription('Raison du mute')
        .setRequired(false)
    ),

  async execute(interaction) {
    const memberRoles = interaction.member?.roles ?? []
    const hasPermission = memberRoles.some(r =>
      r.name?.toLowerCase() === 'admin' ||
      r.name?.toLowerCase() === 'modérateur'
    )

    if (!hasPermission) {
      return interaction.reply({ content: '❌ Tu n\'as pas la permission de muter.', ephemeral: true })
    }

    const target = interaction.options?.getUser?.('membre')
    const duree  = interaction.options?.getInteger?.('duree') ?? 10
    const raison = interaction.options?.getString?.('raison') ?? 'Aucune raison fournie'

    if (!target) return interaction.reply({ content: '❌ Membre introuvable.', ephemeral: true })

    const embed = new EmbedBuilder()
      .setTitle('🔇 Membre muté')
      .addField('Utilisateur', target.username ?? target.name ?? target.id, true)
      .addField('Durée', `${duree} minute(s)`, true)
      .addField('Modérateur', interaction.member?.user?.username ?? '?', true)
      .addField('Raison', raison, false)
      .setColor('#EB459E')
      .setTimestamp()

    await interaction.reply({ embeds: [embed] })
  }
}
