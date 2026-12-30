# shopeasy-e2e-tests

Tests run against Chromium and the locally installed Microsoft Edge by default.
Start the application at `http://localhost:5173`, then run:

```powershell
npm test
```

To run one browser:

```powershell
npm run test:bdd -- --project=chromium
npm run test:bdd -- --project=edge
```