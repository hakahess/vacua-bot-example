const { SlashCommandBuilder } = require('vacua.js')

const RESPONSES = [
  // Positives
  'Oui, absolument ! 🟢',
  'C\'est certain. 🟢',
  'Sans aucun doute. 🟢',
  'Tout à fait ! 🟢',
  'Les signes disent oui. 🟢',
  'Très probablement. 🟡',
  'La réponse penche vers oui. 🟡',
  // Neutres
  'Je ne peux pas te dire maintenant. ⚪',
  'Concentre-toi et redemande. ⚪',
  'Impossible à prédire. ⚪',
  // Négatives
  'Ne compte pas là-dessus. 🔴',
  'Ma réponse est non. 🔴',
  'Mes sources disent non. 🔴',
  'Les perspectives ne sont pas bonnes. 🔴',
  'Très douteux. 🔴',
]

module.exports = {
  data: new SlashCommandBuilder()
    .setName('8ball')
    .setDescription('Pose une question à la boule magique')
    .addStringOption(opt =>
      opt.setName('question')
        .setDescription('Ta question')
        .setRequired(true)
    ),

  async execute(interaction) {
    const question = interaction.options?.getString?.('question')
    const answer   = RESPONSES[Math.floor(Math.random() * RESPONSES.length)]
    await interaction.reply(`🎱 **Question :** ${question}\n**Réponse :** ${answer}`)
  }
}
