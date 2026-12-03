export type UniId = 'koc' | 'bogazici' | 'itu';
export type CourseStatus = 'ready' | 'january' | 'soon';

export interface University {
  id: UniId;
  short: string;
  name: string;
}

export interface Course {
  id: string;
  uni: UniId;
  code: string;
  name: string;
  status: CourseStatus;
  /** Notebook cover colour. Courses that are not open yet render grey. */
  color: string;
  pastExamNote?: string;
}

export const universities: University[] = [
  { id: 'koc', short: 'Koç', name: 'Koç Üniversitesi' },
  { id: 'bogazici', short: 'Boğaziçi', name: 'Boğaziçi Üniversitesi' },
  { id: 'itu', short: 'İTÜ', name: 'İstanbul Teknik Üniversitesi' },
];

const c = (uni: UniId, code: string, name: string, status: CourseStatus, color = '#9AA3AE', pastExamNote?: string): Course => ({
  id: `${uni}-${code.toLowerCase().replace(/[^a-z0-9]+/g, '')}`,
  uni,
  code,
  name,
  status,
  color,
  pastExamNote,
});

export const courses: Course[] = [
  c('koc', 'MATH 106', 'Calculus', 'ready', '#2E7D4F', '20+ çıkmış sınav'),
  c('koc', 'PHYS 101', 'General Physics I', 'january', '#E8892B', '20+ çıkmış sınav'),
  c('koc', 'MATH 107', 'Linear Algebra', 'january', '#3E8EDB', '20+ çıkmış sınav'),
  c('koc', 'ECON 101', 'Introduction to Microeconomics', 'january', '#8E99A6', '14 çıkmış sınav'),
  c('koc', 'MATH 101', 'Finite Mathematics', 'soon', undefined, '11 çıkmış sınav'),
  c('koc', 'MATH 102', 'Calculus', 'soon', undefined, '9 çıkmış sınav'),
  c('koc', 'MATH 203', 'Multivariable Calculus', 'soon', undefined, '9 çıkmış sınav'),
  c('koc', 'MATH 204', 'Differential Equations', 'soon', undefined, '10 çıkmış sınav'),
  c('koc', 'MATH 202', 'Statistics for Social Sciences', 'soon', undefined, '8 çıkmış sınav'),
  c('koc', 'ENGR 201', 'Statistics for Engineers', 'soon', undefined, '6 örnek sınav'),
  c('koc', 'COMP 125', 'Programming with Python', 'soon', undefined, '4 çıkmış sınav'),
  c('koc', 'PHYS 102', 'General Physics II', 'soon', undefined, '4 çıkmış sınav'),
  c('koc', 'ECON 102', 'Introduction to Macroeconomics', 'soon'),
  c('koc', 'ECON 201', 'Microeconomics', 'soon'),
  c('bogazici', 'MATH 101', 'Calculus I', 'january', '#7C6CF0'),
  c('itu', 'MAT 103E', 'Mathematics I', 'january', '#D9534F'),
];

export const statusLabel: Record<CourseStatus, string> = {
  ready: 'İlk dersler açık',
  january: 'Ocak’ta hazır',
  soon: 'Yakında',
};

export const findCourse = (id: string | undefined) => courses.find((x) => x.id === id);
export const uniName = (id: UniId) => universities.find((u) => u.id === id)?.name ?? '';

/* ---------- Course detail (only MATH 106 is written out in this prototype) ---------- */

export interface TopicItem { title: string; kind: string }
export interface Topic { title: string; meta: string; free?: boolean; items: TopicItem[]; lessonId?: string }
export interface PastExam { term: string; source: string }
export interface ExamPack { id: 'mt1' | 'mt2' | 'final'; label: string; past: boolean; note: string; topics: Topic[]; pastExams: PastExam[] }

const t = (title: string, meta: string, items: [string, string][], extra: Partial<Topic> = {}): Topic => ({
  title, meta, items: items.map(([a, b]) => ({ title: a, kind: b })), ...extra,
});

