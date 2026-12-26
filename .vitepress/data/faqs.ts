export interface Faq {
  q: string;
  a: string;
}

export const faqs: Faq[] = [
  {
    q: 'How is Calagopus different from Pterodactyl?',
    a: 'Calagopus is built in Rust, where Pterodactyl uses PHP. On identical hardware, version 1.2.11 serves between 162x and 583x the panel API throughput of Pterodactyl 1.15.2, depending on the CPU and its quota, and Rust rules out whole classes of memory-safety bugs. There is a migration guide for existing Pterodactyl installs.',
  },
  {
    q: 'What can I host with Calagopus?',
    a: 'You can run web apps, Discord bots and game servers such as Minecraft, Rust and Valheim in Linux Docker containers. A template called an egg tells Calagopus how to install and start each service.',
  },
  {
    q: 'Is Calagopus free to use?',
    a: 'Yes, for personal and commercial use. No features are held back for a paid tier, and the core components are MIT-licensed.',
  },
  {
    q: 'Can I migrate from Pterodactyl or Pelican?',
    a: 'Yes. The panel has a built-in importer for both Pterodactyl and Pelican, and the docs have a migration guide for each.',
  },
  {
    q: 'Does Calagopus have an Extension API?',
    a: 'Yes. Extensions are written against a Rust trait API and can add backend logic, custom routes, UI elements and database migrations.',
  },
  {
    q: 'Can I run Calagopus on a Raspberry Pi?',
    a: 'Yes. Calagopus supports ARM64, and the Docker Compose setup runs on a Raspberry Pi without changes.',
  },
];
