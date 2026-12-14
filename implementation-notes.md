# Implementation notes

## Source requirements represented in this foundation
- Public website and private operations portal are separate environments.
- UCF's eleven roles are represented as a role enum.
- Beneficiary lifecycle is designed around application, assessment, committee decision and scholarship records.
- Form submissions have unique references, version numbers, statuses and JSON payloads.
- Audit events are first-class records.
- Academic records and visits are linked to beneficiaries.

## Deliberate implementation limits
- No production authentication is enabled yet.
- No real child/guardian data should be loaded.
- No automated scholarship awarding: assessment score is supporting evidence only; authorized UCF committee members decide.
- Financial thresholds, signatories, compensation policy and retention schedules require UCF approval.
- The starter schema is a first migration baseline and will be expanded domain by domain.
