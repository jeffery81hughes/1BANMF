// The list of everything on your site. To add a tool:
//   1. Put the file in tools/ (HTML you open in the browser) or downloads/ (files you grab).
//   2. Copy one of the entries below, change the details, save, and push.
//
// kind:   "app"  = an HTML file that runs inside the deck
//         "file" = something you download
// pinned: true puts it on the home screen

window.SITE = { name: "Tool Deck" };

window.TOOLS = [
  {
    id: "bloom-label-maker",
    name: "Bloom label maker",
    kind: "app",
    path: "tools/bloom-label-maker.html",
    category: "Labels",
    description: "Make and print 2.25 x 2 in shelf labels for flower, vape and concentrate.",
    added: "2026-12-19",
    pinned: true
  },
  {
    id: "scratchpad",
    name: "Scratchpad",
    kind: "app",
    path: "tools/scratchpad.html",
    category: "Writing",
    description: "A notepad that saves itself in this browser.",
    added: "2026-12-19",
    pinned: true
  },
  {
    id: "timestamp",
    name: "Timestamp converter",
    kind: "app",
    path: "tools/timestamp.html",
    category: "Utilities",
    description: "Turn a Unix timestamp into a date, or a date into a timestamp.",
    added: "2026-12-19",
    pinned: true
  },
  {
    id: "sample-notes",
    name: "Sample download",
    kind: "file",
    path: "downloads/sample-notes.txt",
    category: "Utilities",
    description: "A placeholder file that shows how downloads appear.",
    version: "1.0",
    size: "1 KB",
    added: "2026-12-19",
    pinned: true
  }
];
