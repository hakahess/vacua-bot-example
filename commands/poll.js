const { SlashCommandBuilder, EmbedBuilder } = require('vacua.js')

module.exports = {
  data: new SlashCommandBuilder()
    .setName('poll')
    .setDescription('Crée un sondage')
    .addStringOption(opt =>
      opt.setName('question')
        .setDescription('La question du sondage')
        .setRequired(true)
    )
    .addStringOption(opt =>
      opt.setName('option1')
        .setDescription('Première option')
        .setRequired(true)
    )
    .addStringOption(opt =>
      opt.setName('option2')
        .setDescription('Deuxième option')
        .setRequired(true)
    )
    .addStringOption(opt =>
      opt.setName('option3')
        .setDescription('Troisième option (optionnel)')
        .setRequired(false)
    )
    .addStringOption(opt =>
      opt.setName('option4')
        .setDescription('Quatrième option (optionnel)')
        .setRequired(false)
    ),

  async execute(interaction) {
    const question = interaction.options?.getString?.('question')
    const opt1     = interaction.options?.getString?.('option1')
    const opt2     = interaction.options?.getString?.('option2')
    const opt3     = interaction.options?.getString?.('option3')
    const opt4     = interaction.options?.getString?.('option4')

    const EMOJIS = ['1️⃣', '2️⃣', '3️⃣', '4️⃣']
    const options = [opt1, opt2, opt3, opt4].filter(Boolean)

    const embed = new EmbedBuilder()
      .setTitle(`📊 ${question}`)
      .setDescription(options.map((o, i) => `${EMOJIS[i]} ${o}`).join('\n'))
      .setColor('#FEE75C')
      .setFooter(`Sondage créé par ${interaction.member?.user?.username ?? 'Anonyme'}`)
      .setTimestamp()

    await interaction.reply({ embeds: [embed] })
  }
}
