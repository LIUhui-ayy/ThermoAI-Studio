# ThermoAI Studio

An AI-assisted research workspace for literature extraction, experimental-data structuring, CALPHAD model configuration, parameter optimization and uncertainty analysis.

- **Source code:** https://github.com/LIUhui-ayy/ThermoAI-Studio
- **Frontend demonstration:** https://liuhui-ayy.github.io/ThermoAI-Studio/

> The public website deploys the frontend only. It presents the interface, module workflows and an explicitly labelled synthetic example. AI extraction and scientific calculations require local deployment of the frontend and Python backend. Walkthroughs do not execute scientific calculations. Synthetic examples are not experimental data or validated results.

## Modules

| Module | Purpose |
| --- | --- |
| Literature Agent | Inspect PDFs and extract thermodynamic knowledge using Gemini |
| Structuring Studio | Prepare phase models and experimental datasets in JSON |
| Optimization Wizard | Configure ESPEI parameter generation and assessments |
| Advanced Optimization | Configure and inspect parameter optimization |
| Uncertainty Analysis | Explore uncertainty calculation settings and outputs |
| Compute Monitor | Configure MCMC sampling and inspect traces and logs |
| Analysis & UQ | Configure property and phase-equilibrium calculations |

## Repository structure

```text
App.tsx, components/       React application and demonstration overview
runtime.ts                Demo guards and frontend request handling
bridge.py                 FastAPI backend entry point
engine_*.py               Calculation and analysis modules
backend_logic.py          Plotting helpers
pduq_core.py              Uncertainty-analysis helpers
requirements.txt          Python dependencies
.github/workflows/        GitHub Pages build and deployment
docs/                     Publication instructions and manuscript wording
```

## Local deployment

Install Node.js 22 LTS and Python in a dedicated environment. The supplied scientific source includes Python 3.10-era code; Python 3.10 is the suggested starting point. The complete scientific environment must be validated for your platform and dependency versions.

```bash
git clone https://github.com/LIUhui-ayy/ThermoAI-Studio.git
cd ThermoAI-Studio
python -m venv .venv
```

Activate the environment on Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Or on macOS/Linux:

```bash
source .venv/bin/activate
```

Install dependencies and start the backend:

```bash
python -m pip install -r requirements.txt
python -m uvicorn bridge:app --host 127.0.0.1 --port 8081
```

The API documentation is at http://127.0.0.1:8081/docs. Keep this terminal running. In another terminal, from the repository root:

```bash
npm ci
```

For AI functions, copy `.env.example` to `.env.local` and set your own `GEMINI_API_KEY`. On Windows:

```powershell
Copy-Item .env.example .env.local
```

Start the frontend:

```bash
npm run dev
```

Open http://127.0.0.1:3000. Vite proxies computation requests to the Python backend on port 8081. With the Python environment already activated, `npm run dev:full` starts both services.

**API keys:** The supplied AI functions call Gemini from the browser, so a key in a local frontend is visible to that frontend's user. Use this mode for your own local work. A shared live service needs server-side AI integration and authentication. Never publish a real key in source or a frontend bundle. `build:demo` replaces the key with an empty string and disables AI calls.

**Reference data:** `public/sgte.tdb` is an external SGTE database excluded from public Git publication and the static deployment. Obtain an appropriately licensed copy separately and place it at that path to use SGTE-assisted TDB extraction locally. Merely displaying the other interfaces does not require it. See [third-party notices](THIRD_PARTY_NOTICES.md).

**Model availability:** AI model identifiers are configured in the source components. Update them if your provider account does not support the configured model.

## Frontend demonstration

No Python backend or API key is needed:

```bash
npm ci
npm run dev:demo
```

To check the production demo:

```bash
npm run lint
npm run build:demo
npm run preview
```

The overview provides a three-step walkthrough for each module and a downloadable synthetic mixing-enthalpy example. “Explore the interface” opens the original application panels. Backend and AI actions report that local deployment is required. Demo workspace storage is separate from local-operation workspace storage.

## Publish to GitHub Pages

In **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions**. Push to `main`, or manually run **Deploy frontend demonstration** under Actions. The included workflow builds and deploys `dist`, setting the repository subpath automatically. No Gemini secret is needed on GitHub.

For another deployment path, set `VITE_BASE_PATH` when building. See the [Chinese publication checklist](docs/PUBLISH.zh-CN.md).

## Reproducibility and scope

JavaScript dependencies are recorded in `package-lock.json`. Python dependencies currently have broad version ranges; this source does not yet provide a validated, locked scientific environment. A successful frontend build does not verify numerical methods, model accuracy or backend compatibility. Supply your own licensed databases and assessment datasets for scientific work.

Temporary patch scripts, caches, empty local database files, credentials, build outputs and external SGTE data are excluded from publication. Original local files are retained.

## Code availability and license

Suggested manuscript wording is in [docs/CODE_AVAILABILITY.md](docs/CODE_AVAILABILITY.md). Confirm both links are publicly accessible before citing them.

No license for the original project code has been selected during this release preparation. Public availability does not by itself grant an open-source license. Third-party software and data retain their own terms; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
