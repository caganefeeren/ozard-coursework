// All prices and credit amounts are proposals, not decisions yet.

export interface Tier {
  id: 'single' | 'p2' | 'p4' | 'unlimited';
  name: string;
  termPrice: string;
  monthPrice: string | null;
  courses: number | 'all';
  desc: string;
  best?: boolean;
}

export const tiers: Tier[] = [
  { id: 'single', name: 'Tek sınav', termPrice: '₺799', monthPrice: null, courses: 1,
    desc: 'Bir dersin tek sınavı, dönem sonuna kadar. Sonra Premium’a geçersen ödediğin düşülür.' },
  { id: 'p2', name: 'Premium 2', termPrice: '₺1.499', monthPrice: '₺449', courses: 2,
    desc: 'İki dersin bütün sınavları: midterm, final, bütünleme. Dönem içinde ders değiştirebilirsin.' },
  { id: 'p4', name: 'Premium 4', termPrice: '₺2.499', monthPrice: '₺749', courses: 4, best: true,
    desc: 'Dört ders, ders başına ₺625. Çoğu birinci sınıf için doğru plan.' },
  { id: 'unlimited', name: 'Sınırsız', termPrice: '₺3.499', monthPrice: '₺999', courses: 'all',
    desc: 'Okulundaki bütün dersler, artı kendi notların ve videoların için sınırsız Ozard.' },
];

export const recommendation: Record<number, { name: string; why: string }> = {
  1: { name: 'Tek sınav', why: 'Aynı dersin finaline de çalışacaksan Premium 2 daha ucuza gelir.' },
  2: { name: 'Premium 2', why: 'İki dersin bütün sınavları ₺1.499’a, tek tek almaktan çok daha ucuz.' },
  3: { name: 'Premium 4', why: 'Dönem ortasında dördüncü bir ders zorlaşırsa yerin hazır olur.' },
  4: { name: 'Premium 4', why: 'Ders başına ₺625. Çoğu birinci sınıf için doğru plan.' },
  5: { name: 'Sınırsız', why: 'Premium 4’ten yalnızca ₺1.000 fazla ve bütün dersleri açar.' },
  6: { name: 'Sınırsız', why: 'Her ders, her sınav. Kendi materyalinle de sınırsız.' },
};

export const credits = {
  coursePrice: 20,
  streakBonus: 3,
  earn: [
    { id: 'exam', title: 'Çıkmış sınav yükle', detail: 'Ekibimiz onaylayınca. Cevap anahtarı varsa +3 daha.', amount: 5 },
    { id: 'syllabus', title: 'Syllabus yükle', detail: 'Bu dönemin ders izlencesi, ders başına bir kez.', amount: 2 },
    { id: 'invite', title: 'Arkadaşını davet et', detail: 'Arkadaşın ilk dersini bitirince ikinize de.', amount: 5 },
    { id: 'streak', title: 'Serini koru', detail: 'Her 7 günlük seride bir. Seri, gün içinde bir ders bitirince sayılır.', amount: 3 },
  ],
  rules: [
    'Krediler paraya çevrilmez, başkasına aktarılmaz.',
    'Kredi ile açılan ders, açıldığı dönemin sonuna kadar geçerli.',
    'Yüklemeler onaylanınca kredi verilir. Aynı sınav iki kez sayılmaz.',
  ],
};

export const xpRules = { firstTry: 10, retry: 5 };
