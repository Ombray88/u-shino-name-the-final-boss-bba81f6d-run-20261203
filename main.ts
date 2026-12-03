import * as fs from 'node:fs/promises';
import * as path from 'node:path';

// Writes the final boss name entry to the specified output directory
const BOSS_NAME = 'Sovereign of Horizons';

async function main() {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  await fs.mkdir(outputDir, { recursive: true });
  const outputPath = path.join(outputDir, 'entry.txt');
  await fs.writeFile(outputPath, BOSS_NAME, 'utf-8');

  console.log(`Successfully wrote entry name "${BOSS_NAME}" (${BOSS_NAME.length} chars) to ${outputPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
