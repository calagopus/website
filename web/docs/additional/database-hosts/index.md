---
description: Let users provision their own game server databases from the Calagopus panel with MySQL (MariaDB), PostgreSQL, or MongoDB hosts.
---

<script setup>
import { faDatabase, faLeaf } from '@fortawesome/free-solid-svg-icons'
import LinkCards from '../../../../.vitepress/components/ui/LinkCards.vue'

const hosts = [
  {
    icon: faDatabase,
    title: 'MySQL (MariaDB)',
    text: 'Install MariaDB or MySQL, create the privileged user the panel connects with, and add the host.',
    href: '/docs/additional/database-hosts/mysql',
  },
  {
    icon: faDatabase,
    title: 'PostgreSQL',
    text: 'Install PostgreSQL, create the privileged user the panel connects with, and add the host.',
    href: '/docs/additional/database-hosts/postgres',
  },
  {
    icon: faLeaf,
    title: 'MongoDB',
    text: 'Install MongoDB, create a superuser, turn on authentication, and add the host with a connection string.',
    href: '/docs/additional/database-hosts/mongodb',
  },
]
</script>

# Setting up Database Hosts

Database hosts let your users create databases for their game servers directly from the panel, instead of asking you to do it manually every time. Useful for things like Minecraft plugins that need MySQL, or Node.js servers using MongoDB.

The panel connects using a privileged account and provisions a database and user per server on demand, each with isolated credentials, so no server can see another's data. You can add multiple database hosts if you want, for example, to split load across regions or server types.

Choose a database type:

<LinkCards :items="hosts" :columns="3" />
