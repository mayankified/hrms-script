import fs from 'fs/promises';
import { transform } from './transformer.mjs'; 
import prettier from 'prettier'; 

const INPUT_FILE = 'input.tsx';
const OUTPUT_FILE = 'output.tsx';

async function run() {
  console.log(`[INFO] Reading code from ${INPUT_FILE}...`);
  try {
    
    const originalCode = await fs.readFile(INPUT_FILE, 'utf-8');
    await fs.writeFile(OUTPUT_FILE, "", 'utf-8');

    
    const uglyCode = await transform(originalCode);

    
    const prettyCode = await prettier.format(uglyCode, {
      parser: "babel-ts", 
      singleQuote: true,
      jsxSingleQuote: true,
      printWidth: 80,
    });

    
    await fs.writeFile(OUTPUT_FILE, prettyCode, 'utf-8');

    console.log(`[SUCCESS] Wrote *formatted* code to ${OUTPUT_FILE}!`);
    console.log('---');
    console.log('You can now copy the code from output.tsx.');

  } catch (error) {
    console.error(`[FAILED] An error occurred:`, error.message);
    process.exit(1);
  }
}


run();