import ExcelJS from 'exceljs';

async function writeToExcel() {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('AddEmp');

    worksheet.columns = [
        { header: 'Employee ID', key: 'id', width: 10 },
        { header: 'First Name', key: 'firstName', width: 20 },
        { header: 'Last Name', key: 'lastName', width: 20 },
        { header: 'Job Title', key: 'jobTitle', width: 25 },
        { header: 'Department', key: 'department', width: 20 },
        { header: 'Date Joined', key: 'dateJoined', width: 15, style: { numFmt: 'mm/dd/yyyy' } },
    ];

    worksheet.addRow({
        id: 1,
        firstName: 'John',
        lastName: 'Doe',
        jobTitle: 'Software Engineer',
        department: 'Engineering',
        dateJoined: new Date(2021, 4, 12),
    });

    worksheet.addRow({
        id: 2,
        firstName: 'Jane',
        lastName: 'Smith',
        jobTitle: 'Product Manager',
        department: 'Product',
        dateJoined: new Date(2022, 6, 22),
    });

    worksheet.addRow({
        id: 3,
        firstName: 'Bob',
        lastName: 'Johnson',
        jobTitle: 'QA Tester',
        department: 'Quality Assurance',
        dateJoined: new Date(2020, 11, 5),
    });

    await workbook.xlsx.writeFile('../data/Ohrm.xlsx');
    console.log('Data written to Excel file successfully.');
}

writeToExcel().catch((error) => {
    console.error('Error writing to Excel:', error);
});
