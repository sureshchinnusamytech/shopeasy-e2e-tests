const fs = require('fs');
const ExcelJS = require('exceljs');

async function updateResults() {
  const workbookPath = 'TEST_CASES.xlsx';
  const jsonPath = 'automation/reports/playwright-results.json';
  if (!fs.existsSync(jsonPath)) throw new Error(`Execution results not found: ${jsonPath}`);

  const results = JSON.parse(fs.readFileSync(jsonPath, 'utf16le').replace(/^\uFEFF/, '').trim());
  const timestamp = new Date().toISOString();
  const resultById = new Map();

  const walk = node => {
    for (const spec of node.specs || []) {
      const match = String(spec.title || '').match(/SEARCH-(P|N)\d{2}/);
      if (!match) continue;
      const testStatus = spec.tests?.[0]?.results?.[0]?.status;
      const status = testStatus === 'passed' ? 'Pass' : testStatus === 'skipped' ? 'Not Run' : 'Fail';
      resultById.set(match[0], { status, detail: `${timestamp}: ${status}` });
    }
    for (const suite of node.suites || []) walk(suite);
  };
  walk(results);

  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(workbookPath);
  const sheet = workbook.getWorksheet('Test Cases');
  if (!sheet) throw new Error('Worksheet Test Cases not found');

  sheet.getRow(1).getCell(10).value = 'Test Result';
  sheet.getRow(1).getCell(11).value = 'Status (Pass/Fail)';
  sheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;
    const id = String(row.getCell(1).value || '');
    const result = resultById.get(id);
    row.getCell(10).value = result?.detail || `${timestamp}: Not Run - no execution record found`;
    row.getCell(11).value = result?.status || 'Not Run';
  });

  sheet.getRow(1).eachCell(cell => {
    cell.font = { bold: true };
  });
  sheet.views = [{ state: 'frozen', ySplit: 1 }];
  sheet.getColumn(10).width = 52;
  sheet.getColumn(11).width = 18;
  await workbook.xlsx.writeFile(workbookPath);
}

updateResults().catch(error => {
  console.error(error);
  process.exit(1);
});
