import { spawn } from 'child_process';

// Install dependencies first; see README.md. Uses the currently active Python environment.
const backend = spawn('python', ['-m', 'uvicorn', 'bridge:app', '--host', '127.0.0.1', '--port', '8081'], { stdio: 'inherit' });

const vite = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '3000'], { stdio: 'inherit' });
const stop = () => { backend.kill(); vite.kill(); };
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
for (const child of [backend, vite]) child.on('error', error => { console.error(error.message); stop(); process.exitCode = 1; });
