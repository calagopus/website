---
title: Users
description: Manage every user account on the panel, assign roles, reset passwords, disable two-factor, and impersonate users for support.
---

# Users

**Users** under **Users & Access** lists every account on the panel. Each row shows the user's avatar, ID, Username, Role, and Created date. The ID opens the [user view](#user-view), and the role links to its page under [Roles](./roles.md).

Two icons next to the username tell you the account's state at a glance: a crown marks admins, and a lock shows whether two-factor authentication is enabled (green closed lock) or not (red open lock).

![Admin user list](./images/users/list.webp)

Next to **Create** (requires `users.create`) sits **Find by External ID** (requires `users.read`). Enter the external identifier, for example one set by your billing system, and hit **Search**. A **User Found** card shows the matching username, email, and role with a **View User** button. If nothing matches, you get "No user found with that external ID."

## Creating a User

Click **Create** (or go to `/admin/users/new`) and fill in the form:

![Create User form with username, email, names, language, role, password, and Admin, Frozen, and Suspended toggles](./images/users/create-form.webp)

| Field                          | Notes                                                                                                                                                                                                          |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Username**                   | Required. 3 to 48 characters of letters, numbers, and underscores (15 before Panel 1.2.10).                                                                                                                    |
| **Email**                      | Required.                                                                                                                                                                                                      |
| **First Name** / **Last Name** | Optional.                                                                                                                                                                                                      |
| **Language**                   | Required. The user's panel language.                                                                                                                                                                           |
| **Role**                       | Optional; only shown to root admins. See [Roles](./roles.md).                                                                                                                                                  |
| **External ID**                | Optional identifier for linking external systems.                                                                                                                                                              |
| **Password**                   | Required when creating. When updating, leave it empty to keep the current one. Since Panel 1.2.11 the dice button next to it opens the [password generator](../server/startup.md#generating-a-password).       |
| **Admin**                      | Only shown to root admins. "Admin users have full, unrestricted access to everything on the panel." Saving with this on asks for confirmation first ("Are you sure you want to grant **name** admin access?"). |
| **Frozen**                     | "Frozen users cannot make any changes to their account information."                                                                                                                                           |
| **Suspended**                  | "Suspended users cannot access the panel in any meaningful way."                                                                                                                                               |

Finish with **Save** (returns to the list) or **Save & Stay**.

::: info
Role-based admins are limited here: only root admins (accounts with the **Admin** toggle) can assign roles, grant **Admin**, or change another user's email and password, and a role-based admin cannot save changes to a root admin at all. Since Panel 1.2.7 those root admin powers also need a browser session: through an API key, even a root admin's, none of them work, and a password or email can only be changed for your own account from a session.
:::

## User View

Clicking a user opens their view. Tabs appear based on your [admin permissions](../dashboard/permissions.md#admin-permissions):

| Tab         | Requires            |
| ----------- | ------------------- |
| General     | -                   |
| Servers     | `servers.read`      |
| OAuth Links | `users.oauth-links` |
| Activity    | `users.activity`    |

### General

The **Update User** form, the same fields as [creating a user](#creating-a-user), followed by a row of admin actions:

![Update User form with admin actions](./images/users/general.webp)

| Button                        | Requires                   | What it does                                                                                                                                                                                                          |
| ----------------------------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Disable Two Factor**        | `users.disable-two-factor` | Clears the user's authenticator app and email two-factor, along with their recovery codes, after a confirmation. Only enabled when the user actually has one of those on. It does **not** remove their security keys. |
| **Send Password Reset Email** | `users.email`              | Emails the user a password reset link after a confirmation.                                                                                                                                                           |
| **Verify Email**              | `users.email`              | Marks the user's email address as verified without them having to open the emailed link. Disabled once the address is already verified.                                                                               |
| **Impersonate**               | `users.impersonate`        | Switches your session to this user, see [below](#impersonation).                                                                                                                                                      |
| **Delete**                    | `users.delete`             | Deletes the user after a confirmation.                                                                                                                                                                                |

These changes also reach the user's open console and SFTP/SSH sessions on every node. Suspending them, toggling **Admin**, changing their role or disabling their two-factor makes Wings fetch their permissions again, and whatever access they lost ends there and then; a suspended user is disconnected everywhere. Setting a new password or deleting the user closes all of their sessions outright. See [When access changes](../../../about/security.md#when-access-changes).

### Servers

Every server the user has access to, with the same columns as the admin [Servers](./servers.md) list. The **Only show users' owned servers** switch narrows the list to servers they own, hiding ones where they're only a [subuser](../server/subusers.md). Since Panel 1.2.11 the rows can be selected (checkboxes, drag, `Ctrl+A`, or click while holding `S`), which opens the same [bulk action bar](./servers.md#bulk-actions) as the main server list.

![User Servers tab listing two servers with status, node, owner, and allocation](./images/users/servers.webp)

### OAuth Links

The user's connections to [OAuth providers](./oauth-providers.md): ID, OAuth Provider, Identifier, Last Used, and Created. **Add** (shown with `oauth-providers.read`, since it lists providers; the write itself falls under this tab's `users.oauth-links`) opens a modal where you pick the provider and enter the user's **Identifier** at that provider; right-click a row to **Remove** a link. The user-facing side of this list is their [OAuth Links](../dashboard/oauth-links.md) page.

![User OAuth Links tab listing a GitHub link with its identifier and an Add button](./images/users/oauth-links.webp)

### Activity

The user's account audit log, the same one they see on their own [Activity](../dashboard/activity.md) page: source (**Web** or **API**), Event, IP, and When, with an info button for entries carrying extra metadata. For the panel-wide admin log, see [Activity](./activity.md).

![User Activity tab listing events such as auth:success and api-key:create, paginated](./images/users/activity.webp)

## Impersonation

**Impersonate** on the General tab logs you in as the user and drops you on their dashboard, so you can reproduce what they see. A banner stays at the top the whole time: "You are currently impersonating a user. Please be aware that your actions may affect the impersonated user's account." While impersonating, the sidebar account menu shows **Stop Impersonating** in place of **Logout**; use it to return to your own session.

![Servers page showing the impersonation warning banner while viewing as the impersonated user](./images/users/impersonation-banner.webp)

<img src="./images/users/stop-impersonating.webp" width="200" alt="User menu open with the Stop Impersonating option" />

Everything you do while impersonating is written to the activity logs with an "Impersonated by ..." marker next to the actor, so the audit trail always shows who really acted.

::: warning
You cannot impersonate yourself. Root admins can impersonate anyone, including other root admins; role-based admins cannot impersonate root admins, and can only impersonate users whose role permissions are a subset of their own. Since Panel 1.2.7, impersonating a root admin needs a root admin signed in with a session, and through an API key the target's role must also fit within the key's permissions. Otherwise the panel answers "cannot impersonate this user".

While impersonating you cannot change the user's credentials or settings: password, email, password login, two-factor, security keys, SSH keys, API keys and account settings all answer "this cannot be modified while impersonating".
:::
