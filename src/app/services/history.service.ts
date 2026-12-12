import { Injectable, computed, inject, signal } from '@angular/core';
import { SavedAttempt } from '../models/question.model';
import { LanguageService } from './language.service';

const STORAGE_KEY = 'ccarf-study-history-v1';
const MAX_STORED = 30;

@Injectable({ providedIn: 'root' })
export class HistoryService {
  private readonly lang = inject(LanguageService);
  private readonly _attempts = signal<SavedAttempt[]>(this.readStorage());

  readonly attempts = this._attempts.asReadonly();
  readonly latest = computed(() => this._attempts()[0] ?? null);

  save(attempt: SavedAttempt, downloadTxt = true): void {
    const next = [attempt, ...this._attempts().filter((a) => a.id !== attempt.id)].slice(
      0,
      MAX_STORED
    );
    this._attempts.set(next);
    this.writeStorage(next);
    if (downloadTxt) this.downloadTxt(attempt);
  }

  remove(id: string): void {
    const next = this._attempts().filter((a) => a.id !== id);
    this._attempts.set(next);
    this.writeStorage(next);
  }

  clear(): void {
    this._attempts.set([]);
    localStorage.removeItem(STORAGE_KEY);
  }

  downloadTxt(attempt: SavedAttempt): void {
    const body = this.formatTxt(attempt);
    const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const stamp = attempt.finishedAt.slice(0, 19).replace(/[:T]/g, '-');
    a.href = url;
    a.download = `ccarf-result-${stamp}-${attempt.percent}pct.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  /** Parse a TXT previously exported by this app (or compatible JSON blob). */
  parseFileContent(raw: string): SavedAttempt {
    const trimmed = raw.trim();
    if (trimmed.startsWith('{')) {
      const parsed = JSON.parse(trimmed) as SavedAttempt;
      this.assertAttempt(parsed);
      return parsed;
    }
    return this.parseTxt(trimmed);
  }

  async loadFromFile(file: File): Promise<SavedAttempt> {
    const text = await file.text();
    const attempt = this.parseFileContent(text);
    this.save(attempt, false);
    return attempt;
  }

  formatTxt(attempt: SavedAttempt): string {
    const lines: string[] = [
      'CCAR-F Study · Attempt Report',
      'FORMAT: ccarf-attempt-v1',
      `ID: ${attempt.id}`,
      `STARTED: ${attempt.startedAt}`,
      `FINISHED: ${attempt.finishedAt}`,
      `MODE: ${attempt.mode}`,
      `SCENARIO_FILTER: ${attempt.scenarioFilter ?? 'ALL'}`,
      `DOMAIN_FILTER: ${attempt.domainFilter ?? 'ALL'}`,
      `SCORE: ${attempt.correct}/${attempt.total} (${attempt.percent}%)`,
      '',
      '--- ITEMS ---',
    ];

    for (const item of attempt.items) {
      lines.push(
        [
          `Q${item.questionId}`,
          `RESULT=${item.isCorrect ? 'CORRECT' : 'WRONG'}`,
          `SELECTED=${item.selected.join(',') || '-'}`,
          `ANSWER=${item.correctKeys.join(',')}`,
          `DOMAIN=${item.domainEn.replace(/\|/g, '/')}`,
          `SCENARIO=${item.scenarioEn.replace(/\|/g, '/')}`,
        ].join(' | ')
      );
    }

    lines.push('', '--- JSON ---', JSON.stringify(attempt));
    return lines.join('\r\n');
  }

  private parseTxt(text: string): SavedAttempt {
    const jsonMarker = text.indexOf('--- JSON ---');
    if (jsonMarker >= 0) {
      const jsonPart = text.slice(jsonMarker + '--- JSON ---'.length).trim();
      const parsed = JSON.parse(jsonPart) as SavedAttempt;
      this.assertAttempt(parsed);
      return parsed;
    }

    const get = (key: string): string => {
      const re = new RegExp(`^${key}:\\s*(.+)$`, 'im');
      const m = text.match(re);
      return m?.[1]?.trim() ?? '';
    };

    const score = get('SCORE');
    const scoreMatch = score.match(/(\d+)\s*\/\s*(\d+)\s*\((\d+)%\)/);
    const items: SavedAttempt['items'] = [];
    const itemBlock = text.includes('--- ITEMS ---')
      ? text.slice(text.indexOf('--- ITEMS ---') + '--- ITEMS ---'.length)
      : text;

    for (const line of itemBlock.split(/\r?\n/)) {
      const t = line.trim();
      if (!t.startsWith('Q')) continue;
      const parts = Object.fromEntries(
        t.split('|').map((p) => {
          const [k, ...rest] = p.trim().split('=');
          return [k.trim(), rest.join('=').trim()];
        })
      );
      const qMatch = t.match(/^Q(\d+)/i);
      if (!qMatch) continue;
      const selected =
        !parts['SELECTED'] || parts['SELECTED'] === '-'
          ? []
          : (parts['SELECTED'].split(',').map((s) => s.trim()) as SavedAttempt['items'][0]['selected']);
      const correctKeys = (parts['ANSWER'] || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean) as SavedAttempt['items'][0]['correctKeys'];
      items.push({
        questionId: Number(qMatch[1]),
        selected,
        correctKeys,
        isCorrect: (parts['RESULT'] || '').toUpperCase() === 'CORRECT',
        domainEn: parts['DOMAIN'] || '',
        scenarioEn: parts['SCENARIO'] || '',
      });
    }

    if (!items.length) {
      throw new Error(this.lang.ui('Could not parse attempt file.', 'Não foi possível ler o arquivo de tentativa.'));
    }

    const attempt: SavedAttempt = {
      id: get('ID') || `attempt-import-${Date.now()}`,
      version: 1,
      startedAt: get('STARTED') || new Date().toISOString(),
      finishedAt: get('FINISHED') || new Date().toISOString(),
      mode: get('MODE') === 'exam' ? 'exam' : 'study',
      scenarioFilter: (() => {
        const v = get('SCENARIO_FILTER');
        return !v || v === 'ALL' ? null : v;
      })(),
      domainFilter: (() => {
        const v = get('DOMAIN_FILTER');
        return !v || v === 'ALL' ? null : v;
      })(),
      correct: scoreMatch ? Number(scoreMatch[1]) : items.filter((i) => i.isCorrect).length,
      total: scoreMatch ? Number(scoreMatch[2]) : items.length,
      percent: scoreMatch
        ? Number(scoreMatch[3])
        : Math.round((items.filter((i) => i.isCorrect).length / items.length) * 100),
      items,
    };
    this.assertAttempt(attempt);
    return attempt;
  }

  private assertAttempt(a: SavedAttempt): void {
    if (!a || a.version !== 1 || !Array.isArray(a.items) || !a.items.length) {
      throw new Error(
        this.lang.ui('Invalid attempt file format.', 'Formato de arquivo de tentativa inválido.')
      );
    }
  }

  private readStorage(): SavedAttempt[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as SavedAttempt[];
      return Array.isArray(parsed) ? parsed.filter((a) => a?.version === 1 && a.items?.length) : [];
    } catch {
      return [];
    }
  }

  private writeStorage(list: SavedAttempt[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }
}
