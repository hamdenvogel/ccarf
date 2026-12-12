import { Injectable, computed, signal } from '@angular/core';
import { QUESTIONS } from '../data/questions';
import {
  AnswerRecord,
  AttemptItem,
  OptionKey,
  Question,
  QuizMode,
  QuizSession,
  QuizStartOptions,
  SavedAttempt,
} from '../models/question.model';

const EMPTY: QuizSession = {
  mode: 'study',
  scenarioFilter: null,
  domainFilter: null,
  questionIds: [],
  currentIndex: 0,
  answers: {},
  revealed: {},
  finished: false,
  startedAt: '',
  finishedAt: null,
  helpPt: false,
  historySaved: false,
};

@Injectable({ providedIn: 'root' })
export class QuizService {
  readonly questions = QUESTIONS;
  readonly session = signal<QuizSession>(EMPTY);

  readonly pool = computed(() => {
    const ids = this.session().questionIds;
    return ids
      .map((id) => this.questions.find((q) => q.id === id))
      .filter((q): q is Question => !!q);
  });

  readonly currentQuestion = computed(() => this.pool()[this.session().currentIndex] ?? null);

  readonly progress = computed(() => {
    const total = this.pool().length;
    const current = this.session().currentIndex + 1;
    return { current, index: this.session().currentIndex, total, pct: total ? (current / total) * 100 : 0 };
  });

  readonly score = computed(() => {
    const answers = this.session().answers;
    let correct = 0;
    const byScenarioMap = new Map<string, { scenario: string; correct: number; total: number }>();

    for (const q of this.pool()) {
      const ok = this.isCorrect(q, answers[q.id] ?? []);
      if (ok) correct++;
      const key = q.scenario.en;
      const row = byScenarioMap.get(key) ?? { scenario: key, correct: 0, total: 0 };
      row.total++;
      if (ok) row.correct++;
      byScenarioMap.set(key, row);
    }

    const total = this.pool().length;
    return {
      correct,
      total,
      percent: total ? Math.round((correct / total) * 100) : 0,
      pct: total ? Math.round((correct / total) * 100) : 0,
      byScenario: [...byScenarioMap.values()],
    };
  });

  readonly records = computed((): AnswerRecord[] => {
    const answers = this.session().answers;
    return this.pool().map((q) => ({
      questionId: q.id,
      selected: answers[q.id] ?? [],
      correct: this.isCorrect(q, answers[q.id] ?? []),
    }));
  });

  scenarios(): string[] {
    return [...new Set(this.questions.map((q) => q.scenario.en))];
  }

  domains(): string[] {
    return [...new Set(this.questions.map((q) => q.domainHint.en))].sort((a, b) =>
      a.localeCompare(b)
    );
  }

  filteredCount(scenarioEn: string | null, domainEn: string | null): number {
    return this.questions.filter((q) => {
      if (scenarioEn && q.scenario.en !== scenarioEn) return false;
      if (domainEn && q.domainHint.en !== domainEn) return false;
      return true;
    }).length;
  }

  start(options: QuizStartOptions | QuizMode, scenarioEn: string | null = null, shuffle = true): void {
    const opts: QuizStartOptions =
      typeof options === 'string'
        ? { mode: options, scenarioEn, shuffle }
        : options;

    const mode = opts.mode;
    const scenarioFilter = opts.scenarioEn ?? null;
    const domainFilter = opts.domainEn ?? null;
    const shufflePool = opts.shuffle !== false;

    let pool = [...this.questions];
    if (opts.questionIds?.length) {
      const idSet = new Set(opts.questionIds);
      pool = pool.filter((q) => idSet.has(q.id));
      // Keep order of requested IDs when not shuffling
      if (!shufflePool) {
        pool = opts.questionIds
          .map((id) => pool.find((q) => q.id === id))
          .filter((q): q is Question => !!q);
      }
    } else {
      if (scenarioFilter) pool = pool.filter((q) => q.scenario.en === scenarioFilter);
      if (domainFilter) pool = pool.filter((q) => q.domainHint.en === domainFilter);
    }

    if (shufflePool) pool = this.shuffle(pool);

    const count = opts.questionCount;
    if (count != null && count > 0 && count < pool.length) {
      pool = pool.slice(0, count);
    }

    this.session.set({
      mode,
      scenarioFilter,
      domainFilter,
      questionIds: pool.map((q) => q.id),
      currentIndex: 0,
      answers: {},
      revealed: {},
      finished: false,
      startedAt: new Date().toISOString(),
      finishedAt: null,
      helpPt: false,
      historySaved: false,
    });
  }

  markHistorySaved(): void {
    this.session.update((s) => ({ ...s, historySaved: true }));
  }

  toggleHelpPt(): void {
    this.session.update((s) => ({ ...s, helpPt: !s.helpPt }));
  }

  setHelpPt(on: boolean): void {
    this.session.update((s) => ({ ...s, helpPt: on }));
  }

