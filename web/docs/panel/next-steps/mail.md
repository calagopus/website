---
title: Setting up Email
description: Connect the Calagopus Panel to a mail server over SMTP or sendmail, and send a test email.
---

# Setting up Email

The panel needs a mail server for [password resets](../features/auth/password-reset.md), [email verification](../features/dashboard/account.md#email-verification), [email login codes](../features/auth/login.md#email-codes) and [subuser invites](../features/server/subusers.md#inviting-a-subuser). Set it up under [**Admin → Settings → Mail**](../features/admin/settings.md#mail). Only a root admin can change it.

![Mail settings tab with the Provider dropdown open, listing None, SMTP, Sendmail Command and Filesystem](./images/mail/provider.webp)

## SMTP

Pick **SMTP** as the **Provider** and copy the settings from your mail provider. Match their encryption to **Port** and **TLS Mode**:

| Your provider says   | Port  | TLS Mode         |
| -------------------- | ----- | ---------------- |
| SSL or SSL/TLS       | `465` | **Implicit TLS** |
| STARTTLS or TLS      | `587` | **STARTTLS**     |
| nothing, local relay | `25`  | **None**         |

**Implicit TLS** encrypts the connection from the start, while **STARTTLS** connects plain and then upgrades it. If port and mode don't match, like STARTTLS on 465, sending times out or fails. Many VPS providers block outgoing port 25.

The other fields:

- **Host**: the server name, like `smtp.example.com`. The TLS certificate is checked against this name, so an IP address usually fails.
- **Username** and **Password**: your SMTP login. Leave both empty if the server doesn't need one. Gmail needs an app password.
- **From Address**: an address your provider lets you send from.
- **HELO/EHLO Domain**: leave empty. Set it to your panel's domain only if the server rejects the connection.
- **Skip Certificate Validation**: leave off, unless it's your own server with a self-signed certificate.

Changing **Host** or **Port** clears the saved username and password, so enter them again.

![SMTP form with Host smtp.example.com, Port 587, TLS Mode STARTTLS, a username, From Address and From Name](./images/mail/smtp.webp)

## Sendmail

Pick **Sendmail Command** if the panel runs as a binary or package install and the server already has a mail program like Postfix or msmtp. The Docker images only have busybox's sendmail, which passes mail on to an SMTP server anyway, so use SMTP there.

Set **Command** to the program's path, like `/usr/sbin/sendmail`, and fill in **From Address**. The panel runs it as `<Command> -i -f <From Address> -- <recipient>`. **Command** can't have extra arguments, so wrap them in a script if you need any:

```sh
#!/bin/sh
exec /usr/bin/msmtp --account=panel "$@"
```

![Sendmail Command form with Command set to /usr/sbin/sendmail, a From Address and From Name](./images/mail/sendmail.webp)

## Filesystem

Pick **Filesystem** to test without a mail server. Instead of sending, the panel saves each email as an `.eml` file in **Path**, which any mail client can open. The folder has to exist and the panel needs write access to it. In Docker, put it in a mounted volume so you can reach the files from the host.

![Filesystem form with Path set to /var/lib/calagopus/mail, a From Address and From Name](./images/mail/filesystem.webp)

## Test It

Save, then click **Send Test Email**. The dialog already has your address in it. If sending fails, the error says why. If the email lands in spam, add the SPF, DKIM and DMARC records your mail provider lists to your domain's DNS.

![Send Test Email dialog with the Email field filled in](./images/mail/test.webp)

Once it works, you can turn on **Email Two-Factor** and **Require Email Verification** under [**Admin → Settings → Application**](../features/admin/settings.md#application), and change what the emails say under [**Admin → Settings → Mail Templates**](../features/admin/settings.md#mail-templates).
