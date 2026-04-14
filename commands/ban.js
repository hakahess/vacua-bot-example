const { SlashCommandBuilder, EmbedBuilder } = require('vacua.js')

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Bannit un membre du serveur')
    .addUserOption(opt =>
      opt.setName('membre')
        .setDescription('Le membre à bannir')
        .setRequired(true)
    )
    .addStringOption(opt =>
      opt.setName('raison')
        .setDescription('Raison du ban')
        .setRequired(false)
    ),

  async execute(interaction, client) {
    // Vérification des permissions (exemple)
    const memberRoles = interaction.member?.roles ?? []
    const hasPermission = memberRoles.some(r =>
      r.name?.toLowerCase() === 'admin' ||
      r.name?.toLowerCase() === 'modérateur' ||
      r.permissions?.includes?.('BAN_MEMBERS')
    )

    if (!hasPermission) {
      return interaction.reply({ content: '❌ Tu n\'as pas la permission de bannir.', ephemeral: true })
    }

    const target = interaction.options?.getUser?.('membre')
    const raison = interaction.options?.getString?.('raison') ?? 'Aucune raison fournie'

    if (!target) return interaction.reply({ content: '❌ Membre introuvable.', ephemeral: true })

    // Note : le ban réel est géré côté serveur via les APIs vacua.app
    // Ici on notifie juste de l'action
    const embed = new EmbedBuilder()
      .setTitle('🔨 Membre banni')
      .addField('Utilisateur', target.username ?? target.name ?? target.id, true)
      .addField('Modérateur', interaction.member?.user?.username ?? '?', true)
      .addField('Raison', raison, false)
      .setColor('#F85149')
      .setTimestamp()

    await interaction.reply({ embeds: [embed] })
  }
}
