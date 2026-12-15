export const IS_DEMO = import.meta.env.MODE === 'demo';
export const REPOSITORY_URL = 'https://github.com/LIUhui-ayy/ThermoAI-Studio';
export const DEMO_URL = 'https://liuhui-ayy.github.io/ThermoAI-Studio/';
export const WORKSPACE_STORAGE_KEY = IS_DEMO ? 'thermo-ai-demo-files-v1' : 'thermo-ai-files';

export function getGeminiApiKey(): string {
  if (IS_DEMO) throw new Error('Frontend demonstration only. Deploy locally and configure your own Gemini API key to use AI extraction.');
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error('Set GEMINI_API_KEY in .env.local and restart the local frontend.');
  return key;
}

/** Keep backend requests off GitHub Pages and resolve public assets below the repository path. */
export const apiFetch: typeof fetch = (input, init) => {
  if (IS_DEMO) {
    return Promise.reject(new Error('Frontend demonstration only. This action requires the Python backend. Follow the repository deployment guide to run the complete application locally.'));
  }
  if (typeof input === 'string' && input === '/sgte.tdb') {
    return fetch(`${import.meta.env.BASE_URL}sgte.tdb`, init);
  }
  return fetch(input, init);
};
