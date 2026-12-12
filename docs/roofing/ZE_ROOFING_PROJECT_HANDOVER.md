# ZE Roofing — Project Handover and Automation Status

_Last evidence snapshot: 2026-12-04. This document is an operational handover, not an export of the live n8n workflow definitions._

## Scope

ZE Roofing is an email-led roofing lead acquisition and reply-handling automation project. The intended operating model is to classify inbound replies, apply tenant and approval controls, prepare draft responses, log outcomes, and keep outbound side effects gated.

## System components identified

- n8n project: ZE Roofing automation workspace.
- Gmail: inbound reply trigger and draft-reply actions.
- n8n Data Tables: outreach queue, suppression list, reply logs, and approval-related staging.
- Approval controls: duplicate checks, approval queue checks, and fail-closed behavior.
- GitHub: this repository is the central engineering/portfolio repository; this document records the Roofing handover separately from the non-production clinic demo already documented in the root README.

## Workflow inventory

The following workflow identifiers were recorded during the prior project audit:

| Workflow | Recorded purpose | Last known state |
|---|---|---|
| ZE Roofing Reply Classifier | Inbound reply verification and classification | Inactive / not published |
| Roofing Gmail Reply Audit | Read-only Gmail reply audit | Read-only |
| ZE Roofing Acquisition OS Hardened V2 | Older acquisition workflow | Inactive; not approved for activation |
| Approval gate workflow | Approval-related control path | Not independently revalidated in this snapshot |

Workflow IDs and credential identifiers are intentionally omitted from this public handover.

## Controls and verified configuration

- The project owner confirmed the official ZE Roofing mailbox during the prior audit.
- The reply-classifier workflow includes a runtime Gmail identity check against the confirmed mailbox.
- A tenant-mapping flag was changed to true after that explicit confirmation.
- The fail-closed gate remains part of the workflow path.
- The workflow was not activated or published as part of that change.
- No live outbound email send was authorized or performed in the recorded work.

## Known verification gaps

- The n8n workflow export/read operation was unavailable during the latest GitHub upload attempt; therefore this repository does not contain the live workflow JSON.
- The historical execution inspected during the prior audit used pinned/synthetic data and carried an older tenant-mapping value. It is not proof of a current live Gmail-trigger execution.
- The prior n8n test attempt returned a trial-expired error. Current billing/plan status has not been verified.
- Outreach queue records included entries marked draft_created, but the corresponding Gmail draft IDs could not be retrieved in the earlier audit. Those records must not be treated as proof that drafts exist.
- No successful end-to-end live Gmail trigger test has been established by the recorded evidence.
- The workflow current active/published state must be re-read from n8n before any production operation.

## Safety / release criteria

Do not activate or publish the workflow until all of the following are evidenced:

1. Export and review the current workflow definition from n8n.
2. Confirm the runtime Gmail identity using a fresh, non-pinned trigger execution.
3. Run a safe test that cannot send external email or mutate production lead data.
4. Verify the exact Gmail draft IDs for any queue entries marked draft_created.
5. Verify suppression and approval checks on representative cases.
6. Confirm current n8n plan/entitlement permits the required execution mode.
7. Obtain explicit production-release approval before activation or outbound sending.

## Current repository status

This file is a sanitized status/handover record only. It does not claim that the live n8n workflows, credentials, customer records, or Gmail data have been exported or uploaded. Secrets, tokens, OAuth material, customer data, and mailbox contents must never be committed to this repository.

## 2026-12-12 — Recovery checkpoint and outstanding release blockers

### Newly verified local recovery package
- A handover archive was created on the authorized Windows device at `D:\Enjy_Workspace\Downloads\ZE_n8n_Workflows_Handover_20261212.zip`.
- Recorded size: 250,908 bytes. Recorded SHA-256: `fdd31c965417207da459f53f90ec93d41996732c9be055cc28a5a12f0181fc62`.
- Package validation recorded: outer ZIP CRC PASS; nested ZIP CRC PASS; 18 cloud workflow JSON files; 117 legacy mixed workflow JSON files; 2 local workflow exports, both inactive; six payload hashes verified.
- The package intentionally excludes CRM/lead datasets, database files, and credential stores. It has not been uploaded to this public repository.

### Current access and repository boundary
- On 2026-12-12, Desktop Commander reported the registered device `Fattouh` as offline (last seen 30 minutes earlier). Local project inspection, package transfer, and local tests are therefore blocked until the device reconnects.
- The local `ZE_Outsource` directory was previously confirmed not to be a Git repository; GitHub CLI was not installed. No local project source push is evidenced.
- This GitHub file remains a sanitized handover only. The repository does not contain the recovered n8n workflow exports or a complete runnable project.
- The separate canonical repository path recorded in Notion as `alkadyenjy2/ze-outsourcing-ai-ops` returned GitHub 404 through the connected integration during this checkpoint; its accessibility and current contents are UNVERIFIED. Do not infer that it was updated.

### Remaining work — RELEASE HOLD
1. Reconnect the authorized Windows device and inspect the source trees and archive contents selectively.
2. Complete secret and PII scanning before any public upload; prior credential-object counts were 96 in the cloud archive and 222 in the legacy archive, and the prior key-pattern scan was not a complete secrets audit.
3. Select only verified Roofing workflows; review nodes, webhooks, credential references, external writes, tenant boundaries, idempotency, suppression and approval gates.
4. Restore n8n Cloud execution entitlement or establish a verified local test environment; current n8n execution access is not proven.
5. Import only reviewed workflows into a non-production target, remap credentials without exporting secrets, run synthetic tests, and verify results.
6. Upload only sanitized source and approved workflow artifacts to the confirmed canonical GitHub repository; run tests and verify commit/file readback.
7. Keep all workflows inactive and outbound email disabled until explicit production approval and end-to-end acceptance evidence exist.

### Safety disposition
No workflow import, activation, publication, live execution, outbound email, or production data write is evidenced by this checkpoint. The recovered archive exists on the local device only; no download/share link is claimed.
