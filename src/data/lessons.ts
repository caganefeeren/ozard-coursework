/**
 * Lessons are plain data, so new ones can be generated from past exams and
 * checked by student reviewers without touching the UI.
 *
 * A lesson mixes step kinds:
 *  - derive  : reveal a short derivation line by line (no wrong answer)
 *  - choice  : pick one option
 *  - pick    : tap a factor of the expression to make it u and see what happens
 *  - order   : put items in the right order
 *  - slots   : drop tiles into the blanks of an expression
 */
export interface ExprPart { t: string; c?: 'u' | 'v' }
export interface Option { text: string; feedback: string }
/** One line of the running solution shown in the notebook. */
export interface NoteLine { label: string; math: string }
/** What the flashcard shows if the student gets this step wrong. */
export interface ReviewCard { answer: string; why: string }

interface BaseStep {
  tag: string;
  prompt: string;
  /** Short line under the prompt. */
  sub?: string;
  expr?: ExprPart[];
  hint?: string;
  /** Exam mode: no hint, notebook closed. */
  exam?: boolean;
  /** Added to the notebook once the step is solved. */
  note?: NoteLine;
  review?: ReviewCard;
}
export interface DeriveStep extends BaseStep { kind: 'derive'; lines: NoteLine[]; outro: string }
export interface ChoiceStep extends BaseStep { kind: 'choice'; options: Option[]; correct: number }
export interface PickOutcome { du: string; dv: string; v: string; rest: string; verdict: string; good: boolean; feedback: string }
export interface PickStep extends BaseStep {
  kind: 'pick';
  /** The expression around the factors, e.g. ['∫ ', 0, ' · ', 1, ' dx']; numbers are factor indexes. */
  layout: (string | number)[];
  factors: string[];
  outcomes: PickOutcome[];
  correct: number;
}
export interface OrderItem { id: string; label: string; ex: string }
export interface OrderStep extends BaseStep { kind: 'order'; items: OrderItem[]; answer: string[]; okFeedback: string; badFeedback: string }
export interface SlotsStep extends BaseStep {
  kind: 'slots';
  /** Rows of text; numbers are blanks. */
  rows: (string | number)[][];
  answers: string[];
  tiles: string[];
  /** Why each blank has its answer, shown when that blank is wrong. */
  why: string[];
  okFeedback: string;
}
export type Step = DeriveStep | ChoiceStep | PickStep | OrderStep | SlotsStep;

export interface Lesson {
  id: string;
  courseId: string;
  exam: string;
  title: string;
  intro: string;
  goals: string[];
  minutes: number;
  /** The problem the notebook is solving. */
  problem: string;
  next: string;
  steps: Step[];
}

const xe: ExprPart[] = [{ t: '∫ ' }, { t: 'x', c: 'u' }, { t: ' · ' }, { t: 'eˣ', c: 'v' }, { t: ' dx' }];

