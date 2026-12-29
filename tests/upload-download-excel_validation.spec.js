const {test, expect} = require('@playwright/test');
const ExcelJS = require('exceljs');


async function readExcel(worksheet, searchText) {
    let output = {row:-1, column:-1};
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            // console.log(cell.value);
            if ( cell.value === searchText) {
                output.row=rowNumber;
                output.column=colNumber;
            }
        })
    }
    )
    return output;
}
async function writeExcelTest(searchText, replaceText, changeAnyRowColumnPosition, filePath) {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet('Sheet1');
    
    const output = await readExcel(worksheet, searchText);
    const cell = worksheet.getCell(output.row, output.column+changeAnyRowColumnPosition.colChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
    
}

// writeExcelTest("Papaya",387,{rowChange:0,colChange:2},"/Users/omkar/Downloads/excelDownloadTest.xlsx");

test("upload download excel validation", async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const searchText = "Papaya"
    const replaceValue = '387';
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', {name: 'Download'}).click();
    await downloadPromise;
    writeExcelTest(searchText,replaceValue,{rowChange:0,colChange:2},"/Users/omkar/Downloads/download.xlsx");

    await page.locator("#fileinput").click();
    // below setInputFiles method only works when the ui component has the type="file" attribute as file
    await page.locator("#fileinput").setInputFiles("/Users/omkar/Downloads/download.xlsx");

    const textLocator = page.getByText(searchText);
    
    const expectedLocator = page.getByRole('row').filter({has: textLocator});
    await expect(expectedLocator.locator("#cell-4-undefined")).toContainText(replaceValue);
})