export const math106Packs: ExamPack[] = [
  {
    id: 'mt1', label: 'Midterm I', past: true, note: 'Midterm I geçti. Final için tekrar olarak açık.',
    topics: [
      t('Limit ve süreklilik', 'Özet · çözümlü sorular', [['Limitin tanımı', 'Özet'], ['Sonsuzda limit', 'Özet'], ['Ara değer teoremi', 'Sorular']], { free: true }),
      t('Türev ve kurallar', 'Özet · çözümlü sorular', [['Zincir kuralı', 'Sorular'], ['Kapalı türev', 'Sorular']]),
      t('Ters ve üstel fonksiyonlar', 'Özet · çözümlü sorular', [['ln ve eˣ türevleri', 'Özet'], ['Ters trigonometrik', 'Sorular']]),
    ],
    pastExams: [
      { term: 'Fall 2025 MT1', source: 'Soru kâğıdı' }, { term: 'Spring 2025 MT1', source: 'Resmi çözüm' },
      { term: 'Fall 2024 MT1', source: 'Soru kâğıdı' }, { term: 'Summer 2024 MT1', source: 'Soru kâğıdı' },
      { term: 'Spring 2024 MT1', source: 'Cevap anahtarı' }, { term: 'Fall 2023 MT1', source: 'Soru kâğıdı' },
      { term: 'Fall 2022 MT1', source: 'Soru kâğıdı' }, { term: '2011, 2017–2019, 2021', source: 'Soru kâğıtları' },
    ],
  },
  {
    id: 'mt2', label: 'Midterm II', past: true, note: 'Midterm II geçti. Final için tekrar olarak açık.',
    topics: [
      t('Türev uygulamaları', 'Özet · çözümlü sorular', [['İlgili oranlar', 'Sorular'], ['Optimizasyon', 'Sorular'], ['Eğri çizimi', 'Özet']], { free: true }),
      t('Ortalama değer ve L’Hôpital', 'Özet · çözümlü sorular', [['Ortalama değer teoremi', 'Özet'], ['Belirsiz formlar', 'Sorular']]),
      t('Belirli integral', 'Özet · çözümlü sorular', [['Riemann toplamları', 'Özet'], ['Analizin temel teoremi', 'Sorular']]),
    ],
    pastExams: [
      { term: 'Fall 2025 MT2', source: 'Soru kâğıdı' }, { term: 'Spring 2025 MT2', source: 'Cevap anahtarı' },
      { term: 'Spring 2024 MT2', source: 'Cevap anahtarı' }, { term: 'Fall 2023 MT2', source: 'Resmi çözüm' },
    ],
  },
  {
    id: 'final', label: 'Final', past: false, note: 'Final bütün dönemi kapsar. Plan en çok puan getiren konulardan başlar.',
    topics: [
      t('Limit ve türev, hızlı tekrar', 'Formül kartları', [['Formül kartları', 'Flashcard'], ['Sık yapılan hatalar', 'Özet']], { free: true }),
      t('Türev uygulamaları', 'Özet · çözümlü sorular', [['Optimizasyon', 'Sorular'], ['Eğri çizimi', 'Sorular']]),
      t('İntegral ve alan', 'Özet · çözümlü sorular', [['Analizin temel teoremi', 'Özet'], ['Eğriler arası alan', 'Sorular']]),
      t('İntegral teknikleri', 'Özet · çözümlü sorular', [['Değişken değiştirme', 'Sorular'], ['Kısmi integrasyon', 'Pratik'], ['Kısmi kesirler', 'Sorular']], { lessonId: 'kismi-integrasyon' }),
      t('İntegral uygulamaları', 'Özet · çözümlü sorular', [['Hacim', 'Sorular'], ['Yay uzunluğu', 'Özet']]),
    ],
    pastExams: [
      { term: 'Spring 2024 Final', source: 'Cevap anahtarı' }, { term: 'Fall 2023 Final', source: 'Cevap anahtarı' },
      { term: 'Midterm arşivi · 24 sınav', source: 'Tekrar için' },
    ],
  },
];

/* ---------- Learning path (Brilliant-style map) ---------- */

/** A node is playable when it has a lessonId; the others are shown as coming soon. */
export interface PathNode { title: string; exam?: boolean; lessonId?: string }
export interface PathUnit { label: string; title: string; meta: string; color: string; nodes: PathNode[] }

export const math106FinalPath: PathUnit[] = [
  { label: 'ÜNİTE 1', title: 'Türev, hızlı tekrar', meta: 'Midterm konuları', color: '#22A35A',
    nodes: [{ title: 'Limit ve türev' }, { title: 'Türev uygulamaları' }] },
  { label: 'ÜNİTE 2', title: 'İntegral teknikleri', meta: 'Finallerin büyük kısmı', color: '#4E9BF0',
    nodes: [
      { title: 'Değişken değiştirme' },
      { title: 'Belirli integral' },
      { title: 'Kısmi integrasyon', lessonId: 'kismi-integrasyon' },
      { title: 'Kısmi kesirler' },
      { title: 'Ünite provası', exam: true },
    ] },
  { label: 'ÜNİTE 3', title: 'İntegral uygulamaları', meta: 'Alan, hacim, yay uzunluğu', color: '#7C6CF0',
    nodes: [
      { title: 'Eğriler arası alan' },
      { title: 'Hacim' },
      { title: 'Final provası · Spring 2024', exam: true },
    ] },
];
