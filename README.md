⚡ BAHIRAVA BAILEYS

<div align="center">  <img src="https://ar-hosting.pages.dev/f/JRDDAODQOFHVO4CUMVWVARLWJZDPNOHAFKBR4XVHY7GFQI7VDM" width="180" alt="Bahirava Baileys"/>  <h1>BAHIRAVA BAILEYS</h1>Advanced WhatsApp Web API Library

""License" (https://img.shields.io/badge/license-MIT-blue.svg)" (LICENSE)
""GitHub" (https://img.shields.io/badge/source-GitHub-black.svg)" (https://github.com/bahiravamalli-tech/bahirava-baileys)
""Node" (https://img.shields.io/badge/node-%3E%3D20-brightgreen.svg)" (package.json)

BAHIRAVA BAILEYS is a WebSocket-based library for interacting with WhatsApp Web.

This project is a customized fork built on top of the original "Baileys" (https://github.com/WhiskeySockets/Baileys) library, with additional improvements and features developed by BAHIRAVA.

Developer: "@DG_BAHIRAVA" (https://t.me/DG_BAHIRAVA)

</div>---

📦 Installation

Install directly from GitHub:

npm install github:bahiravamalli-tech/bahirava-baileys

Or add it manually to your "package.json":

{
  "dependencies": {
    "@whiskeysockets/baileys": "github:bahiravamalli-tech/bahirava-baileys"
  }
}

Existing Baileys Projects

Already have a bot built using the original "@whiskeysockets/baileys"?

You don't need to change your existing "require" or "import" statements.

Simply replace the dependency with:

{
  "dependencies": {
    "@whiskeysockets/baileys": "github:bahiravamalli-tech/bahirava-baileys"
  }
}

You can continue using:

const baileys = require('@whiskeysockets/baileys');

Install a Specific Version

npm install github:bahiravamalli-tech/bahirava-baileys#main

---

📥 Import

const {
  default: makeWASocket,
  Browsers
} = require('@whiskeysockets/baileys');

---

🔗 Connecting To WhatsApp

QR Code Connection

const {
  default: makeWASocket,
  Browsers
} = require('@whiskeysockets/baileys');

const client = makeWASocket({
  browser: Browsers.ubuntu('Chrome'),
  printQRInTerminal: true
});

Pairing Code Connection

const {
  default: makeWASocket,
  fetchLatestWAWebVersion,
  Browsers
} = require('@whiskeysockets/baileys');

const client = makeWASocket({
  browser: Browsers.ubuntu('Chrome'),
  printQRInTerminal: false,
  version: await fetchLatestWAWebVersion(),
  aiLabel: false
});

const number = "628XXXXXXXXXX";

const code = await client.requestPairingCode(
  number.trim()
);

console.log("Your pairing code: " + code);

Custom Pairing Code

const code = await client.requestPairingCode(
  number.trim(),
  "BAHIRAVA"
);

console.log("Custom Pairing Code: " + code);

---

💾 Storing Data

const {
  default: makeWASocket,
  makeInMemoryStore
} = require('@whiskeysockets/baileys');

const pino = require('pino');

const store = makeInMemoryStore({
  logger: pino().child({
    level: 'silent',
    stream: 'store'
  })
});

const client = makeWASocket({
  // Your options
});

store.bind(client.ev);

client.ev.on('contacts.upsert', () => {
  console.log('New contact:', Object.values(store.contacts));
});

---

📤 Sending Messages

Send Message With noSelfSync

"noSelfSync" is a "relayMessage" option that controls whether messages are synchronized to your other linked WhatsApp devices.

- "noSelfSync: true" — Prevents synchronization to your other linked devices.
- "noSelfSync: false" — Uses the default synchronization behavior.

await client.relayMessage(m.chat, {
  conversation: "Hello from BAHIRAVA BAILEYS"
}, {
  noSelfSync: true
});

Default Synchronization

await client.relayMessage(m.chat, {
  conversation: "Hello from BAHIRAVA BAILEYS"
}, {
  noSelfSync: false
});

Send Message

await client.sendMessage(m.chat, {
  text: "Hello from BAHIRAVA BAILEYS"
}, {
  noSelfSync: true
});

Send Order Message

const fs = require('fs');

const thumbnail = fs.readFileSync('./thumb.jpg');

await client.sendMessage(m.chat, {
  thumbnail,
  message: "Order summary",
  orderTitle: "My Store",
  totalAmount1000: 72502,
  totalCurrencyCode: "IDR"
}, {
  quoted: m
});

Send Poll Result Snapshot

await client.sendMessage(m.chat, {
  pollResultMessage: {
    name: "My Poll",
    options: [
      { optionName: "Option 1" },
      { optionName: "Option 2" }
    ],
    newsletter: {
      newsletterName: "BAHIRAVA CHANNEL",
      newsletterJid: "120363424944937940@newsletter"
    }
  }
});

Send Product Message

await client.relayMessage(m.chat, {
  productMessage: {
    title: "Product.pdf",
    description: "Product description",
    thumbnail: {
      url: "./thumb.jpg"
    },
    productId: "EXAMPLE_TOKEN",
    retailerId: "EXAMPLE_RETAILER_ID",
    url: "https://example.com",
    body: "Body",
    footer: "BAHIRAVA BAILEYS",
    buttons: [
      {
        name: "cta_url",
        buttonParamsJson: JSON.stringify({
          display_text: "Visit",
          url: "https://example.com"
        })
      }
    ],
    priceAmount1000: 72502,
    currencyCode: "IDR"
  }
});

Send Interactive Message

await client.sendMessage(m.chat, {
  image: {
    url: "./img.jpg"
  },
  text: "Body",
  title: "BAHIRAVA MENU",
  footer: "BAHIRAVA BAILEYS",
  interactiveButtons: [
    {
      name: "single_select",
      buttonParamsJson: JSON.stringify({
        title: "\0"
      })
    }
  ],
  messageParams: JSON.stringify({
    bottom_sheet: {}
  })
});

Send Group Label

await client.sendMessage(m.chat, {
  groupLabel: {
    labelText: "BAHIRAVA MEMBERS"
  }
});

Send Message To Group Members

await client.sendMessageMembers(m.chat, {
  extendedTextMessage: {
    text: "Hello members"
  }
}, {});

---

🛠️ Simple SendMessage Helpers

Send Text

await client.sendText(
  m.chat,
  "Hello from BAHIRAVA!",
  {
    contextInfo: {
      mentionedJid: [m.chat]
    }
  },
  {
    key: {
      remoteJid: "status@broadcast",
      participant: m.sender,
      fromMe: true
    },
    message: {
      conversation: "\0"
    }
  }
);

Send Image

await client.sendImage(
  m.chat,
  { url: "./img.jpg" },
  "BAHIRAVA BAILEYS",
  {},
  {}
);

Send Video

await client.sendVideo(
  m.chat,
  { url: "./video.mp4" },
  "BAHIRAVA VIDEO",
  {},
  {}
);

Send Audio

await client.sendAudio(
  m.chat,
  { url: "./audio.mp3" },
  {},
  {}
);

Send Location

await client.sendLocation(
  m.chat,
  "BAHIRAVA LOCATION",
  90.0,
  90.0,
  "https://example.com",
  "1234567890",
  {},
  {}
);

Send Poll

await client.sendPoll(
  m.chat,
  "Choose one",
  ["Option 1", "Option 2", "Option 3"],
  true,
  {},
  {}
);

Send Quiz

await client.sendQuiz(
  m.chat,
  "Quiz question",
  ["Option 1", "Option 2", "Option 3"],
  "Option 2",
  {},
  {}
);

Send Status Mention

await client.statusMention(m.chat, {
  extendedTextMessage: {
    text: "Mentioned in status"
  }
});

---

🎨 UI Helpers (Buttons & Menus)

Build interactive WhatsApp messages using the available UI helper exports.

Import UI Helpers

const {
  uiMessage,
  menuMessage,
  quickReply,
  urlButton,
  callButton,
  copyButton,
  listButton,
  selectedButtonId
} = require('@whiskeysockets/baileys');

Quick Reply Buttons

await sock.sendMessage(jid, uiMessage({
  headerTitle: 'BAHIRAVA BOT',
  body: 'Choose an option:',
  footer: 'BAHIRAVA BAILEYS',
  buttons: [
    quickReply('Menu', '.menu'),
    quickReply('Ping', '.ping')
  ]
}));

Call-To-Action Buttons

await sock.sendMessage(jid, uiMessage({
  body: 'Welcome to BAHIRAVA!',
  buttons: [
    urlButton('Open Website', 'https://example.com'),
    callButton('Contact Developer', '6281234567890'),
    copyButton('Copy Code', 'BAHIRAVA')
  ]
}));

Single Select Menu

await sock.sendMessage(jid, menuMessage({
  title: 'BAHIRAVA MENU',
  body: 'Choose a category:',
  buttonTitle: 'Open Menu',
  sections: [
    {
      title: 'Categories',
      rows: [
        {
          title: 'Games',
          description: 'Game commands',
          id: '.menu game'
        },
        {
          title: 'Tools',
          description: 'Useful tools',
          id: '.menu tools'
        }
      ]
    }
  ]
}));

Read Selected Button ID

const id = selectedButtonId(message);

---

✨ BAHIRAVA BAILEYS FEATURES

- QR Code Connection Support
- Pairing Code Support
- Custom Pairing Code Support
- Rich Message Support
- Interactive Message Support
- WhatsApp Channel Support
- Channel ID Checking Support
- Message Synchronization Options
- UI Buttons & Menu Helpers
- Additional Custom Improvements

---

📜 Credits

BAHIRAVA BAILEYS is a customized fork of the original "Baileys" (https://github.com/WhiskeySockets/Baileys) library.

Original project created by "Adhiraj Singh" (https://github.com/adiwajshing) and maintained by the "WhiskeySockets community" (https://github.com/WhiskeySockets).

All credits for the original protocol implementation belong to their respective developers and contributors.

BAHIRAVA DEVELOPMENT

Developer: @DG_BAHIRAVA

Package: BAHIRAVA BAILEYS

Version: 0.1.1

---

<div align="center">⚡ BAHIRAVA BAILEYS ⚡

POWERED BY BAHIRAVA DEVELOPMENT

Made with ❤️ by @DG_BAHIRAVA

</div> original authors and contributors.
See [LICENSE](LICENSE) for the full license text and copyright notices.

# Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on reporting issues and submitting pull requests.

# Disclaimer

This is **not** an official WhatsApp product. Use of this library to send bulk or unsolicited messages
may violate WhatsApp's Terms of Service and can result in your number being banned. Use responsibly.
