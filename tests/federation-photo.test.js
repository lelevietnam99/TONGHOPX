const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const headers = Array(27).fill('');
headers[6] = 'Cấp đai liên đoàn';
headers[20] = 'Link ảnh đại diện';
const row = Array(27).fill('');
row[1] = 'An';
row[6] = 'Cấp 2';
row[20] = 'abc12345678901234567';
row[26] = 'https://drive.google.com/open?id=abc12345678901234568';
const sheet = {
    getName: () => 'CLB Test', getLastRow: () => 2, getLastColumn: () => headers.length,
    getRange: n => ({ getValues: () => [n === 1 ? headers : row] })
};
const ss = {
    getSheetByName: () => ({getDataRange: () => ({getValues: () => [[],[1,'CLB Test','A']]})}),
    getSpreadsheetTimeZone: () => 'Asia/Ho_Chi_Minh', getSheets: () => [sheet]
};
const ctx = {SpreadsheetApp:{getActiveSpreadsheet:()=>ss}};
vm.runInNewContext(fs.readFileSync(__dirname+'/../apps-script/Code.gs','utf8'),ctx);
const student = () => ctx.collectDashboard_().students[0];
assert.equal(student().federationPhoto,'');
headers[26] = 'LINK ẢNH LIÊN ĐOÀN';
assert.equal(student().photo,row[20]);
assert.equal(student().federationPhoto,'https://drive.google.com/thumbnail?id=abc12345678901234568&sz=w800');
row[26] = 'https://drive.google.com/drive/folders/abc12345678901234568';
assert.equal(student().federationPhoto,'');
// Profile keys use the same club and student identifiers as API CLB.
const {createHash} = require('node:crypto');
ctx.Utilities = {DigestAlgorithm:{}, Charset:{}, computeDigest: (_,text) =>
    Array.from(new Int8Array(createHash('sha256').update(text).digest()))};
headers[25]='Mã định danh (không sửa)';
row[25]='r1';
assert.equal(student().profileKey,'p'+createHash('sha256').update('1:r1').digest('hex').slice(0,24));
