import { Component, HostListener, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LanguageService } from '../../services/language.service';
import { QuizService } from '../../services/quiz.service';
import { LocalizedText, OptionKey } from '../../models/question.model';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './quiz.component.html',
  styleUrl: './quiz.component.scss',
})
export class QuizComponent implements OnInit, OnDestroy {
  readonly lang = inject(LanguageService);
  readonly quiz = inject(QuizService);
  private readonly router = inject(Router);

  /** Blocks leftover Space/Enter from the Home start button activating option A. */
  readonly interactionReady = signal(false);
  private readyTimer: ReturnType<typeof setTimeout> | null = null;

  showBreakdown = true;
  showExample = true;

  readonly progressPct = computed(() => {
    const p = this.quiz.progress();
    if (!p.total) return 0;
    return Math.round((p.current / p.total) * 100);
  });

  ngOnInit(): void {
    if (!this.quiz.session().questionIds.length) {
      void this.router.navigate(['/']);
      return;
    }

    // Drop focus so leftover Space/Enter from Home cannot activate option A.
    queueMicrotask(() => {
      const el = document.activeElement;
      if (el instanceof HTMLElement) el.blur();
    });

    this.readyTimer = setTimeout(() => this.interactionReady.set(true), 450);
  }

  ngOnDestroy(): void {
    if (this.readyTimer) clearTimeout(this.readyTimer);
  }

  /** Primary text follows EN/PT toggle. */
  txt(text: LocalizedText): string {
    return this.lang.t(text);
  }

  /** Other language for side-by-side “classmate” help. */
  other(text: LocalizedText): string {
    return this.lang.lang() === 'en' ? text.pt : text.en;
  }

  helpOn(): boolean {
    return this.quiz.session().helpPt;
  }

  helpButtonLabel(): string {
    if (this.lang.lang() === 'en') {
      return this.helpOn() ? 'Hide PT help' : 'PT help (classmate)';
    }
    return this.helpOn() ? 'Ocultar inglês (exame)' : 'Ver inglês (exame)';
  }

  helpHint(): string {
    return this.lang.ui(
      'Questions follow EN/PT above. Use PT help to see Portuguese beside the English exam wording.',
      'As questões seguem o EN/PT acima. Use “Ver inglês” para ver o enunciado do exame ao lado do português.'
    );
  }

  helpBlockLabel(): string {
    return this.lang.lang() === 'en'
      ? this.lang.ui('Portuguese help', 'Ajuda em português')
      : this.lang.ui('English (exam wording)', 'Inglês (texto do exame)');
  }

  optionsLocked(): boolean {
    const s = this.quiz.session();
    const q = this.quiz.currentQuestion();
    if (!q) return true;
    if (!this.interactionReady()) return true;
    return (s.mode === 'study' && this.quiz.isRevealed(q.id)) || s.finished;
  }

  dotState(id: number): '' | 'hit' | 'miss' {
    if (!this.quiz.isRevealed(id)) return '';
    const q = this.quiz.getQuestion(id);
    if (!q) return '';
    return this.quiz.isCorrect(q, this.quiz.getAnswer(id)) ? 'hit' : 'miss';
  }

  select(key: OptionKey, event?: Event): void {
    if (!this.interactionReady()) {
      event?.preventDefault();
      event?.stopPropagation();
      return;
    }
    this.quiz.select(key);
  }

  optionClass(key: OptionKey): string {
    const q = this.quiz.currentQuestion();
    const s = this.quiz.session();
    if (!q) return '';

    const selected = s.answers[q.id] ?? [];
    const revealed = this.quiz.isRevealed(q.id);

    if (!revealed) {
      return selected.includes(key) ? 'selected' : '';
    }

    if (q.correct.includes(key)) return 'correct';
    if (selected.includes(key)) return 'wrong';
    return '';
  }

  selectedCount(): number {
    const q = this.quiz.currentQuestion();
    return q ? (this.quiz.session().answers[q.id] ?? []).length : 0;
  }

  canConfirm(): boolean {
    const s = this.quiz.session();
    const q = this.quiz.currentQuestion();
    if (!q || s.finished || !this.interactionReady()) return false;
    return (
      s.mode === 'study' &&
      q.correct.length > 1 &&
      !this.quiz.isRevealed(q.id) &&
      this.quiz.isComplete(q, s.answers[q.id])
    );
  }

  confirm(): void {
    if (this.canConfirm()) this.quiz.reveal();
  }

  next(): void {
    const s = this.quiz.session();
    if (s.currentIndex >= s.questionIds.length - 1) {
      this.quiz.finish();
      void this.router.navigate(['/results']);
      return;
    }
    this.quiz.next();
  }

  canProceed(): boolean {
    const s = this.quiz.session();
    const q = this.quiz.currentQuestion();
    if (!q) return false;
    if (s.finished) return true;
    if (s.mode === 'study') return this.quiz.isRevealed(q.id);
    return this.quiz.isComplete(q, s.answers[q.id]);
  }

  finishEarly(): void {
    this.quiz.finish();
    void this.router.navigate(['/results']);
  }

  isLast(): boolean {
    const s = this.quiz.session();
    return s.currentIndex >= s.questionIds.length - 1;
  }

  @HostListener('window:keydown', ['$event'])
  onKey(event: KeyboardEvent): void {
    if (!this.interactionReady()) return;
    if (event.repeat || event.isComposing) return;

    const tag = (event.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    const key = event.key.toUpperCase();
    if (key.length === 1 && ['A', 'B', 'C', 'D', 'E'].includes(key)) {
      const q = this.quiz.currentQuestion();
      if (q?.options.some((o) => o.key === key) && !this.optionsLocked()) {
        event.preventDefault();
        this.select(key as OptionKey);
      }
      return;
    }

    if (event.key === 'h' || event.key === 'H') {
      event.preventDefault();
      this.quiz.toggleHelpPt();
      return;
    }

    if (event.key === 'Enter') {
      if (this.canConfirm()) {
        event.preventDefault();
        this.confirm();
      } else if (this.canProceed()) {
        event.preventDefault();
        this.next();
      }
    }
  }
}
