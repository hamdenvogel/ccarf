import { Injectable, inject } from '@angular/core';
import { QUESTIONS } from '../data/questions';
import { Lang } from '../models/question.model';
import { LanguageService } from './language.service';
import { QuizService } from './quiz.service';

@Injectable({ providedIn: 'root' })
export class ExportService {
  private readonly lang = inject(LanguageService);
  private readonly quiz = inject(QuizService);

  exportJson(includeAnswers = true): void {
    const lang = this.lang.lang();
    const payload = QUESTIONS.map((q) => ({
      id: q.id,
      scenario: q.scenario[lang],
      stem: q.stem[lang],
      options: q.options.map((o) => ({
        key: o.key,
        text: o.text[lang],
        ...(includeAnswers
          ? {
              why: o.why[lang],
              howToMakeCorrect: o.howToMakeCorrect?.[lang],
            }
          : {}),
      })),
      ...(includeAnswers
        ? {
            correct: q.correct,
            explanation: q.explanation[lang],
            keyTakeaway: q.keyTakeaway[lang],
            workedExample: q.workedExample[lang],
            domainHint: q.domainHint[lang],
          }
        : {}),
    }));
    this.download(
      JSON.stringify({ exportedAt: new Date().toISOString(), language: lang, questions: payload }, null, 2),
      `ccarf-questions-${lang}.json`,
      'application/json'
    );
  }

  exportMarkdown(includeAnswers = true): void {
    const lang = this.lang.lang();
    const lines: string[] = [
      `# CCAR-F Sample Questions (${lang.toUpperCase()})`,
      '',
      `_Personal study export · ${new Date().toLocaleString()}_`,
      '',
    ];

    let currentScenario = '';
    for (const q of QUESTIONS) {
      const scenario = q.scenario[lang];
      if (scenario !== currentScenario) {
        currentScenario = scenario;
        lines.push(`## ${scenario}`, '');
      }
      lines.push(`### Q${q.id}`, '', q.stem[lang], '');
      for (const o of q.options) {
        lines.push(`- **${o.key}.** ${o.text[lang]}`);
      }
      if (includeAnswers) {
        lines.push('', `**Answer:** ${q.correct.join(', ')}`, '', `**Explanation:** ${q.explanation[lang]}`, '');
        lines.push(`**Exam pattern:** ${q.keyTakeaway[lang]}`, '', '**Why each option:**', '');
        for (const o of q.options) {
          const tag = q.correct.includes(o.key) ? 'correct' : 'incorrect';
          lines.push(`- **${o.key} (${tag}):** ${o.why[lang]}`);
          if (o.howToMakeCorrect) {
            lines.push(`  - When it would be correct: ${o.howToMakeCorrect[lang]}`);
          }
        }
        lines.push('', `**Worked example:**`, '', q.workedExample[lang], '', `_${q.domainHint[lang]}_`, '');
      } else {
        lines.push('');
      }
    }

    this.download(lines.join('\n'), `ccarf-questions-${lang}.md`, 'text/markdown');
  }

  exportCsv(includeAnswers = true): void {
    const lang = this.lang.lang();
    const headers = [
      'id',
      'scenario',
      'stem',
      'A',
      'B',
      'C',
      'D',
      'E',
      ...(includeAnswers
        ? [
            'correct',
            'explanation',
            'keyTakeaway',
            'workedExample',
            'whyA',
            'whyB',
            'whyC',
            'whyD',
            'whyE',
            'domainHint',
          ]
        : []),
    ];

    const rows = QUESTIONS.map((q) => {
      const byKey = Object.fromEntries(q.options.map((o) => [o.key, o.text[lang]]));
      const whyByKey = Object.fromEntries(q.options.map((o) => [o.key, o.why[lang]]));
      const cols = [
        q.id,
        q.scenario[lang],
        q.stem[lang],
        byKey['A'],
        byKey['B'],
        byKey['C'],
        byKey['D'],
        byKey['E'],
        ...(includeAnswers
          ? [
              q.correct.join(', '),
              q.explanation[lang],
              q.keyTakeaway[lang],
              q.workedExample[lang],
              whyByKey['A'],
              whyByKey['B'],
              whyByKey['C'],
              whyByKey['D'],
              whyByKey['E'],
              q.domainHint[lang],
            ]
          : []),
      ];
      return cols.map((c) => this.csvEscape(String(c ?? ''))).join(',');
    });

    this.download([headers.join(','), ...rows].join('\n'), `ccarf-questions-${lang}.csv`, 'text/csv');
  }

