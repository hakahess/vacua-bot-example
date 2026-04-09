module.exports = {
  name: 'messageCreate',
  execute(message, client) {
    if (message.author?.bot) return

    // !ping — commande préfixe classique
    if (message.content === '!ping') {
      return message.reply('Pong! 🏓')
    }

    // !echo <texte>
    if (message.content.startsWith('!echo ')) {
      const text = message.content.slice(6).trim()
      if (text) message.reply(text)
      return
    }

    // !help — liste les commandes slash
    if (message.content === '!help') {
      const list = [...client.commands.keys()].map(n => `/${n}`).join(' · ')
      message.reply(`**Slash commands disponibles :** ${list}\n\nTu peux aussi utiliser directement **/** dans le chat !`)
      return
    }
  }
}
