require('dotenv').config()
const { Client, GatewayIntents } = require('vacua.js')
const fs = require('fs')
const path = require('path')

const client = new Client({
  intents: [
    GatewayIntents.Guilds,
    GatewayIntents.GuildMembers,
    GatewayIntents.GuildMessages,
    GatewayIntents.MessageContent,
  ]
})

// ─── LOAD COMMANDS ────────────────────────────────────────
client.commands = new Map()

const commandFiles = fs.readdirSync(path.join(__dirname, 'commands')).filter(f => f.endsWith('.js'))
for (const file of commandFiles) {
  const cmd = require(`./commands/${file}`)
  client.commands.set(cmd.data.name, cmd)
}

// ─── LOAD EVENTS ──────────────────────────────────────────
const eventFiles = fs.readdirSync(path.join(__dirname, 'events')).filter(f => f.endsWith('.js'))
for (const file of eventFiles) {
  const event = require(`./events/${file}`)
  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args, client))
  } else {
    client.on(event.name, (...args) => event.execute(...args, client))
  }
}

// ─── LOGIN ────────────────────────────────────────────────
const token = process.env.BOT_TOKEN
if (!token) {
  console.error('❌ BOT_TOKEN manquant dans .env')
  process.exit(1)
}

client.login(token)
