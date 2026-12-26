import type { Faq } from './faqs.ts';

export const compareFaqs: Record<string, Faq[]> = {
  'compare/calagopus-vs-pterodactyl.md': [
    {
      q: 'Is Calagopus a fork of Pterodactyl?',
      a: "No. Calagopus is a complete rewrite in a different language (Rust vs PHP). It takes Pterodactyl's concepts, the egg system, the Wings architecture and the panel/daemon split, but shares no code.",
    },
    {
      q: 'Does Calagopus support Pterodactyl eggs?',
      a: 'Yes. The egg format is compatible, so eggs from the <a href="https://github.com/pterodactyl/game-eggs" target="_blank" rel="noreferrer">Pterodactyl community</a> and other sources work in Calagopus without modification.',
    },
    {
      q: 'Does Calagopus support Blueprint extensions?',
      a: "No. Blueprint targets Pterodactyl 1.x and isn't compatible with Calagopus, and neither are Pterodactyl 2.0 extensions. Calagopus extensions are written against its own native extension API instead.",
    },
    {
      q: 'Does this comparison cover Pterodactyl 2.0?',
      a: 'Yes. The page compares Calagopus with Pterodactyl 2.0 and notes where 1.x differs. The one exception is the benchmark, which was measured against Pterodactyl 1.15.2. The Calagopus importer reads both 1.x and 2.x databases.',
    },
    {
      q: 'Can I run both panels simultaneously during migration?',
      a: 'Yes. You can run a Calagopus instance alongside an existing Pterodactyl install, migrate nodes one at a time, and decommission Pterodactyl when ready.',
    },
    {
      q: 'Is Wings compatible between the two?',
      a: 'Calagopus ships its own Wings daemon, written in Rust. On each node, replace the Pterodactyl Wings binary with Calagopus Wings; it reads the existing config and server data where they are. The migration guide covers the steps.',
    },
  ],
  'compare/calagopus-vs-pelican.md': [
    {
      q: 'Is Calagopus compatible with Pelican eggs?',
      a: 'Yes. Calagopus reads both the Pterodactyl egg format and the newer format Pelican exports, as JSON or YAML, and community eggs from existing repositories work in it.',
    },
    {
      q: 'Can I use Blueprint extensions with Calagopus?',
      a: 'No. Blueprint only targets Pterodactyl 1.x. Calagopus uses a native Rust extension API instead. See the <a href="/docs/panel/extensions/">extension development guide</a> for how to build extensions for Calagopus.',
    },
    {
      q: 'Does Calagopus use the same Wings as Pelican?',
      a: 'No. Calagopus ships its own Wings daemon, written in Rust. On each node, replace the Pelican Wings binary with Calagopus Wings; it reads the existing config and server data where they are. The migration guide covers the steps.',
    },
    {
      q: 'Which panel is easier to set up?',
      a: 'Both panels offer Docker Compose setups that get a panel running in a few commands. Calagopus can also be installed from packages or as a single binary, and the panel runs natively on Windows.',
    },
    {
      q: 'Which panel has better performance?',
      a: 'Calagopus, by a wide margin over PHP-based panels: Calagopus 1.2.11 serves between 358x and 1552x the panel API throughput of Pelican 1.0.0-rc.4 on the same hardware and CPU quota, measured on the endpoint every panel answers without rate limiting. Go-based PufferPanel is closer, and faster on some configurations. Small deployments will hardly notice; for hosting providers it means fewer CPU cores for the same load.',
    },
  ],
  'compare/index.md': [
    {
      q: 'What is the best Pterodactyl alternative?',
      a: 'It depends on what you want to change. Pelican keeps the PHP stack and adds OAuth, passkeys, admin roles and webhooks. AMP is a paid, closed-source panel with per-game integrations and native Windows support. Calagopus is a Rust rewrite that keeps the egg format, runs faster than the PHP panels and adds more database types, event-driven schedules, teams and admin roles. If you only miss extensions and themes, Pterodactyl 2.0 now has both. The page above maps each to the situations it fits.',
    },
    {
      q: 'Is Pelican just Pterodactyl with a new interface?',
      a: 'No. The Filament interface is the most visible change, but Pelican also has built-in OAuth and passkey login, admin roles, webhooks and PostgreSQL or SQLite for the panel database. It keeps the PHP runtime, a Go daemon forked from Wings and MySQL/MariaDB-only game-server databases.',
    },
    {
      q: 'Do Pterodactyl eggs work on the alternatives?',
      a: 'Pelican and Calagopus both read Pterodactyl eggs. Pelican converts them to its own format on import. AMP does not use eggs; it has its own per-game templates.',
    },
    {
      q: 'Which alternatives are free for commercial hosting?',
      a: 'Pterodactyl (MIT), Pelican (AGPL-3.0) and Calagopus (MIT) can all be used to sell hosting at no cost. AMP requires its Enterprise Edition for commercial reselling.',
    },
    {
      q: 'Should I upgrade to Pterodactyl 2.0 or switch panels?',
      a: 'Upgrade if what you missed was extensions, themes or an admin activity log, since 2.0 adds all three. Look at Pelican or Calagopus if you need admin roles or passkeys built in, and at Calagopus if the problem is panel performance, database types or time-only schedules. Either way, 1.x themes and addons do not carry over.',
    },
    {
      q: 'Can I try an alternative without losing my Pterodactyl setup?',
      a: 'Yes. Calagopus imports users, servers, nodes, eggs, subusers, schedules, databases and backup records from a Pterodactyl database into a fresh install, and both panels can run side by side while you move nodes one at a time. See the <a href="/docs/additional/migrations/pterodactyl">Pterodactyl migration guide</a>.',
    },
  ],
  'compare/pterodactyl-vs-pelican.md': [
    {
      q: 'Is Pelican a fork of Pterodactyl?',
      a: 'Yes. Pelican started in March 2024 as a fork of the Pterodactyl panel. It rebuilt the interface with Filament and added features, but it shares the same PHP/Laravel lineage, and its Go daemon is a fork of Wings.',
    },
    {
      q: 'Is Pelican faster than Pterodactyl?',
      a: 'No. In our November 2026 benchmarks, Pterodactyl 1.15.2 answered 2.1 to 2.7 times as many requests per second as Pelican 1.0.0-rc.4 on the same hardware. Both are PHP applications behind PHP-FPM, and the final 2.0 and 1.0 releases have not been measured yet. The numbers, including Calagopus, are on the <a href="/docs/about/benchmarks">benchmarks page</a>.',
    },
    {
      q: 'Do Blueprint extensions work on Pelican?',
      a: 'No. Blueprint patches Pterodactyl 1.x source files and is not compatible with Pelican or with Pterodactyl 2.0. Both have their own first-party extension system, so extensions have to be rebuilt.',
    },
    {
      q: 'Can I move from Pterodactyl 2.0 to Pelican?',
      a: "Pelican's migration guide covers Pterodactyl 1.11.4 or newer and does not mention 2.x, so ask the Pelican team before you try it. From 1.x the move is documented and runs in place.",
    },
    {
      q: 'What does the license change from MIT to AGPL-3.0 mean?',
      a: 'For running the panel, nothing changes. If you modify Pelican and offer the modified panel to users over a network, the AGPL requires you to make your modifications available. Pterodactyl and Calagopus are MIT-licensed and carry no such requirement.',
    },
  ],
  'compare/calagopus-vs-amp.md': [
    {
      q: 'Is Calagopus really free for commercial use?',
      a: 'Yes. The MIT license permits commercial use without restriction and without licensing fees.',
    },
    {
      q: 'Can I use Calagopus for a game hosting business?',
      a: 'Yes. There are no per-node, per-server, or per-user restrictions. You can run Calagopus on as many hosts as you need. Integrations with billing systems like <a href="/docs/integrations/paymenter">Paymenter</a>, <a href="/docs/integrations/whmcs">WHMCS</a>, and <a href="/docs/integrations/blesta">Blesta</a> are available.',
    },
    {
      q: 'Does Calagopus support Minecraft?',
      a: 'Yes. Calagopus supports Minecraft Java Edition, Bedrock Edition, Paper, Fabric, Forge, NeoForge, Velocity, BungeeCord, and other Minecraft-adjacent software via community eggs. See the <a href="/docs/panel/next-steps/egg-repos">egg repositories guide</a> for how to add egg repos to your panel.',
    },
    {
      q: 'Can I migrate from AMP to Calagopus?',
      a: 'There is no automated migration path from AMP to Calagopus, because the data models are different. You set up Calagopus fresh and recreate your servers, which is manageable for small installations. The <a href="/docs/panel/installation/">installation guide</a> is the starting point.',
    },
    {
      q: 'Does Calagopus have a commercial support option?',
      a: 'Calagopus is community-supported. The <a href="https://discord.gg/uSM8tvTxBV" target="_blank" rel="noreferrer">Discord server</a> is active, and issues can be filed on <a href="https://github.com/calagopus" target="_blank" rel="noreferrer">GitHub</a>. If you need paid support, AMP Advanced or Enterprise or a managed hosting provider may be a better fit.',
    },
  ],
};
