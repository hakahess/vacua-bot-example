# vacua-bot-example

Exemple de bot complet pour **[vacua.app](https://vacua.app)** utilisant le SDK officiel [vacua.js](https://github.com/hakahess/vacua.js).

Ce repo sert de point de départ. Clone-le, modifie les commandes, ajoute les tiennes.

---

## Installation

```bash
git clone https://github.com/hakahess/vacua-bot-example.git
cd vacua-bot-example
npm install
```

## Configuration

```bash
cp .env.example .env
```

Remplis `.env` avec le token de ton bot (obtenu dans le **Developer Portal** de vacua.app) :

```env
BOT_TOKEN=ton_token_ici
```

## Démarrage

```bash
npm start
```

En mode développement (rechargement automatique) :

```bash
npm run dev
```

---

## Commandes incluses

| Commande | Description |
|----------|-------------|
| `/ping` | Latence du bot |
| `/help` | Liste toutes les commandes |
| `/info` | Infos sur le serveur |
| `/user [cible]` | Infos sur un utilisateur |
| `/avatar [cible]` | Avatar d'un utilisateur |
| `/say <message>` | Fait parler le bot |
| `/coin` | Pile ou face |
| `/dice [faces] [nombre]` | Lance des dés |
| `/8ball <question>` | Boule magique |
| `/poll <question> <opt1> <opt2> ...` | Crée un sondage |
| `/embed <titre> [desc] [couleur]` | Embed personnalisé |
| `/color <hex>` | Affiche une couleur hex |
| `/ban <membre> [raison]` | Bannit un membre |
| `/kick <membre> [raison]` | Expulse un membre |
| `/mute <membre> [durée] [raison]` | Rend muet un membre |
| `/clear <nombre>` | Supprime des messages |

---

## Structure du projet

```
vacua-bot-example/
├── index.js          # Point d'entrée — charge les commandes et events
├── commands/         # Un fichier par commande slash
│   ├── ping.js
│   ├── help.js
│   ├── ...
├── events/           # Un fichier par event
│   ├── ready.js
│   ├── interactionCreate.js
│   └── messageCreate.js
├── .env.example
└── package.json
```

---

## Ajouter une commande

Crée un fichier dans `commands/` :

```js
const { SlashCommandBuilder, EmbedBuilder } = require('vacua.js')

module.exports = {
  data: new SlashCommandBuilder()
    .setName('macommande')
    .setDescription('Ma description')
    .addStringOption(opt =>
      opt.setName('param')
        .setDescription('Un paramètre')
        .setRequired(false)
    ),

  async execute(interaction, client) {
    const param = interaction.options?.getString?.('param') ?? 'valeur par défaut'
    await interaction.reply(`Tu as dit : ${param}`)
  }
}
```

La commande est automatiquement chargée au démarrage du bot.

---

## Ajouter un événement

Crée un fichier dans `events/` :

```js
module.exports = {
  name: 'messageCreate',  // nom de l'événement
  once: false,            // true = s'exécute une seule fois
  execute(message, client) {
    if (message.author?.bot) return
    console.log(`Message de ${message.author?.username} : ${message.content}`)
  }
}
```

---

## Embeds

```js
const { EmbedBuilder } = require('vacua.js')

const embed = new EmbedBuilder()
  .setTitle('Mon titre')
  .setDescription('Ma description')
  .addField('Champ', 'Valeur', true)   // true = inline
  .setColor('#5865F2')
  .setFooter('Mon footer')
  .setTimestamp()

await interaction.reply({ embeds: [embed] })
```

---

## Liens

- [vacua.app](https://vacua.app) — La plateforme
- [vacua.js sur npm](https://www.npmjs.com/package/vacua.js) — Le SDK
- [vacua.js sur GitHub](https://github.com/hakahess/vacua.js) — Source du SDK
