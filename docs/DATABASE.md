# Firestore schema (Google Firebase)

| Collection | Document | Fields |
|------------|----------|--------|
| `users` | `{uid}` | accountId, email, fullName, status, amlProgress, amlSteps[], balanceKzt, balanceUsd |
| `withdrawals` | auto | userId, amountKzt, method, destination, fees*, status, statusMessage, feeAcknowledged, timestamps |
| `escrowCases` | auto | userId, title, progressPct, status, amountKzt |
| `documentRequests` | auto | userId, type, title, status, feeKzt, note |
| `supportMessages` | auto | userId, role, text, createdAt |
| `complianceInquiries` | auto | userId, topic, message, regulatorInfo, status |
| `auditLog` | auto | actor, action, entityType, entityId, meta, createdAt |
| `feeSchedule` | `current` | version, items[] (public read) |

## Cloud SQL (optional)

For reporting/analytics, enable Firebase Extension «Stream Firestore to BigQuery» or replicate critical tables to Cloud SQL PostgreSQL on GCP.

## Compliance notes

- `feeAcknowledged` must be `true` on withdrawal create (enforced in rules + API).
- Admin cannot set statuses outside the allowed enum (API validation).
- No collection for «hidden fees» or fake regulator PDFs.
