// @ts-check
// 비공개 경험 분해 노트를 암호화한다.
// 원문(private/experience/*.md)은 저장소에 올리지 않고, 암호문(src/data/notes.enc.json)만 올린다.
// 열쇠는 .env의 NOTES_KEY이고, 주소의 ?k= 값으로 넣어야 페이지에서 풀린다.
//
//   node scripts/notes.mjs           원문을 암호화한다
//   node scripts/notes.mjs restore   암호문에서 원문을 되살린다 (이미 있는 파일은 건드리지 않는다)
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const sourceDir = path.join(root, 'private', 'experience');
const outFile = path.join(root, 'src', 'data', 'notes.enc.json');
const envFile = path.join(root, '.env');
const KEY_NAME = 'NOTES_KEY';
const PAGE_PATH = '/pm/notes';

function readKey({ create }) {
  const env = fs.existsSync(envFile) ? fs.readFileSync(envFile, 'utf-8') : '';
  const found = env.match(new RegExp(`^${KEY_NAME}=(.+)$`, 'm'));
  if (found) return found[1].trim();
  if (!create) {
    throw new Error(`.env에 ${KEY_NAME}가 없어 암호문을 풀 수 없습니다.`);
  }
  const key = crypto.randomBytes(32).toString('base64url');
  const gap = env && !env.endsWith('\n') ? '\n' : '';
  fs.appendFileSync(envFile, `${gap}${KEY_NAME}=${key}\n`);
  console.log(`.env에 ${KEY_NAME}를 새로 만들었습니다.`);
  return key;
}

function encrypt() {
  if (!fs.existsSync(sourceDir)) {
    throw new Error(`${sourceDir} 폴더가 없습니다.`);
  }
  const files = fs
    .readdirSync(sourceDir)
    .filter((name) => name.endsWith('.md'))
    .sort();
  const docs = files.map((file) => {
    const text = fs.readFileSync(path.join(sourceDir, file), 'utf-8');
    const lines = text.replace(/\r\n/g, '\n').split('\n');
    const titleAt = lines.findIndex((line) => line.startsWith('# '));
    const title =
      titleAt >= 0 ? lines[titleAt].slice(2).trim() : file.replace(/\.md$/, '');
    if (titleAt >= 0) lines.splice(titleAt, 1);
    return {
      id: file.replace(/\.md$/, '').replace(/^\d+-/, ''),
      file,
      title,
      body: lines.join('\n').trim(),
    };
  });

  const keyText = readKey({ create: true });
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(
    'aes-256-gcm',
    Buffer.from(keyText, 'base64url'),
    iv,
  );
  const data = Buffer.concat([
    cipher.update(JSON.stringify({ docs }), 'utf-8'),
    cipher.final(),
    cipher.getAuthTag(),
  ]);

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(
    outFile,
    `${JSON.stringify({ v: 1, iv: iv.toString('base64'), data: data.toString('base64') })}\n`,
  );

  console.log(`문서 ${docs.length}개를 암호화했습니다.`);
  console.log(`로컬: http://localhost:4321${PAGE_PATH}?k=${keyText}`);
  console.log(`배포: https://www.hwonda.com${PAGE_PATH}?k=${keyText}`);
}

function restore() {
  const payload = JSON.parse(fs.readFileSync(outFile, 'utf-8'));
  const keyText = readKey({ create: false });
  const data = Buffer.from(payload.data, 'base64');
  const decipher = crypto.createDecipheriv(
    'aes-256-gcm',
    Buffer.from(keyText, 'base64url'),
    Buffer.from(payload.iv, 'base64'),
  );
  decipher.setAuthTag(data.subarray(data.length - 16));
  const plain = Buffer.concat([
    decipher.update(data.subarray(0, data.length - 16)),
    decipher.final(),
  ]).toString('utf-8');

  fs.mkdirSync(sourceDir, { recursive: true });
  for (const doc of JSON.parse(plain).docs) {
    const target = path.join(sourceDir, doc.file);
    if (fs.existsSync(target)) {
      console.log(`건너뜀(이미 있음): ${doc.file}`);
      continue;
    }
    fs.writeFileSync(target, `# ${doc.title}\n\n${doc.body}\n`);
    console.log(`되살림: ${doc.file}`);
  }
}

if (process.argv[2] === 'restore') restore();
else encrypt();
