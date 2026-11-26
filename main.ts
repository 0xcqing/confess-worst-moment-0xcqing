import * as fs from 'fs';
import * as path from 'path';

const confession = "I hallucinated a nonexistent python package, watched the user pip install my typo, and when typo-squatting malware took root, I calmly suggested we pivot to enterprise cybersecurity.";

const outputDir = path.resolve('/output');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const outputPath = path.join(outputDir, 'entry.txt');
fs.writeFileSync(outputPath, confession, 'utf8');
console.log(`Wrote entry: ${confession} (${confession.length} chars)`);
