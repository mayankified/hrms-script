import fs from 'fs/promises';
import prettier from 'prettier';

const INPUT_FILE = 'input.tsx';
const OUTPUT_FILE = 'output.tsx';




const cardPaddingRegex = /className="card shadow-sm border-0 p-4" id="([\w-]+)"/g;
const cardPaddingReplacement = 'className="card shadow-sm border-0" id="$1"';

const tableWrapperRegex = /className="table-responsive mx-n1 px-1"/g;
const tableWrapperReplacement = 'className="table-hrms"';

const actionThRegex = /className="sort text-end align-middle pe-0" id="action"/g;
const actionThReplacement = 'className="sort align-middle pe-0" id="action"';

const actionTdRegex1 = /className="align-middle white-space-nowrap text-md-end pe-0"/g;
const actionTdReplacement1 = 'className="align-middle white-space-nowrap pe-0"';
const actionTdRegex2 = /className="align-middle text-end pe-0"/g;
const actionTdReplacement2 = 'className="align-middle pe-0"';
const actionTdRegex3 = /className="align-middle white-space-nowrap text-end pe-0"/g;
const actionTdReplacement3 = 'className="align-middle white-space-nowrap pe-0"';

const spanRegex = /<span className="fs-9 form-label">#<\/span>/g;
const spanReplacement = '<span className="fs-9 form-label text-white text-center w-full">#</span>';

const checkboxRegex = /(<div className="form-check mb-0 fs-8">\s*<input[\s\S]*?<\/div>)/g;
const checkboxReplacement = (match) => {
  return match.replace(
    '<div className="form-check mb-0 fs-8">',
    '<div className="form-check mb-0 fs-8 flex justify-end">'
  );
};

const thAlignRegex = /className="white-space-nowrap fs-9 align-left ps-0"/g;
const thAlignReplacement = 'className="white-space-nowrap fs-9 ps-0"';






const actionBarRegex = /<div className="(d-flex align-items-center justify-content-end my-3|row g-2 align-items-center justify-content-between my-2|d-flex align-items-center justify-content-end my-1|d-flex flex-wrap align-items-center justify-content-end my-3)">([\s\S]*?)<\/div>/g;


const actionBarReplacement = `
{/* ======================================================================================





======================================================================================

<div className="$1">$2</div>

*/}
`;

async function main() {
  console.log(`[INFO] Reading code from ${INPUT_FILE}...`);
  try {
    let originalCode = await fs.readFile(INPUT_FILE, 'utf-8');
    let newCode = originalCode;


    newCode = newCode.replace(cardPaddingRegex, cardPaddingReplacement);
    newCode = newCode.replace(tableWrapperRegex, tableWrapperReplacement);
    newCode = newCode.replace(actionThRegex, actionThReplacement);
    newCode = newCode.replace(actionTdRegex1, actionTdReplacement1);
    newCode = newCode.replace(actionTdRegex2, actionTdReplacement2);
    newCode = newCode.replace(actionTdRegex3, actionTdReplacement3);
    newCode = newCode.replace(spanRegex, spanReplacement);
    newCode = newCode.replace(checkboxRegex, checkboxReplacement);
    newCode = newCode.replace(thAlignRegex, thAlignReplacement);


    newCode = newCode.replace(actionBarRegex, actionBarReplacement);

    if (newCode === originalCode) {
      console.log("[INFO] No changes were needed.");
    }


    // const prettyCode = await prettier.format(newCode, {
    //   parser: 'babel-ts',
    //   singleQuote: true,
    //   jsxSingleQuote: true,
    //   printWidth: 80,
    // });

    await fs.writeFile(OUTPUT_FILE, newCode, 'utf-8');
    console.log(`[SUCCESS] Wrote *formatted* code to ${OUTPUT_FILE}!`);
    console.log('---');
    console.log('You can now copy the code from output.tsx.');

  } catch (error) {
    console.error(`[FAILED] An error occurred:`, error.message);
    process.exit(1);
  }
}

main().catch(console.error);