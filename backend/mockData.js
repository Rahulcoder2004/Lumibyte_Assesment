const { v4: uuidv4 } = require("uuid");

const sessions = [
  { id: "sess-1", title: "Shopping bot demo" },
  { id: "sess-2", title: "Weather bot demo" },
];

const conversations = {
  "sess-1": [
    { from: "system", text: "Session started", time: Date.now() - 3600000 },
    { from: "user", text: "Show me items under $50", time: Date.now() - 1800000 },
    {
      from: "assistant",
      text: "Here are items under $50.",
      structured: {
        headers: ["Item", "Price", "Rating"],
        rows: [
          ["Bluetooth Speaker", "$29.99", "4.2"],
          ["Wireless Mouse", "$19.49", "4.6"],
          ["Phone Stand", "$10.00", "4.1"],
        ],
      },
      time: Date.now() - 1740000,
    },
  ],
  "sess-2": [{ from: "system", text: "Session started", time: Date.now() - 7200000 }],
};

module.exports = {
  getSessions: () => sessions,
  createSession: (title = "New chat") => {
    const id = uuidv4();
    sessions.unshift({ id, title });
    conversations[id] = [{ from: "system", text: `New session: ${title}`, time: Date.now() }];
    return id;
  },
  getConversation: (id) => conversations[id] || null,
  addAssistantMessage: (id, message) => {
    if (!conversations[id]) conversations[id] = [];
    conversations[id].push(message);
  },
};
