import ExcelJS from 'exceljs';
import fs from 'fs';
import mysql from 'mysql';

async function readExcelData() {
    let workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile('../data/Ohrm.xlsx');
    
    let worksheet = workbook.getWorksheet('AddEmp');
    
    if (!worksheet) {
        throw new Error('Worksheet AddEmp not found');
    }

    const rowCount = worksheet.rowCount;
    const colCount = worksheet.columnCount;

    for (let r = 1; r <= rowCount; r++) {
        for (let c = 1; c <= colCount; c++) {
            console.log(worksheet.getRow(r).getCell(c).value);
        }
    }
}

readExcelData().catch(console.error);
