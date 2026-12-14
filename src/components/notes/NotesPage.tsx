import { useEffect, useState } from 'react';

import MarkdownContent from '@/components/common/MarkdownContent';
import payload from '@/data/notes.enc.json';

interface NoteDoc {
  id: string;
  title: string;
  body: string;
}

interface NoteSection {
  title: string;
  content: string;
}

const toBytes = (base64: string) =>
  Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));

// 주소의 ?k= 값이 열쇠다. 열쇠가 맞을 때만 암호문이 풀린다.
async function decryptDocs(keyText: string): Promise<NoteDoc[]> {
  const keyBytes = toBytes(keyText.replace(/-/g, '+').replace(/_/g, '/'));
  const key = await crypto.subtle.importKey('raw', keyBytes, 'AES-GCM', false, [
    'decrypt',
  ]);
  const plain = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: toBytes(payload.iv) },
    key,
    toBytes(payload.data),
  );
  return JSON.parse(new TextDecoder().decode(plain)).docs;
}

// 본문을 "## 제목" 단위로 나눈다. 첫 제목 앞의 글은 머리말이다.
function splitSections(body: string) {
  const parts = body.split(/^## +/m);
  const intro = (parts.shift() ?? '').trim();
  const sections: NoteSection[] = parts.map((part) => {
    const [title, ...rest] = part.split('\n');
    return { title: title.trim(), content: rest.join('\n').trim() };
  });
  return { intro, sections };
}

// 목록 맨 위의 "전체 보기": 모든 문서를 한 화면에 이어서 보여 준다.
const ALL_ID = 'all';

// 문서 하나를 마크다운 원문으로 되돌린다. 복사할 때 쓴다.
const toMarkdown = (doc: NoteDoc) => `# ${doc.title}\n\n${doc.body.trim()}\n`;

function NoteArticle({ doc, heading }: { doc: NoteDoc; heading: 'h1' | 'h2' }) {
  const { intro, sections } = splitSections(doc.body);
  const Title = heading;
  return (
    <article id={`note-${doc.id}`} className="scroll-mt-28">
      <Title className="font-paperlogy text-main text-3xl leading-tight font-bold break-keep">
        {doc.title}
      </Title>
      {intro && (
        <div className="notes-body text-sub mt-4 leading-relaxed">
          <MarkdownContent content={intro} />
        </div>
      )}
      {sections.map((section) => (
        <section
          key={section.title}
          className="border-gray8 mt-8 border-t pt-6"
        >
          <h3 className="text-main text-xl font-semibold break-keep">
            {section.title}
          </h3>
          <div className="notes-body text-sub mt-3 leading-relaxed">
            <MarkdownContent content={section.content} />
          </div>
        </section>
      ))}
    </article>
  );
}

export default function NotesPage() {
  const [docs, setDocs] = useState<NoteDoc[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [currentId, setCurrentId] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const keyText = params.get('k');
    if (!keyText) {
      setFailed(true);
      return;
    }
    decryptDocs(keyText)
      .then((loaded) => {
        setDocs(loaded);
        const wanted = params.get('p');
        const first = loaded.find((doc) => doc.id === wanted) ?? loaded[0];
        setCurrentId(wanted === ALL_ID ? ALL_ID : (first?.id ?? ''));
      })
      .catch(() => setFailed(true));
  }, []);

  const select = (id: string) => {
    setCurrentId(id);
    setCopied(false);
    const params = new URLSearchParams(window.location.search);
    params.set('p', id);
    window.history.replaceState(null, '', `?${params.toString()}`);
    window.scrollTo({ top: 0 });
  };

  if (failed) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <p className="text-gray1">페이지를 찾을 수 없습니다.</p>
      </div>
    );
  }

  if (!docs) return <div className="min-h-screen" />;

  const isAll = currentId === ALL_ID;
  const current = docs.find((doc) => doc.id === currentId) ?? docs[0];
  if (!current) return <div className="min-h-screen" />;
  const shown = isAll ? docs : [current];

  const copy = async () => {
    await navigator.clipboard.writeText(
      shown.map(toMarkdown).join('\n---\n\n'),
    );
    setCopied(true);
  };

  const itemClass = (active: boolean) =>
    `w-full rounded-md px-3 py-1.5 text-left text-sm break-keep transition-colors ${
      active ? 'bg-gray9 text-main font-semibold' : 'text-gray1 hover:text-main'
    }`;

  return (
    <div className="notes grid gap-x-12 gap-y-8 px-4 pt-28 pb-16 sm:px-8 md:px-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:px-20 xl:px-40">
      <nav aria-label="문서 목록" className="lg:sticky lg:top-28 lg:self-start">
        <p className="text-gray2 mb-3 text-sm">비공개 · 경험 분해</p>
        <ul className="flex flex-wrap gap-1 lg:flex-col">
          <li>
            <button
              type="button"
              onClick={() => select(ALL_ID)}
              aria-current={isAll}
              className={itemClass(isAll)}
            >
              전체 보기
            </button>
          </li>
          {docs.map((doc) => (
            <li key={doc.id}>
              <button
                type="button"
                onClick={() => select(doc.id)}
                aria-current={!isAll && doc.id === current.id}
                className={itemClass(!isAll && doc.id === current.id)}
              >
                {doc.title}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="max-w-[760px]">
        <div className="mb-6 flex items-center gap-3">
          <button
            type="button"
            onClick={copy}
            className="border-gray6 text-main hover:bg-gray9 rounded-md border px-3 py-1.5 text-sm transition-colors"
          >
            {isAll ? '전체를 마크다운으로 복사' : '이 문서를 마크다운으로 복사'}
          </button>
          <span className="text-gray2 text-sm" aria-live="polite">
            {copied ? '복사했습니다.' : ''}
          </span>
        </div>
        <div className="flex flex-col gap-20">
          {shown.map((doc) => (
            <NoteArticle key={doc.id} doc={doc} heading={isAll ? 'h2' : 'h1'} />
          ))}
        </div>
      </div>
    </div>
  );
}
