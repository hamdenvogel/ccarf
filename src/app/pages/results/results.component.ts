import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { LanguageService } from '../../services/language.service';
import { QuizService } from '../../services/quiz.service';
import { ExportService } from '../../services/export.service';
import { HistoryService } from '../../services/history.service';

type ReviewFilter = 'all' | 'wrong' | 'correct';

/** Official CCAR-F cut is scaled 720/1000; Anthropic does not publish raw→scaled. */
const FULL_EXAM_SIZE = 60;
const PASS_PROXY_PERCENT = 72;

@Component({
  selector: 'app-results',
  standalone: true,
  templateUrl: './results.component.html',
  styleUrl: './results.component.scss',
})
export class ResultsComponent implements OnInit {
  readonly lang = inject(LanguageService);
  readonly quiz = inject(QuizService);
  private readonly exporter = inject(ExportService);
  readonly history = inject(HistoryService);
  private readonly router = inject(Router);

  readonly fullExamSize = FULL_EXAM_SIZE;
  readonly passProxyPercent = PASS_PROXY_PERCENT;

  filter: ReviewFilter = 'all';
  savedNotice = signal(false);

  /** Only for full 60-question runs — rough study proxy, not official scoring. */
  isFullExamSim(): boolean {
    return this.quiz.score().total === FULL_EXAM_SIZE;
  }

  /** Naive map: % × 10 → 100–1000 scale (72% → 720). Illustrative only. */
  estimatedScaledScore(): number {
    return Math.round(this.quiz.score().percent * 10);
  }

  wouldPassProxy(): boolean {
    return this.quiz.score().percent >= PASS_PROXY_PERCENT;
  }

  ngOnInit(): void {
    const s = this.quiz.session();
    if (!s.questionIds.length || !s.finished) {
      void this.router.navigate(['/']);
      return;
    }
    if (!s.historySaved) {
      const attempt = this.quiz.buildSavedAttempt();
      if (attempt) {
        this.history.save(attempt, true);
        this.quiz.markHistorySaved();
        this.savedNotice.set(true);
        setTimeout(() => this.savedNotice.set(false), 3200);
      }
    }
  }

  filteredIds(): number[] {
    const ids = this.quiz.session().questionIds;
    if (this.filter === 'all') return ids;
    return ids.filter((id) => {
      const ok = this.isCorrect(id);
      return this.filter === 'correct' ? ok : !ok;
    });
  }

  missCount(): number {
    return this.quiz.session().questionIds.filter((id) => !this.isCorrect(id)).length;
  }

  reviewById(id: number): void {
    const idx = this.quiz.session().questionIds.indexOf(id);
    if (idx < 0) return;
    this.quiz.goTo(idx);
    void this.router.navigate(['/quiz']);
  }

  restart(): void {
    const s = this.quiz.session();
    this.quiz.start({
      mode: s.mode,
      scenarioEn: s.scenarioFilter,
      domainEn: s.domainFilter,
      shuffle: true,
      questionCount: s.questionIds.length,
    });
    void this.router.navigate(['/quiz']);
  }

  retryMisses(): void {
    const ids = this.quiz.missedIds();
    if (!ids.length) return;
    this.quiz.start({ mode: 'study', questionIds: ids, shuffle: true });
    void this.router.navigate(['/quiz']);
  }

  home(): void {
    this.quiz.reset();
    void this.router.navigate(['/']);
  }

  exportResults(): void {
    this.exporter.exportResults();
  }

  saveTxtAgain(): void {
    const attempt = this.quiz.buildSavedAttempt();
    if (!attempt) return;
    this.history.downloadTxt(attempt);
    this.savedNotice.set(true);
    setTimeout(() => this.savedNotice.set(false), 2500);
  }

  currentSavedId(): string | null {
    const s = this.quiz.session();
    const match = this.history.attempts().find(
      (a) => a.startedAt === s.startedAt && a.finishedAt === (s.finishedAt ?? a.finishedAt)
    );
    return match?.id ?? null;
  }

  removeCurrentFromHistory(): void {
    const id = this.currentSavedId();
    if (!id) return;
    const ok = confirm(
      this.lang.ui(
        'Remove this result from local history?',
        'Remover este resultado do histórico local?'
      )
    );
    if (!ok) return;
    this.history.remove(id);
  }

  clearAllHistory(): void {
    const n = this.history.attempts().length;
    if (!n) return;
    const ok = confirm(
      this.lang.ui(
        `Clear all ${n} saved attempt(s) from this browser? This cannot be undone.`,
        `Limpar todas as ${n} tentativa(s) salvas neste navegador? Não dá para desfazer.`
      )
    );
    if (!ok) return;
    this.history.clear();
  }

  isCorrect(id: number): boolean {
    const q = this.quiz.getQuestion(id);
    return !!q && this.quiz.isCorrect(q, this.quiz.getAnswer(id));
  }

  answerText(id: number): string {
    const selected = this.quiz.getAnswer(id);
    return selected.length ? [...selected].sort().join(', ') : '—';
  }

  correctText(id: number): string {
    const q = this.quiz.getQuestion(id);
    return q ? [...q.correct].sort().join(', ') : '';
  }

  scenarioOf(id: number): string {
    const q = this.quiz.getQuestion(id);
    return q ? this.lang.t(q.scenario) : '';
  }

  domainOf(id: number): string {
    const q = this.quiz.getQuestion(id);
    return q ? this.lang.t(q.domainHint) : '';
  }

  scenarioLabel(en: string): string {
    const q = this.quiz.questions.find((item) => item.scenario.en === en);
    return q ? this.lang.t(q.scenario) : en;
  }
}
