# @n8n-dev/n8n-nodes-whatsapp

![whatsapp Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-whatsapp.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-whatsapp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing whatsapp API integrations by hand.**

Every time you connect n8n to whatsapp, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to whatsapp took 5 minutes, not half a day?**

This node gives you **14+ resources** out of the box: **Users**, **Application**, **Backup Restore**, **Business Profile**, **Profile**, and 9 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-whatsapp
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-whatsapp`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **whatsapp API** → paste your API key
3. Drag the **whatsapp** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

| Resource | Operations |
|----------|------------|
| Users | POST Create-User, POST Login-User, POST Logout-User, DELETE Delete-User, GET Get-User, PUT Update-User |
| Application | POST Set-Shards, DELETE Reset-Application-Settings, GET Get-Application-Settings, PATCH Update-Application-Settings, GET Get-Media-Providers, POST Update-Media-Providers, DELETE Delete-Media-Providers |
| Backup Restore | POST Backup-Settings, POST Restore-Settings |
| Business Profile | GET Get-Business-Profile, POST Update-Business-Profile |
| Profile | GET Get-Profile-About, PATCH Update-Profile-About, GET Get-Profile-Photo, POST Update-Profile-Photo |
| Two Step Verification | DELETE Disable-Two-Step, POST Enable-Two-Step |
| Registration | POST Request-Code, POST Register-Account |
| Contacts | POST Check-Contact |
| Messages | POST Send-Message, PUT Mark-Message-As-Read |
| Groups | GET Get-All-Groups, POST Create-Group, GET Get-Group-Info, PUT Update-Group-Info, DELETE Demote-Group-Admin, PATCH Promote-To-Group-Admin, DELETE Delete-Group-Icon, GET Get-Group-Icon-Binary, POST Set-Group-Icon, DELETE Delete-Group-Invite, GET Get-Group-Invite, POST Leave-Group, DELETE Remove-Group-Participant |
| Media | POST Upload-Media, DELETE Delete-Media, GET Download-Media |
| Health | GET Check-Health, GET Get-Metrics (since v2.21.3), GET Get-App-Stats, GET Get-DB-Stats, GET Get-Support-Info |
| Certificates | POST Upload-Certificate, GET Download-CA-Certificate, DELETE Delete Webhook CA Certificate, GET Download Webhook CA Certificate, POST Upload Webhook CA Certificate |
| Default | DELETE Delete-Profile-Photo |

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from whatsapp docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official whatsapp OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **whatsapp** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the whatsapp API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
