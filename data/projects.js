/*
 * ─────────────────────────────────────────────────────────────
 *  PROJECTS  ·  edit freely
 * ─────────────────────────────────────────────────────────────
 *  featured → the big cards.  lab → the small chips underneath.
 *  repo is the repository name on GitHub; live is optional.
 */
window.PROJECTS = {
  featured: [
    {
      name: "Macroid",
      repo: "macroid",
      lang: "Kotlin",
      blurb:
        "Peer-to-peer clipboard between Android and macOS over Tailscale. " +
        "No cloud relay, no account: pairing by code or QR, notification mirroring and file drop.",
      tags: ["Android", "macOS", "Tailscale", "P2P"],
    },
    {
      name: "Visual Minimal",
      repo: "visual-minimal",
      lang: "JavaScript",
      live: "https://slavikmanukyan.github.io/visual-minimal/",
      blurb:
        "Step-by-step visualizer for minimizing logical functions, covering undetermined " +
        "coefficients, Quine and Quine–McCluskey.",
      tags: ["Logic", "Education", "Visualization"],
    },
    {
      name: "Kicker Stats",
      repo: "kicker-stats",
      lang: "TypeScript",
      live: "https://kicker-stats.vercel.app",
      blurb: "A stats counter for kicker (table football) tournaments.",
      tags: ["Web app", "Sports"],
    },
    {
      name: "ITM · Incremental Time Machine",
      repo: "itm",
      lang: "Go",
      extra: { label: "Desktop GUI", repo: "itm-gui" },
      blurb:
        "An incremental backup tool written in Go, with an Electron GUI on top.",
      tags: ["Backups", "CLI", "Electron"],
    },
    {
      name: "Fiat–Shamir",
      repo: "fiat-shamir",
      lang: "JavaScript",
      blurb: "The Fiat–Shamir identification protocol, implemented in JavaScript.",
      tags: ["Cryptography", "Zero-knowledge"],
    },
    {
      name: "Tic Tac Toe",
      repo: "tic-tac-toe",
      lang: "C++",
      blurb: "Classic Tic Tac Toe as a desktop app in C++ and Qt.",
      tags: ["Qt", "Desktop", "Game"],
    },
  ],

  // Small experiments: coding theory, checksums and ciphers in Go.
  lab: [
    { name: "Hamming code", repo: "hamming-code-go", lang: "Go" },
    { name: "Hamming weight", repo: "hamming-weight-go", lang: "Go" },
    { name: "CRC", repo: "crc-go", lang: "Go" },
    { name: "Fletcher checksum", repo: "fletcher_checksum_go", lang: "Go" },
    { name: "Gray code", repo: "gray-code-go", lang: "Go" },
    { name: "Error checking", repo: "error-check-go", lang: "Go" },
    { name: "Vigenère cipher", repo: "vigenere-cipher-go", lang: "Go" },
    { name: "CLI crypter", repo: "crypter-go", lang: "Go" },
  ],
};
