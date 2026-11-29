---
title: Panel Extensions
description: 'Extend the Calagopus panel with native Rust extensions: installing, developing, and publishing extensions plus core concept guides.'
---

# Extensions

Extensions add backend logic, frontend UI and database migrations to the Panel, and can hook into most of its systems. For how they fit into the Panel's architecture, see the [Technical Overview](../overview.md#technical-overview).

## Using Extensions

For operators running a Panel:

| Guide                                                             | What it covers                                                         |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------- |
| [Installing Extensions](./installing-extensions.md)               | Install a `.c7s.zip` extension                                         |
| [Disabling Extensions](./disabling-extensions.md)                 | Turn an extension off without uninstalling or recompiling it           |
| [Uninstalling Extensions](./uninstalling-extensions.md)           | Remove an extension, and what happens to its data                      |
| [Switching to the Heavy Image](./switching-to-the-heavy-image.md) | Move to the `:heavy` Docker image, which supports extensions           |
| [Patching and Adding Translations](./patching-translations.md)    | Override the Panel's translations or add a language on the heavy image |

## Building Extensions

In the order you need them:

| Guide                                                             | What it covers                                                               |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| [Development Environment](./dev-environment.md)                   | Set up a local environment for building extensions                           |
| [Extension File Structure](./file-structure.md)                   | How an extension is laid out across its frontend, backend and database parts |
| [Getting your Extension ready](./getting-your-extension-ready.md) | Checks and packaging steps that produce the `.c7s.zip` users install         |

## Concepts

Guides for each part of the extension API, grouped by where the code runs.

### Backend

| Guide                                                                                          | What it covers                                                                |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| [Routing](./concepts/routing.md)                                                               | Register backend HTTP routes and wire the frontend to them                    |
| [Permissions](./concepts/permissions.md)                                                       | Gate routes and UI behind your own permission keys                            |
| [Settings](./concepts/settings.md)                                                             | Store extension configuration in the Panel settings system                    |
| [Events](./concepts/events.md)                                                                 | Run code when Panel events fire                                               |
| [Extending Models](./concepts/extending-models.md)                                             | Add fields to the Panel's models and API objects                              |
| [Background Tasks and Shutdown Handlers](./concepts/background-tasks-and-shutdown-handlers.md) | Run work on a schedule and clean up when the Panel shuts down                 |
| [CLI Commands](./concepts/cli-commands.md)                                                     | Add commands to the Panel command line                                        |
| [Activity Logging](./concepts/activity-logging.md)                                             | Write audit log entries operators can see                                     |
| [Email Templates](./concepts/email-templates.md)                                               | Add or override the templates emails are rendered from                        |
| [File Storage](./concepts/file-storage.md)                                                     | Store and serve files on local disk or an S3-compatible bucket                |
| [Update Checks and Extension Calls](./concepts/update-checks-and-extension-calls.md)           | Implement the `check_for_updates` and `process_call` hooks                    |
| [Speaking Game Protocols](./concepts/speaking-game-protocols.md)                               | Query the game inside a server directly over TCP or UDP                       |
| [Index HTML Variables](./concepts/index-html-variables.md)                                     | Put backend values into the Panel's `index.html` and allow sources in its CSP |

### Frontend

| Guide                                            | What it covers                                                                                                |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| [Mounting UI](./concepts/mounting-ui.md)         | Render your React components inside Panel pages                                                               |
| [Frontend API Calls](./concepts/frontend-api.md) | Call your backend routes from React components                                                                |
| [Forms](./concepts/forms.md)                     | Add fields to the Panel's existing forms                                                                      |
| [Toasts](./concepts/toasts.md)                   | Show transient feedback to the user                                                                           |
| [Quick Actions](./concepts/quick-actions.md)     | Add entries, categories and prefix modes to the command palette (`Mod+Space`)                                 |
| [File Manager](./concepts/file-manager.md)       | Add slots, context menu items, file icons and custom editors to the file manager                              |
| [Frontend Events](./concepts/frontend-events.md) | Change or cancel toasts, websocket frames, API requests, clipboard use and more before the Panel acts on them |
| [Icons](./concepts/icons.md)                     | Pass icons in any form and replace the Panel's own icons                                                      |
| [User Settings](./concepts/user-settings.md)     | Store per-user preferences that sync across devices                                                           |
| [Translations](./concepts/translations.md)       | Declare and use translated strings                                                                            |

### Look and Feel

| Guide                                          | What it covers                                                                     |
| ---------------------------------------------- | ---------------------------------------------------------------------------------- |
| [Theming](./concepts/theming.md)               | Restyle the Panel through the Mantine theme, CSS variables and hookable components |
| [File Overrides](./concepts/file-overrides.md) | Replace a whole Panel frontend file with your own at build time                    |

## Installation Methods

Extensions can be installed in three ways:

- Docker-based installation (requires `:heavy` or `:nightly-heavy` image)
- Development environment installation
- Manual `.c7s.zip` placement into the extensions directory

See [Installing Extensions](./installing-extensions.md) for full instructions.

## Structure Overview

An extension has up to three parts:

- Frontend (React-based UI layer)
- Backend (Rust-based logic layer)
- Database migrations (optional)

For a complete breakdown of directories, required files, package naming, and extension entrypoints, see [Extension File Structure](./file-structure.md).
