# ZA Media Sales Agent — Project Handover

_Evidence snapshot: 2026-12-12. This is a sanitized engineering handover, not an export of the live n8n agent or CRM._

## Scope and repository boundary

The existing repository is the AI CORE COO engineering/portfolio repository. Its root README documents the broader AI operations system and a separate non-production clinic lead-to-booking demo. The ZA Media Sales Agent is a separate n8n project and must not be represented as already implemented by that clinic demo.

This document records the verified state and release boundary for ZA Media. It does not claim that the live n8n agent definition, credentials, CRM data, or Gmail mailbox contents have been exported into GitHub.

## Intended safe operating mode

The approved draft operating mode is manual intake inside the agent conversation:

1. Accept prospect/business information supplied in the current conversation or agent Preview.
2. Qualify the supplied information and identify missing or uncertain fields.
3. Prepare outreach wording as a reviewable draft for a human.
4. Do not write to CRM, store Gmail drafts, schedule follow-ups, send messages, or activate workflows.

No automatic CRM or Gmail integration is configured in the reviewed draft. No outbound send or CRM write is authorized by this handover.

## Verified agent configuration status

- A ZA Media Sales Agent draft exists in the identified n8n project.
- The draft's structural validation returned `valid=true`, with no reported errors or missing dependencies in the recorded validation.
- The draft is configured for manual intake and draft-only assistance.
- The reviewed draft had no custom tools, tasks, or CRM/Gmail actions attached.
- The active published version is separate from the draft and was not updated or published as part of the recorded work.
- Runtime behavior is **NOT VERIFIED**. The last synthetic Preview attempt failed before generating an agent response because the provider rejected the request for organization token-rate-limit capacity. A later project report also records a separate task-quota/no-credits stop. Neither failure is evidence of a successful runtime test.

## CRM and outreach controls

- The CRM and historical outreach records have material reconciliation gaps.
- A prior read-only audit recorded 34 UAE CRM rows with `Email Sent = YES`, while operational contact fields were blank.
- A separate static prospect table and historical send evidence are not interchangeable with the operational CRM source.
- A prior Gmail audit summary recorded 37 messages across 34 UAE prospects, including duplicate pairs and a bounce. Message-to-prospect reconciliation and sender-brand reconciliation remain incomplete.
- Historical messages were reported with a ZE Outsourcing signature and a ZA Media social link, while the canonical playbook identifies ZA Media. Treat this as a brand/source discrepancy, not proof of a clean ZA Media campaign.
- Outbound activity remains frozen. Do not send follow-ups, infer consent, or change CRM send flags from historical labels alone.

## Release blockers

1. Obtain a safe, available runtime path and complete a synthetic Preview test with a recorded response.
2. Export and review the exact live/draft n8n agent definition before attempting a code/configuration sync.
3. Reconcile historical Gmail messages to each prospect using message-level recipient, timestamp, body/signature, and delivery/bounce evidence.
4. Confirm the authoritative writable CRM source before any data repair.
5. Confirm market-specific consent/compliance and suppression status before any outbound action.
6. Obtain explicit release approval before publishing the n8n draft, activating workflows, changing credentials, writing CRM data, or sending messages.

## Repository and verification status

- Repository: `enjyalkady1988155-design/enjY-ai-coo`
- Default branch: `main`
- This handover is committed on the existing migration/continuation branch, not merged to `main`.
- The repository's existing `package.json` exposes build, lint, and test scripts for the AI CORE COO application. Those scripts do not validate the live n8n ZA Media agent.
- No secrets, OAuth tokens, credential values, prospect contact lists, or message bodies are included here.

**Status: HANDOVER DOCUMENTED / AGENT NOT PRODUCTION READY / RUNTIME NOT VERIFIED.**
