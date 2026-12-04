const fs = require('fs');
const { PDFDocument } = require('pdfkit');

const doc = new PDFDocument({ size: 'A4', margin: 50 });
doc.pipe(fs.createWriteStream('/E/Bitmax-Tech/frontend/.tmp-test.pdf'));

doc.addPage();
doc.fontSize(20).font('Helvetica-Bold').text('Test Heading');

doc.addPage();
doc.fontSize(14).font('Helvetica-Bold').text('Second Page');

console.log('RANGE', JSON.stringify(doc.bufferedPageRange()));
for (let i = 1; i <= 2; i++) {
  doc.switchToPage(i);
  doc.moveDown(2);
  doc.fontSize(9).fillColor('#666666').text(`Page ${i} of 2`);
}
doc.end();

doc.on('end', () => console.log('TEST_DONE'));
doc.on('error', (e) => { console.error('ERR', e); process.exit(1); });
