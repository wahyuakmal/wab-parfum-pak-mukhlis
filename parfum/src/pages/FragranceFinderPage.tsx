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
    title: 'Which olfactory world draws you in first?',
    subtitle: 'Select the scent profile you instinctively gravitate toward.',
    options: [
      { value: 'Fresh', label: 'Fresh', desc: 'Crisp green citrus, neroli & clean herbs' },
      { value: 'Gourmand', label: 'Sweet & Warm', desc: 'Tonka bean, benzoin, spiced plum & amber' },
      { value: 'Woody', label: 'Woody', desc: 'Atlas cedar, black vetiver & smoked oakmoss' },
      { value: 'Floral', label: 'Floral', desc: 'Florentine iris, magnolia & velvet musk' },
      { value: 'Oriental', label: 'Oriental & Resinous', desc: 'Saffron, sacred incense & aged oud' },
      { value: 'Aquatic', label: 'Aquatic & Mineral', desc: 'Sea salt, white tea & sun-bleached driftwood' },
    ],
  },
  {
    key: 'character' as const,
    step: '02 / 04',
    title: 'What character do you wish to project?',
    subtitle: 'Your fragrance acts as an unspoken introduction.',
    options: [
      {
        value: 'Commanding & Mysterious',
        label: 'Commanding & Mysterious',
        desc: 'Architectural, magnetic, unforgettable presence',
      },
      {
        value: 'Graceful & Timeless',
        label: 'Graceful & Timeless',
        desc: 'Poised elegance with effortless warmth',
      },
      {
        value: 'Effortless & Crisp',
        label: 'Effortless & Crisp',
        desc: 'Clean, modern, minimalist clarity',
      },
      {
        value: 'Warm & Sensual',
        label: 'Warm & Sensual',
        desc: 'Intimate, velvet-textured, alluring depth',
      },
    ],
  },
  {
    key: 'occasion' as const,
    step: '03 / 04',
    title: 'Where will this signature accompany you most?',
    subtitle: 'Consider the light, fabric, and atmosphere of your hours.',
    options: [
      { value: 'Daytime & Work', label: 'Daytime & Work', desc: 'Tailored clarity for sunlit hours' },
      { value: 'Evening & Formal', label: 'Evening & Formal', desc: 'Black-tie poise and nocturnal depth' },
      { value: 'Intimate & Night Out', label: 'Intimate & Night Out', desc: 'Close-encounter magnetic warmth' },
      { value: 'Daily Signature', label: 'Daily Signature', desc: 'A versatile year-round emblem' },
    ],
  },
  {
    key: 'intensity' as const,
    step: '04 / 04',
    title: 'How close or projecting should your trail be?',
    subtitle: 'Choose your preferred sillage and concentration weight.',
    options: [
      { value: 'Light & Airy', label: 'Light & Airy', desc: 'Luminous skin-fresh veil (7–9 hrs)' },
      { value: 'Balanced & Versatile', label: 'Balanced & Versatile', desc: 'Measured, polished aura (10–12 hrs)' },
      { value: 'Rich & Long-Lasting', label: 'Rich & Long-Lasting', desc: 'Structured extrait projection (10–12 hrs)' },
      { value: 'Deep & Resin-Rich', label: 'Deep & Resin-Rich', desc: 'Opulent signature trail (12–14+ hrs)' },
    ],
  },
];

