# Advent of 0G — Ledger Finch progress

Ledger Finch is a personal decision-history demo built on the MIT-licensed 0G starter. It uses an original fictional decision ledger and a local lookup function. This public snapshot deliberately excludes the API key, raw conversation log, personal project files, and dependency cache.

2026-12-30: The participant made 10 genuine 0GM-2.0 requests from the demo, including an initial letter and a multi-turn conversation. The local log contains 20 messages (10 user and 10 assistant). The console confirmed 10 requests, but no doors were stamped when checked. No private prompts or answers are included here.

Offline validation: TypeScript type check and 22/22 tests passed. The decision export returns D03 (JSONL) and D02 (CSV); the supplied public-domain sample pair was estimated at 85,442 tokens. This is a local estimate, not evidence of a completed server memory save. The other doors remain unverified; no claim of completion or prize eligibility is made.

See README.md for setup and the original licensed starter reference. This is a personal demo; do not expose your own API key or logs when running it.
