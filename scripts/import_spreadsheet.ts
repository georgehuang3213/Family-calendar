// 使用 firebase-admin（服務帳戶）寫入 Firestore，與後端 server.ts 一致。
import 'dotenv/config';
import { google } from 'googleapis';
import { FieldValue } from 'firebase-admin/firestore';
import { v4 as uuidv4 } from 'uuid';
import { getDb, bumpEventsRev } from '../lib/firebaseAdmin.js';
import { normalizeEventDate, isValidCalendarDate } from '../lib/taipeiTime.js';
import { FAMILY_MEMBERS, MEMBER_COLORS } from '../shared/constants.js';

const auth = new google.auth.GoogleAuth({
  credentials: {
    client_email: process.env.GOOGLE_SERVICE_ACCOUNT,
    private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  },
  scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
});

const sheets = google.sheets({ version: 'v4', auth });
const SPREADSHEET_ID = '1CweJO5GUFtAP9jv5su5RVzMR2cMqHjxrnaugXhdjViM';

async function importData() {
  const db = getDb();
  if (!db) {
    throw new Error('缺少 FIREBASE_SERVICE_ACCOUNT_KEY 環境變數（請在 .env 設定服務帳戶 JSON）。');
  }

  console.log('Fetching data from Google Sheets...');
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: 'Sheet1!A:J',
  });

  const rows = response.data.values;
  if (!rows || rows.length <= 1) {
    console.log('No data found.');
    return;
  }

  const dataRows = rows.slice(1);
  console.log(`Found ${dataRows.length} rows to import.`);

  if (!process.argv.includes('--yes')) {
    console.log(`⚠️ 即將匯入最多 ${dataRows.length} 筆 Google Sheets 資料至 Firestore events 集合。`);
    console.log('若確定要執行，請加上 --yes 參數：npx tsx scripts/import_spreadsheet.ts --yes');
    return;
  }

  let importedCount = 0;
  let skippedCount = 0;

  for (const row of dataRows) {
    const start_date = String(normalizeEventDate(row[2] || '') || '');
    const end_date = String(normalizeEventDate(row[3] || row[2] || '') || start_date);
    if (!isValidCalendarDate(start_date) || !isValidCalendarDate(end_date) || end_date < start_date) {
      console.warn(`⚠️ 略過日期無效的資料列：${row[0] || '(無標題)'} (${row[2]} ~ ${row[3]})`);
      skippedCount++;
      continue;
    }

    const id = uuidv4();
    const rawMember = row[5] || '全家';
    const member_name = (FAMILY_MEMBERS as readonly string[]).includes(rawMember) ? rawMember : '全家';
    const rawColor = typeof row[6] === 'string' && /^#[0-9A-Fa-f]{6}$/.test(row[6].trim()) ? row[6].trim() : '';

    const event = {
      id,
      title: String(row[0] || '無標題').trim().slice(0, 200),
      description: String(row[1] || '').slice(0, 2000),
      start_date,
      end_date,
      time: String(row[4] || '').trim().slice(0, 50),
      member_name,
      color: rawColor || MEMBER_COLORS[member_name] || '#4F46E5',
      companions: String(row[7] || '').slice(0, 500),
      is_important: row[8] === 'true',
      createdAt: FieldValue.serverTimestamp(),
    };

    await db.collection('events').doc(id).set(event);
    importedCount++;
    console.log(`Imported: ${event.title}`);
  }

  await bumpEventsRev(db);
  console.log(`Import completed: ${importedCount} imported, ${skippedCount} skipped.`);
}

importData().catch((error) => {
  console.error('Import failed:', error);
  process.exit(1);
});