  getQuestion(id: number): Question | undefined {
    return this.questions.find((q) => q.id === id);
  }

  getAnswer(id: number): OptionKey[] {
    return this.session().answers[id] ?? [];
  }

  isAnswered(id: number): boolean {
    const q = this.getQuestion(id);
    if (!q) return false;
    return this.isComplete(q, this.getAnswer(id));
  }

  isComplete(q: Question, selected: OptionKey[] | undefined): boolean {
    const sel = selected ?? [];
    return sel.length === q.correct.length;
  }

  select(key: OptionKey): void {
    const q = this.currentQuestion();
    if (!q) return;
    const s = this.session();
    if (s.finished || s.revealed[q.id]) return;

    const needed = q.correct.length;
    const prev = s.answers[q.id] ?? [];

    let next: OptionKey[];
    if (needed <= 1) {
      next = [key];
      this.session.update((cur) => ({
        ...cur,
        answers: { ...cur.answers, [q.id]: next },
        revealed:
          cur.mode === 'study'
            ? { ...cur.revealed, [q.id]: true }
            : cur.revealed,
      }));
      return;
    }

    if (prev.includes(key)) {
      next = prev.filter((k) => k !== key);
    } else if (prev.length < needed) {
      next = [...prev, key];
    } else {
      next = [...prev.slice(1), key];
    }

    this.session.update((cur) => ({
      ...cur,
      answers: { ...cur.answers, [q.id]: next },
    }));
  }

  confirmMulti(): void {
    const q = this.currentQuestion();
    if (!q || q.correct.length <= 1) return;
    const selected = this.session().answers[q.id] ?? [];
    if (selected.length !== q.correct.length) return;
    this.reveal();
  }

  reveal(): void {
    const q = this.currentQuestion();
    if (!q) return;
    this.session.update((s) => ({
      ...s,
      revealed: { ...s.revealed, [q.id]: true },
    }));
  }

  next(): void {
    const s = this.session();
    if (s.currentIndex >= s.questionIds.length - 1) {
      this.finish();
      return;
    }
    this.session.update((cur) => ({ ...cur, currentIndex: cur.currentIndex + 1 }));
  }

  prev(): void {
    this.session.update((s) => ({
      ...s,
      currentIndex: Math.max(0, s.currentIndex - 1),
    }));
  }

  goTo(index: number): void {
    const s = this.session();
    if (index < 0 || index >= s.questionIds.length) return;
    this.session.update((cur) => ({ ...cur, currentIndex: index }));
  }

  finish(): void {
    this.session.update((s) => ({
      ...s,
      finished: true,
      finishedAt: s.finishedAt ?? new Date().toISOString(),
    }));
  }

  reset(): void {
    this.session.set(EMPTY);
  }

  isCorrect(q: Question, selected: OptionKey[]): boolean {
    if (selected.length !== q.correct.length) return false;
    const want = new Set(q.correct);
    return selected.every((k) => want.has(k));
  }

  isRevealed(id: number): boolean {
    const s = this.session();
    return s.mode === 'study' ? !!s.revealed[id] : s.finished;
  }

  missedIds(): number[] {
    return this.pool()
      .filter((q) => !this.isCorrect(q, this.getAnswer(q.id)))
      .map((q) => q.id);
  }

  buildSavedAttempt(): SavedAttempt | null {
    const s = this.session();
    if (!s.questionIds.length) return null;
    const score = this.score();
    const items: AttemptItem[] = this.pool().map((q) => {
      const selected = this.getAnswer(q.id);
      return {
        questionId: q.id,
        selected,
        correctKeys: [...q.correct],
        isCorrect: this.isCorrect(q, selected),
        scenarioEn: q.scenario.en,
        domainEn: q.domainHint.en,
      };
    });

    return {
      id: `attempt-${Date.now()}`,
      version: 1,
      startedAt: s.startedAt || new Date().toISOString(),
      finishedAt: s.finishedAt || new Date().toISOString(),
      mode: s.mode,
      scenarioFilter: s.scenarioFilter,
      domainFilter: s.domainFilter,
      correct: score.correct,
      total: score.total,
      percent: score.percent,
      items,
    };
  }

  loadAttemptForReview(attempt: SavedAttempt): void {
    const answers: Record<number, OptionKey[]> = {};
    const revealed: Record<number, boolean> = {};
    for (const item of attempt.items) {
      answers[item.questionId] = [...item.selected];
      revealed[item.questionId] = true;
    }
    this.session.set({
      mode: 'study',
      scenarioFilter: attempt.scenarioFilter,
      domainFilter: attempt.domainFilter,
      questionIds: attempt.items.map((i) => i.questionId),
      currentIndex: 0,
      answers,
      revealed,
      finished: true,
      startedAt: attempt.startedAt,
      finishedAt: attempt.finishedAt,
      helpPt: false,
      historySaved: true,
    });
  }

  private shuffle<T>(arr: T[]): T[] {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
}