function scoreProduct(product: Product, answers: QuizAnswers): number {
  let score = 0;

  // Primary aroma preference match (+45)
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

  // Character tag match (+25)
  if (
    answers.character &&
    product.character_tags?.some((tag) => tag === answers.character)
  ) {
    score += 25;
  }

  // Occasion tag match (+15)
  if (
    answers.occasion &&
    product.occasion_tags?.some((tag) => tag === answers.occasion)
  ) {
    score += 15;
  }

  // Intensity match (+15)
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
    <div className="page-enter bg-obsidian min-h-[85vh] py-16 md:py-24 px-5 md:px-10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-4 mb-14">
          <p className="text-[10px] uppercase tracking-[0.36em] text-champagne inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>OLFACTORY CONSULTATION</span>
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-ivory font-normal">
            DISCOVER YOUR SIGNATURE SCENT
          </h1>
          <p className="text-sm text-ivory-muted font-light max-w-xl mx-auto">
            Answer four concise questions to reveal the LA REINE composition tailored to your
            temperament and hours.
          </p>
        </div>

        {!completed ? (
          <div className="bg-charcoal/50 border border-white/10 p-7 sm:p-10 md:p-12 space-y-8">
            {/* Progress */}
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-champagne">
              <span>Step {currentQuestion.step}</span>
              <div className="w-36 h-[2px] bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-champagne transition-all duration-500"
                  style={{ width: `${((stepIndex + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="font-serif text-3xl md:text-4xl text-ivory font-normal">
                {currentQuestion.title}
              </h2>
              <p className="text-sm text-ivory-muted font-light">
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
                        ? 'bg-ivory text-obsidian border-ivory'
                        : 'bg-obsidian/70 border-white/15 hover:border-champagne/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-serif text-2xl ${
                          selected
                            ? 'text-obsidian'
                            : 'text-ivory group-hover:text-champagne'
                        }`}
                      >
                        {opt.label}
                      </span>
                      <ArrowRight
                        className={`w-4 h-4 ${
                          selected ? 'text-obsidian' : 'text-champagne'
                        }`}
                      />
                    </div>
                    <p
                      className={`mt-2 text-xs font-light ${
                        selected ? 'text-obsidian/80' : 'text-ivory-muted'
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
                className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-ivory-subtle hover:text-ivory"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous Question</span>
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-10">
            {/* Top Primary Recommendation */}
            {recommendations[0] && (
              <div className="bg-charcoal/50 border border-champagne/40 p-7 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-5 aspect-[4/5] bg-obsidian border border-white/10 overflow-hidden">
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
                    <span className="text-[10px] uppercase tracking-[0.28em] text-champagne">
                      Your Primary Signature
                    </span>
                    <span className="px-3 py-1 bg-champagne/15 border border-champagne/40 text-[10px] uppercase tracking-[0.2em] text-champagne">
                      {recommendations[0].matchScore}% Match
                    </span>
                  </div>

                  <h2 className="font-serif text-4xl md:text-5xl text-ivory font-normal">
                    {recommendations[0].product.name}
                  </h2>
                  <p className="text-xs uppercase tracking-[0.22em] text-ivory-subtle">
                    {recommendations[0].product.aroma_family} &middot;{' '}
                    {recommendations[0].product.collection}
                  </p>
                  <p className="text-sm text-ivory-muted font-light leading-relaxed">
                    {recommendations[0].product.description}
                  </p>

                  <div className="pt-2 text-xs text-ivory-muted space-y-1">
                    <p>
                      <span className="text-champagne">Top:</span>{' '}
                      {recommendations[0].product.fragrance_notes.top.join(', ')}
                    </p>
                    <p>
                      <span className="text-champagne">Heart:</span>{' '}
                      {recommendations[0].product.fragrance_notes.middle.join(', ')}
                    </p>
                    <p>
                      <span className="text-champagne">Base:</span>{' '}
                      {recommendations[0].product.fragrance_notes.base.join(', ')}
                    </p>
                  </div>

                  <p className="text-xl text-ivory tracking-wider pt-2">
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
                      className="px-7 py-3.5 bg-ivory text-obsidian text-[10px] uppercase tracking-[0.24em] font-medium hover:bg-champagne transition-colors"
                    >
                      Add to Bag
                    </button>
                    <Link
                      to={`/product/${recommendations[0].product.slug}`}
                      className="px-7 py-3.5 border border-white/25 text-ivory text-[10px] uppercase tracking-[0.24em] hover:border-champagne hover:text-champagne transition-colors"
                    >
                      View Full Details
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Secondary Recommendations */}
            {recommendations.length > 1 && (
              <div className="space-y-5">
                <h3 className="text-[11px] uppercase tracking-[0.28em] text-ivory-subtle">
                  Complementary Alternatives
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {recommendations.slice(1).map(({ product, matchScore }) => (
                    <div
                      key={product.id}
                      className="flex gap-5 p-5 border border-white/10 bg-charcoal/40"
                    >
                      <img
                        src={product.images[0] || '/images/prod-nocturne.jpg'}
                        alt={product.name}
                        className="w-24 h-28 object-cover bg-obsidian shrink-0"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] uppercase tracking-[0.2em] text-champagne">
                              {product.aroma_family}
                            </span>
                            <span className="text-[10px] text-ivory-subtle">
                              {matchScore}% Match
                            </span>
                          </div>
                          <h4 className="font-serif text-2xl text-ivory mt-1">
                            {product.name}
                          </h4>
                          <p className="text-xs text-ivory-muted mt-1">
                            {formatIDR(product.price)}
                          </p>
                        </div>
                        <div className="flex gap-3 mt-3">
                          <Link
                            to={`/product/${product.slug}`}
                            className="text-[10px] uppercase tracking-[0.2em] text-champagne hover:underline"
                          >
                            View Details
                          </Link>
                          <button
                            type="button"
                            onClick={() => addToCart(product, product.size, 1)}
                            className="text-[10px] uppercase tracking-[0.2em] text-ivory hover:text-champagne"
                          >
                            Add to Bag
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
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-[10px] uppercase tracking-[0.24em] text-ivory-muted hover:text-ivory hover:border-champagne transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Consultation</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
