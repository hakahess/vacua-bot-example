const { SlashCommandBuilder } = require('vacua.js')

module.exports = {
  name: 'ready',
  once: true,
  async execute(client) {
    console.log(`✅ Connecté en tant que ${client.user.username}`)
    console.log(`📡 Serveurs : ${client.guilds.size}`)

    // Enregistrer toutes les slash commands
    const commands = []
    for (const [, cmd] of client.commands) {
      commands.push(cmd.data)
    }

    await client.application?.commands.set(commands)
    console.log(`🔧 ${commands.length} slash commands enregistrées`)
  }
}
