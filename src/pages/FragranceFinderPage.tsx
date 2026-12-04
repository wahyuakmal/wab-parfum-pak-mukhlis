import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatIDR } from '../lib/format';
import type { AromaFamily, Product } from '../types';

interface QuizAnswers {
  aromaPreference: AromaFamily | '';
  character: string;
  occasion: string;
  intensity: string;
}

const QUESTIONS = [
  {
    key: 'aromaPreference' as const,
    step: '01 / 04',
    title: 'Aroma apa yang paling Anda sukai?',
    subtitle: 'Pilih karakter aroma pertama yang paling memikat selera Anda.',
    options: [
      { value: 'Fresh', label: 'Fresh (Segar)', desc: 'Sitrus hijau, neroli & dedaunan aromatik yang jernih' },
      { value: 'Gourmand', label: 'Sweet & Warm (Manis Hangat)', desc: 'Tonka panggang, benzoin, plum berbumbu & amber' },
      { value: 'Woody', label: 'Woody (Kayu)', desc: 'Cedar Atlas, vetiver hitam & oakmoss berasap' },
      { value: 'Floral', label: 'Floral (Bunga)', desc: 'Iris Florentina, magnolia putih & musk sutra' },
      { value: 'Oriental', label: 'Oriental & Resinous', desc: 'Saffron, dupa sakral & kayu oud tua' },
      { value: 'Aquatic', label: 'Aquatic & Mineral', desc: 'Semilir garam laut, teh putih & kayu apung' },
    ],
  },
  {
    key: 'character' as const,
    step: '02 / 04',
    title: 'Karakter apa yang ingin Anda tampilkan?',
    subtitle: 'Parfum menjadi impresi pertama sebelum sebuah kata terucap.',
    options: [
      {
        value: 'Tegas & Misterius',
        label: 'Tegas & Misterius',
        desc: 'Berwibawa, tenang, dan meninggalkan kesan mendalam',
      },
      {
        value: 'Anggun & Abadi',
        label: 'Anggun & Abadi',
        desc: 'Klasik, halus, dan memancarkan kehangatan elegan',
      },
      {
        value: 'Bersih & Modern',
        label: 'Bersih & Modern',
        desc: 'Minimalis, rapi, dan penuh kejernihan kontemporer',
      },
      {
        value: 'Hangat & Memikat',
        label: 'Hangat & Memikat',
        desc: 'Intim, lembut bagai beludru, dan penuh daya tarik',
      },
    ],
  },
  {
    key: 'occasion' as const,
    step: '03 / 04',
    title: 'Untuk aktivitas apa parfum ini akan digunakan?',
    subtitle: 'Pertimbangkan suasana, pencahayaan, dan ritme aktivitas Anda.',
    options: [
      { value: 'Siang Hari & Kerja', label: 'Siang Hari & Kerja', desc: 'Ketajaman dan kesegaran profesional sepanjang hari' },
      { value: 'Malam & Acara Formal', label: 'Malam & Acara Formal', desc: 'Kehadiran megah untuk gala, jamuan, dan pesta malam' },
      { value: 'Kencan & Momen Intim', label: 'Kencan & Momen Intim', desc: 'Kehangatan dekat kulit yang memikat di malam hari' },
      { value: 'Signature Harian', label: 'Signature Harian', desc: 'Aroma andalan yang serbaguna di setiap musim' },
    ],
  },
  {
    key: 'intensity' as const,
    step: '04 / 04',
    title: 'Seberapa kuat jejak aroma yang Anda inginkan?',
    subtitle: 'Pilih tingkat intensitas dan daya tahan parfum pilihan Anda.',
    options: [
      { value: 'Ringan & Segar', label: 'Ringan & Segar', desc: 'Halus menyatu dengan kulit (7–9 jam)' },
      { value: 'Seimbang & Fleksibel', label: 'Seimbang & Fleksibel', desc: 'Jejak aroma rapi dan terukur (10–12 jam)' },
      { value: 'Kuat & Tahan Lama', label: 'Kuat & Tahan Lama', desc: 'Proyeksi extrait yang mantap (10–12 jam)' },
      { value: 'Dalam & Kaya Resin', label: 'Dalam & Kaya Resin', desc: 'Jejak aroma intens dan memikat (12–14+ jam)' },
    ],
  },
];

