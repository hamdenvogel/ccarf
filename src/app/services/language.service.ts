import { Injectable, signal, computed } from '@angular/core';
import { Lang, LocalizedText } from '../models/question.model';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly lang = signal<Lang>('en');

  readonly isPt = computed(() => this.lang() === 'pt');

  setLang(lang: Lang): void {
    this.lang.set(lang);
  }

  toggle(): void {
    this.setLang(this.lang() === 'en' ? 'pt' : 'en');
  }

  t(text: LocalizedText): string {
    return text[this.lang()];
  }

  /** UI chrome helper (EN default study language; PT for interface help). */
  ui(en: string, pt: string): string {
    return this.lang() === 'pt' ? pt : en;
  }
}
