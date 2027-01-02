// Aufbau der Doku. Neues Projekt: einen Block kopieren, eintragen und die Texte in
// content/en/<id>/ und content/de/<id>/ anlegen. Die Reihenfolge hier ist die im Menü.
export default {
    url: 'https://docs.heapdumb.de/', // Adresse der fertigen Seite, mit / am Ende
    repo: 'https://github.com/Heapdumb/docs',
    branch: 'master',
    homepage: 'https://heapdumb.de/',
    discord: 'https://discord.gg/VXWcBRu4Sj',

    sections: [
        {
            id: 'pactsmp',
            name: 'PactSMP',
            versions: 'PactSMP',
            text: {
                en: 'Everyone starts with a pact: one power, one curse. Defeat a player and you steal theirs.',
                de: 'Jeder startet mit einem Pakt aus Kraft und Nachteil. Besiegst du jemanden, stiehlst du seinen.',
            },
            pages: ['start', 'pacts', 'stealing', 'commands', 'config', 'texts', 'questions', 'versions'],
        },
        {
            id: 'invsee',
            name: 'Invsee',
            versions: 'Invsee',
            text: {
                en: 'Spy on and modify the inventory of every player on your server!',
                de: 'Durchsuche und bearbeite das Inventar von jedem Spieler auf deinem Server!',
            },
            pages: ['start', 'commands', 'config', 'versions'],
        },
        {
            id: 'essentials',
            name: 'Server-Essentials',
            versions: 'Server-Essentials',
            text: {
                en: 'The fundamentals almost every server needs: fly, heal, game modes, weather and private messages.',
                de: 'Die Grundlagen, die fast jeder Server braucht: Fliegen, Heilen, Spielmodus, Wetter und private Nachrichten.',
            },
            pages: ['start', 'commands', 'config', 'versions'],
        },
        {
            id: 'help',
            name: {en: 'Server help', de: 'Server-Hilfe'},
            text: {
                en: 'Works the same for all our plugins.',
                de: 'Gilt für alle unsere Plugins.',
            },
            pages: ['install', 'support'],
        },

    ],
};