function scoreProduct(product: Product, answers: QuizAnswers): number {
  let score = 0;

  if (
    answers.aromaPreference &&
    product.aroma_family.toLowerCase() === answers.aromaPreference.toLowerCase()
  ) {
    score += 45;
  } else if (answers.aromaPreference === 'Fresh' && product.aroma_family === 'Aquatic') {
    score += 20;
  } else if (answers.aromaPreference === 'Gourmand' && product.aroma_family === 'Oriental') {
    score += 22;
  }

  if (
    answers.character &&
    product.character_tags?.some((tag) => tag === answers.character)
  ) {
    score += 25;
  }

  if (
    answers.occasion &&
    product.occasion_tags?.some((tag) => tag === answers.occasion)
  ) {
    score += 15;
  }

  if (answers.intensity && product.intensity === answers.intensity) {
    score += 15;
  }

  return Math.min(99, Math.max(48, score));
}

export const FragranceFinderPage: React.FC = () => {
  const { products, addToCart } = useStore();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({
    aromaPreference: '',
    character: '',
    occasion: '',
    intensity: '',
  });
  const [completed, setCompleted] = useState(false);

  const currentQuestion = QUESTIONS[stepIndex];

  const recommendations = useMemo(() => {
    if (!completed) return [];
    return [...products]
      .map((product) => ({
        product,
        matchScore: scoreProduct(product, answers),
      }))
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 3);
  }, [completed, products, answers]);

  const handleSelectOption = (value: string) => {
    const updated = { ...answers, [currentQuestion.key]: value };
    setAnswers(updated);
    if (stepIndex < QUESTIONS.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      setCompleted(true);
    }
  };

  const resetQuiz = () => {
    setAnswers({
      aromaPreference: '',
      character: '',
      occasion: '',
      intensity: '',
    });
    setStepIndex(0);
    setCompleted(false);
  };

  return (
    <div className="page-enter bg-alabaster min-h-[85vh] py-16 md:py-24 px-5 md:px-10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-4 mb-14">
          <p className="text-[10px] uppercase tracking-[0.36em] text-champagne-dark font-medium inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>KONSULTASI AROMA PRIBADI</span>
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-ink font-normal">
            DISCOVER YOUR SIGNATURE SCENT
          </h1>
          <p className="text-sm text-ink-muted font-light max-w-xl mx-auto">
            Jawab empat pertanyaan singkat berikut untuk menemukan komposisi parfum LA REINE
            yang paling selaras dengan kepribadian dan aktivitas Anda.
          </p>
        </div>

        {!completed ? (
          <div className="bg-white border border-stone p-7 sm:p-10 md:p-12 space-y-8 shadow-[0_4px_24px_rgba(20,20,20,0.03)]">
            {/* Progres */}
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-champagne-dark font-medium">
              <span>Langkah {currentQuestion.step}</span>
              <div className="w-36 h-[2px] bg-stone overflow-hidden">
                <div
                  className="h-full bg-champagne-dark transition-all duration-500"
                  style={{ width: `${((stepIndex + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="font-serif text-3xl md:text-4xl text-ink font-normal">
                {currentQuestion.title}
              </h2>
              <p className="text-sm text-ink-muted font-light">
                {currentQuestion.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentQuestion.options.map((opt) => {
                const selected = answers[currentQuestion.key] === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelectOption(opt.value)}
                    className={`p-6 border text-left transition-all duration-300 group ${
                      selected
                        ? 'bg-obsidian text-ivory border-obsidian'
                        : 'bg-alabaster border-stone hover:border-champagne-dark'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-serif text-2xl ${
                          selected
                            ? 'text-ivory'
                            : 'text-ink group-hover:text-champagne-dark'
                        }`}
                      >
                        {opt.label}
                      </span>
                      <ArrowRight
                        className={`w-4 h-4 ${
                          selected ? 'text-champagne' : 'text-champagne-dark'
                        }`}
                      />
                    </div>
                    <p
                      className={`mt-2 text-xs font-light ${
                        selected ? 'text-ivory-muted' : 'text-ink-muted'
                      }`}
                    >
                      {opt.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            {stepIndex > 0 && (
              <button
                type="button"
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-ink-subtle hover:text-ink"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Pertanyaan Sebelumnya</span>
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-10">
            {/* Rekomendasi Utama */}
            {recommendations[0] && (
              <div className="bg-white border border-champagne-dark/50 p-7 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-[0_6px_32px_rgba(20,20,20,0.05)]">
                <div className="md:col-span-5 aspect-[4/5] bg-obsidian border border-stone overflow-hidden">
                  <img
                    src={
                      recommendations[0].product.images[0] || '/images/prod-nocturne.jpg'
                    }
                    alt={recommendations[0].product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-7 space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.28em] text-champagne-dark font-medium">
                      Rekomendasi Utama Anda
                    </span>
                    <span className="px-3 py-1 bg-linen border border-stone text-[10px] uppercase tracking-[0.2em] text-champagne-dark font-medium">
                      {recommendations[0].matchScore}% Sesuai
                    </span>
                  </div>

                  <h2 className="font-serif text-4xl md:text-5xl text-ink font-normal">
                    {recommendations[0].product.name}
                  </h2>
                  <p className="text-xs uppercase tracking-[0.22em] text-ink-subtle">
                    {recommendations[0].product.aroma_family} &middot;{' '}
                    {recommendations[0].product.collection}
                  </p>
                  <p className="text-sm text-ink-muted font-light leading-relaxed">
                    {recommendations[0].product.description}
                  </p>

                  <div className="pt-2 text-xs text-ink-muted space-y-1">
                    <p>
                      <span className="text-champagne-dark font-medium">Top Notes:</span>{' '}
                      {recommendations[0].product.fragrance_notes.top.join(', ')}
                    </p>
                    <p>
                      <span className="text-champagne-dark font-medium">Middle Notes:</span>{' '}
                      {recommendations[0].product.fragrance_notes.middle.join(', ')}
                    </p>
                    <p>
                      <span className="text-champagne-dark font-medium">Base Notes:</span>{' '}
                      {recommendations[0].product.fragrance_notes.base.join(', ')}
                    </p>
                  </div>

                  <p className="text-xl text-ink font-medium tracking-wider pt-2">
                    {formatIDR(recommendations[0].product.price)}
                  </p>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        addToCart(
                          recommendations[0].product,
                          recommendations[0].product.size,
                          1
                        )
                      }
                      className="px-7 py-3.5 bg-obsidian text-ivory text-[10px] uppercase tracking-[0.24em] font-medium hover:bg-champagne-dark transition-colors"
                    >
                      Tambah ke Keranjang
                    </button>
                    <Link
                      to={`/product/${recommendations[0].product.slug}`}
                      className="px-7 py-3.5 border border-ink text-ink text-[10px] uppercase tracking-[0.24em] hover:bg-linen transition-colors"
                    >
                      Lihat Detail Lengkap
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Alternatif Rekomendasi */}
            {recommendations.length > 1 && (
              <div className="space-y-5">
                <h3 className="text-[11px] uppercase tracking-[0.28em] text-ink-subtle">
                  Alternatif Pelengkap Lainnya
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {recommendations.slice(1).map(({ product, matchScore }) => (
                    <div
                      key={product.id}
                      className="flex gap-5 p-5 border border-stone bg-white"
                    >
                      <img
                        src={product.images[0] || '/images/prod-nocturne.jpg'}
                        alt={product.name}
                        className="w-24 h-28 object-cover bg-obsidian shrink-0"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] uppercase tracking-[0.2em] text-champagne-dark font-medium">
                              {product.aroma_family}
                            </span>
                            <span className="text-[10px] text-ink-subtle">
                              {matchScore}% Sesuai
                            </span>
                          </div>
                          <h4 className="font-serif text-2xl text-ink mt-1">
                            {product.name}
                          </h4>
                          <p className="text-xs text-ink-muted font-medium mt-1">
                            {formatIDR(product.price)}
                          </p>
                        </div>
                        <div className="flex gap-3 mt-3">
                          <Link
                            to={`/product/${product.slug}`}
                            className="text-[10px] uppercase tracking-[0.2em] text-champagne-dark font-medium hover:underline"
                          >
                            Lihat Detail
                          </Link>
                          <button
                            type="button"
                            onClick={() => addToCart(product, product.size, 1)}
                            className="text-[10px] uppercase tracking-[0.2em] text-ink hover:text-champagne-dark"
                          >
                            Tambah ke Keranjang
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="text-center pt-4">
              <button
                type="button"
                onClick={resetQuiz}
                className="inline-flex items-center gap-2 px-6 py-3 border border-stone bg-white text-[10px] uppercase tracking-[0.24em] text-ink-muted hover:text-ink hover:border-champagne-dark transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ulangi Konsultasi Aroma</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
