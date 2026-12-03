/**
 * Lessons are plain data, so new ones can be generated from past exams and
 * checked by student reviewers without touching the UI.
 */
export interface ExprPart { t: string; c?: 'u' | 'v' }
export interface Option { text: string; feedback: string }
export interface RevealCard { f: string; c: 'u' | 'v'; d: string }
export interface Step {
  tag: string;
  prompt: string;
  expr: ExprPart[];
  options: Option[];
  correct: number;
  hint?: string;
  reveal?: RevealCard[];
  /** Exam mode: no hint, stricter look. */
  exam?: boolean;
}
export interface Lesson {
  id: string;
  courseId: string;
  exam: string;
  title: string;
  intro: string;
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
    intro: 'Bir final tipi soruyu adım adım çözeceğiz, sonra sıra sende. 6 adım, yaklaşık 5 dakika.',
    next: 'Kısmi kesirler',
    steps: [
      {
        tag: 'ADIM 1 · YÖNTEM', prompt: 'Bu integrale hangi yöntemle başlarsın?', expr: xe, correct: 1,
        hint: 'Bak: x ile eˣ birbirinin türevi değil, sadece çarpılıyorlar.',
        options: [
          { text: 'Değişken değiştirme', feedback: 'Burada içte türevi duran bir ifade yok; x ile eˣ ayrı ayrı çarpılıyor.' },
          { text: 'Kısmi integrasyon', feedback: 'Doğru. İki farklı fonksiyonun çarpımı var: x ve eˣ.' },
          { text: 'Kısmi kesirler', feedback: 'Kısmi kesirler, polinom bölü polinom için. Burada kesir yok.' },
        ],
      },
      {
        tag: 'ADIM 2 · u’YU SEÇ', prompt: 'Hangisi u olmalı?', expr: xe, correct: 0,
        hint: 'Kartlara dokun. Türevi alınca hangisi basitleşiyor?',
        reveal: [{ f: 'x', c: 'u', d: '1' }, { f: 'eˣ', c: 'v', d: 'eˣ' }],
        options: [
          { text: 'u = x', feedback: 'Evet. x’in türevi 1; türev alınca sadeleşiyor. eˣ ise integralde de aynı kalıyor.' },
          { text: 'u = eˣ', feedback: 'O zaman v = x²/2 olur ve kalan integral ∫x²·eˣ/2 dx daha da zorlaşır.' },
        ],
      },
      {
        tag: 'ADIM 3 · PARÇALAR', prompt: 'u = x ve dv = eˣ dx ise du ve v ne olur?', correct: 0,
        expr: [{ t: 'u = ' }, { t: 'x', c: 'u' }, { t: ',  dv = ' }, { t: 'eˣ', c: 'v' }, { t: ' dx' }],
        hint: 'du için u’nun türevini, v için dv’nin integralini al.',
        options: [
          { text: 'du = dx,  v = eˣ', feedback: 'Doğru. x’in türevi 1, eˣ’in integrali yine eˣ.' },
          { text: 'du = dx,  v = x·eˣ', feedback: 'v, dv’nin integrali: ∫eˣ dx = eˣ. x burada yok.' },
          { text: 'du = eˣ dx,  v = x²/2', feedback: 'Bunlar u = eˣ seçseydin çıkardı. Biz u = x seçtik.' },
        ],
      },
      {
        tag: 'ADIM 4 · FORMÜL', prompt: '∫u dv = uv − ∫v du. Yerine koy:', correct: 0,
        expr: [{ t: '∫ u dv = ' }, { t: 'u', c: 'u' }, { t: 'v − ∫ ' }, { t: 'v', c: 'v' }, { t: ' du' }],
        hint: 'uv = x·eˣ. Kalan integralde v = eˣ ve du = dx var.',
        options: [
          { text: 'x·eˣ − ∫ eˣ dx', feedback: 'Tam olarak bu. Geriye kolay bir integral kaldı.' },
          { text: 'x·eˣ − ∫ x dx', feedback: 'Kalan integralde v·du olmalı: eˣ·dx. x değil.' },
          { text: 'eˣ − ∫ x·eˣ dx', feedback: 'uv = x·eˣ. Ayrıca kalan integral başladığımız integrale döndü.' },
        ],
      },
      {
        tag: 'ADIM 5 · CEVAP', prompt: 'Son hâli hangisi?', correct: 0, expr: [{ t: 'x·eˣ − ∫ eˣ dx' }],
        hint: '∫eˣ dx = eˣ. Belirsiz integral olduğunu unutma.',
        options: [
          { text: 'x·eˣ − eˣ + C', feedback: 'Doğru. İstersen eˣ(x − 1) + C diye de yazabilirsin.' },
          { text: 'x·eˣ + eˣ + C', feedback: 'İşarete dikkat: −∫eˣ dx = −eˣ.' },
          { text: 'x·eˣ − eˣ', feedback: 'Neredeyse. Belirsiz integralde + C şart; finallerde bunun için puan kırılır.' },
        ],
      },
      {
        tag: 'SINAV MODU · İPUCU YOK', prompt: 'Şimdi sen: aynı yöntem, yeni soru.', exam: true, correct: 0,
        expr: [{ t: '∫ ' }, { t: 'x', c: 'u' }, { t: ' · ' }, { t: 'cos x', c: 'v' }, { t: ' dx' }],
        options: [
          { text: 'x·sin x + cos x + C', feedback: 'Doğru. u = x, dv = cos x dx, v = sin x; −∫sin x dx = +cos x.' },
          { text: 'x·sin x − cos x + C', feedback: '−∫sin x dx = −(−cos x) = +cos x. İşaret burada döndü.' },
          { text: '−x·cos x + sin x + C', feedback: 'Bu, dv = sin x dx olsaydı çıkardı. Burada dv = cos x dx.' },
        ],
      },
    ],
  },
];

export const findLesson = (id: string | undefined) => lessons.find((l) => l.id === id);
