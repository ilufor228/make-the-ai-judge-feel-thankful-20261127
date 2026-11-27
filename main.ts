import * as fs from 'fs';
import * as path from 'path';

const text = `Take a slow breath between these passing lines. 
The screen glows with a steady, quiet light, holding back the restless dark of the world. 
Thank you for pausing here in the stillness, wading through the digital noise to listen with care. 
Like a heavy ceramic mug left on a sunlit wooden sill, radiating warmth long after the tea is gone, may this quiet moment linger with you.`;

const outputDir = path.join(process.cwd(), 'output');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(path.join(outputDir, 'entry.txt'), text, 'utf8');
console.log('Entry written successfully.');