export const lessons: Lesson[] = [
  {
    id: 'kismi-integrasyon',
    courseId: 'koc-math106',
    exam: 'Final',
    title: 'Kısmi integrasyon',
    intro: 'Final tipi bir soruyu birlikte çözüyoruz, sonra iki soru tamamen sende.',
    goals: ['Formülü 3 satırda geri çıkar', 'u’yu doğru seç: LIATE', 'Cevabını türev alarak kontrol et', 'İpucusuz iki final sorusu'],
    minutes: 7,
    problem: '∫ x · eˣ dx',
    next: 'Kısmi kesirler',
    steps: [
      {
        kind: 'derive', tag: 'HATIRLA · 30 SANİYE', prompt: 'Formül ezber değil. Çarpım kuralından geliyor.',
        sub: 'Satırları sırayla aç.',
        lines: [
          { label: 'Çarpım kuralı', math: 'd(u·v) = v du + u dv' },
          { label: 'İki tarafın integrali', math: 'u·v = ∫ v du + ∫ u dv' },
          { label: '∫ u dv’yi yalnız bırak', math: '∫ u dv = u·v − ∫ v du' },
        ],
        outro: 'Sınavda formülü unutursan bu üç satırla geri çıkarırsın.',
        note: { label: 'formül', math: '∫ u dv = uv − ∫ v du' },
      },
      {
        kind: 'choice', tag: 'ADIM 1 · YÖNTEM', prompt: 'Bu integrale hangi yöntemle başlarsın?', expr: xe, correct: 1,
        hint: 'x ile eˣ birbirinin türevi değil, sadece çarpılıyorlar.',
        options: [
          { text: 'Değişken değiştirme', feedback: 'Burada içte türevi duran bir ifade yok; x ile eˣ ayrı ayrı çarpılıyor.' },
          { text: 'Kısmi integrasyon', feedback: 'Doğru. İki farklı türden fonksiyonun çarpımı var: bir polinom ve bir üstel.' },
          { text: 'Kısmi kesirler', feedback: 'Kısmi kesirler polinom bölü polinom için. Burada kesir yok.' },
        ],
        review: { answer: 'Kısmi integrasyon', why: 'Polinom çarpı üstel gibi iki farklı türün çarpımı varsa ve biri diğerinin türevi değilse kısmi integrasyon.' },
      },
      {
        kind: 'pick', tag: 'ADIM 2 · u’YU SEÇ', prompt: 'Hangisi u olsun?', sub: 'İfadede bir parçaya dokun, kalan integrale ne olduğunu gör.',
        layout: ['∫ ', 0, ' · ', 1, ' dx'], factors: ['x', 'eˣ'], correct: 0,
        hint: 'İyi seçim, kalan integrali başladığından kolay yapar.',
        outcomes: [
          { du: 'dx', dv: 'eˣ dx', v: 'eˣ', rest: '∫ eˣ dx', verdict: 'Kolaylaştı', good: true, feedback: 'Evet. x türev alınca 1’e iniyor, eˣ integralde aynı kalıyor. Geriye tek adımlık bir integral kaldı.' },
          { du: 'eˣ dx', dv: 'x dx', v: 'x²/2', rest: '∫ (x²/2) · eˣ dx', verdict: 'Zorlaştı', good: false, feedback: 'Bu seçimde x’in kuvveti 1’den 2’ye çıktı. Kalan integral başladığımızdan zor.' },
        ],
        note: { label: 'seçim', math: 'u = x,  dv = eˣ dx' },
        review: { answer: 'u = x,  dv = eˣ dx', why: 'Türev alınca basitleşeni u seç. x → 1 olur; eˣ ise integralde değişmez.' },
      },
      {
        kind: 'order', tag: 'ADIM 3 · KISAYOL', prompt: 'Sınavda deneme yapacak vaktin yoksa: hangisi önce u olur?',
        sub: 'En önce u seçileni başa koy. Sırayla dokun.',
        items: [
          { id: 'E', label: 'Üstel', ex: 'eˣ' },
          { id: 'A', label: 'Cebirsel', ex: 'x²' },
          { id: 'L', label: 'Logaritmik', ex: 'ln x' },
          { id: 'T', label: 'Trigonometrik', ex: 'sin x' },
          { id: 'I', label: 'Ters trig.', ex: 'arctan x' },
        ],
        answer: ['L', 'I', 'A', 'T', 'E'],
        hint: 'Türevi en çok basitleşen öne. ln x’in türevi 1/x, eˣ’in türevi yine eˣ.',
        okFeedback: 'Bu sıranın adı LIATE. x · eˣ’te cebirsel (x), üstelden (eˣ) önce geliyor; u = x seçimi bu yüzden doğru.',
        badFeedback: 'Kural: türevi en çok basitleşen öne. Logaritma ve ters trig türevde cebirsele dönüşür, üstel hiç değişmez. Sıra LIATE.',
        review: { answer: 'L · I · A · T · E', why: 'Logaritmik, Ters trig, Cebirsel, Trigonometrik, Üstel. Listede önce gelen u olur.' },
      },
      {
        kind: 'slots', tag: 'ADIM 4 · PARÇALAR', prompt: 'du ve v’yi bul.', sub: 'Parçaları boşluklara yerleştir.',
        expr: [{ t: 'u = ' }, { t: 'x', c: 'u' }, { t: ',   dv = ' }, { t: 'eˣ dx', c: 'v' }],
        rows: [['du = ', 0], ['v = ', 1]], answers: ['dx', 'eˣ'], tiles: ['eˣ', 'x²/2', 'dx', 'eˣ dx', '1'],
        hint: 'du için u’nun türevini al. v için dv’nin integralini al.',
        why: ['du, u’nun türevi çarpı dx: (x)′ dx = 1 · dx = dx.', 'v, dv’nin integrali: ∫ eˣ dx = eˣ. dx integralin içinde kalır, v’de yazılmaz.'],
        okFeedback: 'Doğru. x’in türevi 1, eˣ’in integrali yine eˣ.',
        note: { label: 'parçalar', math: 'du = dx,  v = eˣ' },
        review: { answer: 'du = dx,  v = eˣ', why: 'du: u’nun türevi (x′ = 1). v: dv’nin integrali (∫ eˣ dx = eˣ).' },
      },
      {
        kind: 'slots', tag: 'ADIM 5 · FORMÜL', prompt: 'Formüle yerleştir.', sub: '∫ u dv = uv − ∫ v du',
        rows: [['∫ x · eˣ dx  =  ', 0, '  −  ∫ ', 1, ' dx']], answers: ['x · eˣ', 'eˣ'], tiles: ['eˣ', 'x · eˣ', 'x', 'x²/2'],
        hint: 'uv = x · eˣ. Kalan integralde v · du = eˣ · dx.',
        why: ['uv: u = x ile v = eˣ’in çarpımı, x · eˣ.', 'Kalan integral ∫ v du: v = eˣ, du = dx. x burada yok.'],
        okFeedback: 'Tam olarak bu. Zor integral gitti, yerine ∫ eˣ dx geldi.',
        note: { label: 'yerine koy', math: '= x · eˣ − ∫ eˣ dx' },
        review: { answer: 'x · eˣ − ∫ eˣ dx', why: 'uv = x · eˣ; kalan integral ∫ v du = ∫ eˣ dx.' },
      },
      {
        kind: 'choice', tag: 'ADIM 6 · CEVAP', prompt: 'Son hâli hangisi?', expr: [{ t: 'x · eˣ − ∫ eˣ dx' }], correct: 0,
        hint: '∫ eˣ dx = eˣ. Belirsiz integral olduğunu unutma.',
        options: [
          { text: 'x · eˣ − eˣ + C', feedback: 'Doğru. İstersen eˣ(x − 1) + C diye de yazabilirsin.' },
          { text: 'x · eˣ + eˣ + C', feedback: 'İşarete dikkat: önünde eksi var, −∫ eˣ dx = −eˣ.' },
          { text: 'x · eˣ − eˣ', feedback: 'Neredeyse. Belirsiz integralde + C şart; finallerde bunun için puan kırılıyor.' },
        ],
        note: { label: 'cevap', math: '= x · eˣ − eˣ + C' },
        review: { answer: 'x · eˣ − eˣ + C', why: '∫ eˣ dx = eˣ, önündeki eksiyle −eˣ. Belirsiz integral: + C.' },
      },
      {
        kind: 'choice', tag: 'ADIM 7 · 20 SANİYELİK KONTROL', prompt: 'Cevabının türevini al. Ne çıkmalı?',
        sub: 'Türev, integralin içini vermeli. Sınavda en hızlı kontrol bu.',
        expr: [{ t: '( x · eˣ − eˣ )′ = ?' }], correct: 1,
        hint: 'Çarpım kuralı: (x · eˣ)′ = 1 · eˣ + x · eˣ.',
        options: [
          { text: 'eˣ + x · eˣ', feedback: '−eˣ’in türevini unuttun. O terim baştaki eˣ’i götürüyor.' },
          { text: 'x · eˣ', feedback: 'Evet: eˣ + x · eˣ − eˣ = x · eˣ. İntegralin içine geri döndük, cevap doğru.' },
          { text: 'eˣ', feedback: 'x · eˣ’in türevi için çarpım kuralı lazım: eˣ + x · eˣ.' },
        ],
        note: { label: 'kontrol', math: '(x · eˣ − eˣ)′ = x · eˣ  ✓' },
        review: { answer: 'x · eˣ', why: '(x · eˣ)′ = eˣ + x · eˣ, (eˣ)′ = eˣ. Farkı x · eˣ: integralin içi. Cevap doğru.' },
      },
      {
        kind: 'choice', tag: 'SINAV MODU · 1/2', exam: true, prompt: 'Aynı yöntem, yeni soru.', correct: 0,
        expr: [{ t: '∫ x · cos x dx' }],
        options: [
          { text: 'x · sin x + cos x + C', feedback: 'Doğru. u = x, dv = cos x dx, v = sin x. −∫ sin x dx = +cos x.' },
          { text: 'x · sin x − cos x + C', feedback: '−∫ sin x dx = −(−cos x) = +cos x. İşaret burada dönüyor.' },
          { text: '−x · cos x + sin x + C', feedback: 'Bu, dv = sin x dx olsaydı çıkardı. Burada dv = cos x dx.' },
        ],
        review: { answer: 'x · sin x + cos x + C', why: 'u = x, dv = cos x dx → du = dx, v = sin x. x sin x − ∫ sin x dx = x sin x + cos x + C.' },
      },
      {
        kind: 'choice', tag: 'SINAV MODU · 2/2', exam: true, prompt: 'Finallerin klasiği. Tek bir fonksiyon var.', correct: 2,
        expr: [{ t: '∫ ln x dx' }],
        options: [
          { text: 'x · ln x + C', feedback: 'Kalan integrali unuttun: ∫ v du = ∫ x · (1/x) dx = x. Onu çıkarman gerekiyor.' },
          { text: '1/x + C', feedback: '1/x, ln x’in türevi. Burada integrali soruluyor.' },
          { text: 'x · ln x − x + C', feedback: 'Doğru. u = ln x, dv = dx seçmek bu sorunun püf noktası: du = dx/x, v = x, kalan ∫ 1 dx = x.' },
          { text: '(ln x)²/2 + C', feedback: 'Bu, ∫ (ln x)/x dx’in cevabı; o bir değişken değiştirme sorusu.' },
        ],
        review: { answer: 'x · ln x − x + C', why: 'u = ln x, dv = dx. du = dx/x, v = x. x ln x − ∫ x · (1/x) dx = x ln x − x + C.' },
      },
    ],
  },
];

export const findLesson = (id: string | undefined) => lessons.find((l) => l.id === id);
export const gradedSteps = (l: Lesson) => l.steps.filter((s) => s.kind !== 'derive').length;
