---
title: MySQL (MariaDB) Database Host
description: Install and configure a MariaDB or MySQL server as a Calagopus database host, so users can create databases for their game servers from the panel.
---

# MySQL (MariaDB)

Set up a MariaDB (or MySQL) server as a database host in the Calagopus Panel, so your users can create databases for their game servers directly from the panel.

::: info
The panel connects to this host using a privileged account to provision databases and users on demand. Each game server then receives its own isolated credentials.
:::

## Installation

Pick how you want to run it:

::::tabs key:dbhost
=== Docker Compose

Create a directory for the service and enter it:

```bash
sudo mkdir mariadb && cd mariadb
```

Create a `compose.yaml` with `sudo nano compose.yaml` and the following content:

```yaml
services:
  mariadb:
    image: mariadb:12
    restart: unless-stopped
    environment:
      MARIADB_ROOT_PASSWORD: <strong-root-password>
    volumes:
      - ./data:/var/lib/mysql
    ports:
      - '0.0.0.0:3306:3306'
```

Start the service, then open a shell inside the container to continue with user setup. The `ports` entry already accepts connections from the panel and Wings nodes.

```bash
sudo docker compose up -d
sudo docker compose exec mariadb mariadb -u root -p
```

=== APT (Debian / Ubuntu)

```bash
sudo apt update
sudo apt install -y mariadb-server
sudo systemctl enable --now mariadb
```

Run the interactive security script to set a root password, remove anonymous users, and disable remote root login:

```bash
sudo mariadb-secure-installation
```

By default, MariaDB only listens on `127.0.0.1`. To accept connections from the panel and Wings nodes, edit `/etc/mysql/mariadb.conf.d/50-server.cnf`:

```ini
[mysqld]
bind-address = 0.0.0.0
```

Restart MariaDB and connect as root:

```bash
sudo systemctl restart mariadb
sudo mariadb -u root -p
```

=== RPM (RHEL / Fedora / Rocky / Alma)

```bash
sudo dnf install -y mariadb-server
sudo systemctl enable --now mariadb
```

Run the interactive security script:

```bash
sudo mariadb-secure-installation
```

By default, MariaDB only listens on `127.0.0.1`. To accept connections from the panel and Wings nodes, edit `/etc/my.cnf.d/mariadb-server.cnf`:

```ini
[mysqld]
bind-address = 0.0.0.0
```

Restart MariaDB and connect as root:

```bash
sudo systemctl restart mariadb
sudo mariadb -u root -p
```

::::

## Creating the Panel User

Inside the MariaDB shell you just opened, create a dedicated account that the panel uses to provision user databases:

::: danger
The user below can connect from **any IP address** (`%`). Use a long, randomly generated password; a weak password on an exposed port is a serious security risk.
:::

```sql
CREATE USER 'calagopus'@'%' IDENTIFIED BY '<strong-password>';
GRANT ALL PRIVILEGES ON *.* TO 'calagopus'@'%' WITH GRANT OPTION;
FLUSH PRIVILEGES;
```

::: info
`WITH GRANT OPTION` is required so the panel can create per-game-server users and grant them access to their individual databases.
:::

## Adding the Host to the Panel

1. Go to [**Admin → Database Hosts → Create**](../../panel/features/admin/database-hosts.md#creating-a-database-host).
2. Change the Credential Type to **Details**.
3. Fill in the form:

| Field        | Value                                         |
| ------------ | --------------------------------------------- |
| **Name**     | A friendly label, e.g. `MariaDB`              |
| **Host**     | IP address or hostname of the database server |
| **Port**     | `3306`                                        |
| **Username** | `calagopus`                                   |
| **Password** | The password you set above                    |

![Create Database Host form with MySQL type, username, password, host, and port 3306 fields](./files/mysql.webp)

4. Click **Save**. You will be able to verify the connection afterwards.

## Making the Database Host Show Up for Users

Users only see a database host once it's added to their server's location or node. To add it to a location:

1. Go to [**Admin → Locations**](../../panel/features/admin/locations.md#database-hosts) and click on the location you want to add the database host to.
2. Click the **Database Hosts** tab at the top.
3. Click **Add** and select the database host you just created from the dropdown, then submit.

![Create Location Database Host dialog with a Database Host dropdown over the location's database host list](./files/location.webp)

::: info
For further reference on MariaDB configuration, see the [official MariaDB documentation](https://mariadb.com/docs/).
:::
