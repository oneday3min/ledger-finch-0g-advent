# Ledger Finch

A command-line assistant for one question that tends to survive every handoff. **Why did we change the export format?**

The demo team used CSV in D02 and moved to JSONL in D03 to preserve nested evidence and multilingual notes. A lookup returns each dated decision, its reason and its replacement. Four fictional records live in [the ledger](src/lib/decisions.ts). No personal project files are searched.

## Try it offline

Use Node 24 and npm. From the project root run

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run typecheck
npm run demo -- export
npm run demo -- storage
npm run estimate
```

The first lookup should show D03 followed by D02 with supersededBy D03. A missing decision returns an error and exit code 1. Tests use local fixtures and a mock client. The estimate reads only the two bundled public sample texts and dated prices, without any chat log.

## Optional online use

Review [the campaign rules](https://advent.0g.ai/rules), current prices and account scope first. Use a dedicated project key via ZG_API_KEY or set ZG_ENV_FILE to the path of a private dotenv file containing ZG_API_KEY outside the repository. Never publish keys, transcripts, account details or raw screenshots.

* `npm run chat` starts an interactive session. Type `/decision export` for a local lookup that stays out of the conversation log. Normal messages go to the provider.
* `npm run tool` lets the model request `lookup_decisions` with a short English keyword. Ask it to find export, explain the change and cite both IDs. Check the printed tool event. The original gift tool writes only to the local data folder.
* `npm run save` can transmit the entire demo chat and selected files after confirmation. `npm run ask` makes a fresh query. Remote recall is account-scoped. A local lookup proves no remote recall. Never run the starter clear command on a shared account.

Source ID and header are unchanged. This independent extension is based on [0G's MIT starter](https://github.com/0gfoundation/advent-of-0g-starter/tree/34a9e072bfd13e72af4003cd330c4ed4cc480818). See [LICENSE](LICENSE) and the notices in the two Project Gutenberg samples. Only offline behavior has been tested. No campaign submission or rewards are claimed.
