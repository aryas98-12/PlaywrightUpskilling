import { test, expect } from '@playwright/test'

import ExcelJS from 'exceljs'

const changeFieldDetails = { 
    fruitName: "Banana", 
    column: "Price", 
    value: 150
}
 
test('Upload download excel validation', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');
  const downloadEvent = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download' }).click();
  const download = await downloadEvent;
  const filePath = await download.path()

  // ✅ Ensure the edit finishes before upload
  await updateExcelSheet(filePath, changeFieldDetails);
  await page.locator('#fileinput').setInputFiles(filePath);
  const columnId = await page.getByText(changeFieldDetails.column).getAttribute("data-column-id");
  const desiredRow = await page.getByRole('row').filter({ has: page.getByText(changeFieldDetails.fruitName) });
  const projectPath = process.cwd()
  await page.screenshot({path: `${projectPath}/test-results/screenshot.png`}) 
  await expect(desiredRow.locator(`#cell-${columnId}-undefined`)).toContainText(changeFieldDetails.value.toString());
});

async function updateExcelSheet(filePath: string, changeFieldDetails: any) : Promise<void> {
    const workBook = new ExcelJS.Workbook()
    await workBook.xlsx.readFile(filePath)
    const worksheet = workBook.getWorksheet('Sheet1')
    if (!worksheet) {
        throw new Error('Worksheet Sheet1 not found')
    }
    changefield(worksheet, changeFieldDetails)
    await workBook.xlsx.writeFile(filePath)
}

function changefield(worksheet: ExcelJS.Worksheet, changeFieldDetails: any) : void {
    var fruitNameLocation = findLocation(worksheet, changeFieldDetails.fruitName)
    var columnLocation = findLocation(worksheet, changeFieldDetails.column)
    const cell = worksheet.getCell(fruitNameLocation.row, columnLocation.col)
    cell.value = changeFieldDetails.value
}

function findLocation(worksheet: ExcelJS.Worksheet, textValue: string) : { row: number, col: number }{
    let location = { row: -1, col: -1 }
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, cellNumber) => {
            if (String(cell.value).trim().toLowerCase() === textValue.trim().toLowerCase()) { 
                location.row = rowNumber
                location.col = cellNumber
            }
        })
    })
    if (location.row === -1 || location.col === -1) {
        console.log("Text not found")
        return { row: 0, col: 0 }
    }
    else return location
}