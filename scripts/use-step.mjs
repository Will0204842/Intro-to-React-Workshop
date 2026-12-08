// Presenter-only convenience: restore any completed milestone during live coding.
import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const steps = ['00-static','01-state','02-add','03-solve','04-remove'];
const choice = Number(process.argv[2]);
if (!Number.isInteger(choice) || choice < 0 || choice >= steps.length) {
  console.error('Usage: npm run step -- 0|1|2|3|4');
  process.exit(1);
}
const project = process.cwd();
const source = resolve(project, 'checkpoints', `${steps[choice]}.jsx`);
const dest = resolve(project, 'src', 'App.jsx');
if (!existsSync(source)) {
  console.error('Run this command from the project folder.');
  process.exit(1);
}
copyFileSync(source, dest);
console.log(`Now showing checkpoint ${choice} (${steps[choice]}). App.jsx updated.`);
