import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LanguageService } from '../../services/language.service';
import { QuizService } from '../../services/quiz.service';
import { ExportService } from '../../services/export.service';
import { HistoryService } from '../../services/history.service';
import { QuizMode, SavedAttempt } from '../../models/question.model';

const COUNT_PRESETS = [5, 10, 15, 20, 30, 40, 60] as const;

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  readonly lang = inject(LanguageService);
  private readonly quiz = inject(QuizService);
  private readonly exporter = inject(ExportService);
  readonly history = inject(HistoryService);
  private readonly router = inject(Router);

  readonly scenarios = this.quiz.scenarios();
  readonly domains = this.quiz.domains();
  readonly total = this.quiz.questions.length;
  readonly countPresets = COUNT_PRESETS;

  selectedScenario: string | null = null;
  selectedDomain: string | null = null;
  shuffle = true;
  /** 'all' or a number / custom */
  countMode: 'all' | 'custom' | number = 10;
  customCount = 10;
  loadError = signal<string | null>(null);

  availableCount(): number {
    return this.quiz.filteredCount(this.selectedScenario, this.selectedDomain);
  }

  effectiveCount(): number {
    const max = this.availableCount();
    if (this.countMode === 'all') return max;
    const n = this.countMode === 'custom' ? this.customCount : Number(this.countMode);
    return Math.min(Math.max(1, n || 1), max);
  }

  start(mode: QuizMode, event?: Event): void {
    // Avoid leftover Space/Enter from this button activating the first option on /quiz.
    if (event?.target instanceof HTMLElement) {
      event.target.blur();
    }
    this.quiz.start({
      mode,
      scenarioEn: this.selectedScenario,
      domainEn: this.selectedDomain,
      shuffle: this.shuffle,
      questionCount: this.countMode === 'all' ? null : this.effectiveCount(),
    });
    void this.router.navigate(['/quiz']);
  }

  retryMisses(attempt: SavedAttempt): void {
    const ids = attempt.items.filter((i) => !i.isCorrect).map((i) => i.questionId);
    if (!ids.length) return;
    this.quiz.start({
      mode: 'study',
      questionIds: ids,
      shuffle: true,
    });
    void this.router.navigate(['/quiz']);
  }

  reviewAttempt(attempt: SavedAttempt): void {
    this.quiz.loadAttemptForReview(attempt);
    void this.router.navigate(['/results']);
  }

  async onHistoryFile(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    this.loadError.set(null);
    try {
      const attempt = await this.history.loadFromFile(file);
      this.quiz.loadAttemptForReview(attempt);
      void this.router.navigate(['/results']);
    } catch (err) {
      this.loadError.set(err instanceof Error ? err.message : String(err));
    }
  }

  scenarioLabel(en: string): string {
    const q = this.quiz.questions.find((item) => item.scenario.en === en);
    return q ? this.lang.t(q.scenario) : en;
  }

  domainLabel(en: string): string {
    const q = this.quiz.questions.find((item) => item.domainHint.en === en);
    return q ? this.lang.t(q.domainHint) : en;
  }

  scenarioCount(en: string): number {
    return this.quiz.questions.filter((item) => item.scenario.en === en).length;
  }

  hasMisses(attempt: SavedAttempt): boolean {
    return attempt.items.some((i) => !i.isCorrect);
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
    if (ok) this.history.clear();
  }

  removeAttempt(id: string): void {
    const ok = confirm(
      this.lang.ui(
        'Remove this attempt from local history?',
        'Remover esta tentativa do histórico local?'
      )
    );
    if (ok) this.history.remove(id);
  }

  shortDate(iso: string): string {
    try {
      return new Date(iso).toLocaleString(this.lang.lang() === 'pt' ? 'pt-BR' : 'en-US', {
        dateStyle: 'short',
        timeStyle: 'short',
      });
    } catch {
      return iso;
    }
  }

  exportJson(): void {
    this.exporter.exportJson(true);
  }

  exportMd(): void {
    this.exporter.exportMarkdown(true);
  }

  exportCsv(): void {
    this.exporter.exportCsv(true);
  }

  exportPrint(): void {
    this.exporter.exportPrintableHtml();
  }
}