  exportResults(): void {
    const s = this.quiz.session();
    if (!s) return;
    const lang = this.lang.lang();
    const score = this.quiz.score();
    const lines = [
      `# CCAR-F Quiz Results`,
      '',
      `- Mode: ${s.mode}`,
      `- Started: ${s.startedAt}`,
      `- Score: ${score.correct}/${score.total} (${score.percent}%)`,
      '',
      '## By scenario',
      '',
    ];

    for (const row of score.byScenario) {
      lines.push(`- ${row.scenario}: ${row.correct}/${row.total}`);
    }
    lines.push('', '## Items', '');

    for (const id of s.questionIds) {
      const q = this.quiz.getQuestion(id)!;
      const selected = s.answers[id]?.length ? [...s.answers[id]].sort().join(', ') : '—';
      const ok = this.quiz.isCorrect(q, s.answers[id] ?? []);
      lines.push(
        `### Q${id} ${ok ? '✅' : '❌'}`,
        '',
        q.stem[lang],
        '',
        `- Selected: ${selected}`,
        `- Correct: ${q.correct.join(', ')}`,
        `- ${q.explanation[lang]}`,
        `- Pattern: ${q.keyTakeaway[lang]}`,
        ''
      );
    }

    this.download(lines.join('\n'), `ccarf-results-${Date.now()}.md`, 'text/markdown');
  }

  exportPrintableHtml(): void {
    const lang = this.lang.lang() as Lang;
    const title = lang === 'pt' ? 'CCAR-F — Questões de Amostra' : 'CCAR-F — Sample Questions';
    const whyLabel = lang === 'pt' ? 'Por que cada opção' : 'Why each option';
    const whenLabel = lang === 'pt' ? 'Quando seria correta' : 'When it would be correct';
    const parts: string[] = [
      `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><title>${title}</title>`,
      `<style>
        body{font-family:Georgia,serif;max-width:840px;margin:2rem auto;padding:0 1.25rem;color:#1a1f2e;line-height:1.55}
        h1{font-size:1.6rem} h2{margin-top:2rem;border-bottom:1px solid #ccc;padding-bottom:.35rem}
        .q{margin:1.25rem 0;padding:1rem;border:1px solid #ddd;border-radius:8px}
        .opts{margin:.5rem 0 0;padding-left:1.1rem}
        .ans{margin-top:.75rem;background:#f3f7f4;padding:.75rem;border-radius:6px}
        .why{margin-top:.6rem;font-size:.92rem}
        .worked{white-space:pre-line;margin-top:.5rem}
        @media print{body{margin:0} .q{break-inside:avoid}}
      </style></head><body>`,
      `<h1>${title}</h1>`,
      `<p><em>${new Date().toLocaleString()} · personal study</em></p>`,
    ];

    let current = '';
    for (const q of QUESTIONS) {
      const scenario = q.scenario[lang];
      if (scenario !== current) {
        current = scenario;
        parts.push(`<h2>${this.esc(scenario)}</h2>`);
      }
      parts.push(`<div class="q"><strong>Q${q.id}.</strong> ${this.esc(q.stem[lang])}<ol class="opts" type="A">`);
      for (const o of q.options) {
        parts.push(`<li>${this.esc(o.text[lang])}</li>`);
      }
      parts.push(`</ol><div class="ans"><strong>${lang === 'pt' ? 'Resposta' : 'Answer'}: ${q.correct.join(', ')}</strong><br>${this.esc(q.explanation[lang])}`);
      parts.push(`<br><strong>${lang === 'pt' ? 'Padrão' : 'Pattern'}:</strong> ${this.esc(q.keyTakeaway[lang])}`);
      parts.push(`<div class="why"><strong>${whyLabel}</strong><ul>`);
      for (const o of q.options) {
        parts.push(`<li><strong>${o.key}:</strong> ${this.esc(o.why[lang])}`);
        if (o.howToMakeCorrect) {
          parts.push(` <em>(${whenLabel}: ${this.esc(o.howToMakeCorrect[lang])})</em>`);
        }
        parts.push(`</li>`);
      }
      parts.push(`</ul><div class="worked">${this.esc(q.workedExample[lang])}</div></div></div></div>`);
    }
    parts.push('</body></html>');

    const blob = new Blob([parts.join('')], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, '_blank');
    if (win) {
      setTimeout(() => {
        win.print();
        URL.revokeObjectURL(url);
      }, 400);
    } else {
      this.download(parts.join(''), `ccarf-questions-${lang}.html`, 'text/html');
    }
  }

  private download(content: string, filename: string, mime: string): void {
    const blob = new Blob([content], { type: `${mime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  private csvEscape(value: string): string {
    if (/[",\n]/.test(value)) {
      return `"${value.replace(/"/g, '""')}"`;
    }
    return value;
  }

  private esc(value: string): string {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}
