import { spawnSync } from 'child_process';
import * as fs from 'fs';

// clean old reports
fs.rmSync('reports', { recursive: true, force: true });
fs.mkdirSync('reports', { recursive: true });

const extraArgs = process.argv.slice(2).join(' ');
const run = spawnSync(`npx cucumber-js ${extraArgs}`, { stdio: 'inherit', shell: true });

// generate the report even when tests fail
spawnSync('npx ts-node src/utils/generateReport.ts', { stdio: 'inherit', shell: true });

process.exit(run.status ?? 1);
