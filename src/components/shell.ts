import { PROJECT_REPO, SITE } from '../content/site';
import type { Bi, ValidationStatus } from '../data/types';
import { esc } from '../lib/format';
import { L, tr, statusLabel } from '../i18n';

/** The site is read as one sequence of chapters; the order drives headers, "next" links and the nav. */
export const SEQUENCE: { id: string; href: string; label: Bi; short: Bi }[] = [
  { id: 'home', href: '#/', label: { en: 'Atlas', ar: 'الأطلس' }, short: { en: 'Atlas', ar: 'الأطلس' } },
  { id: 'overview', href: '#/overview', label: { en: 'Project overview', ar: 'نظرة على المشروع' }, short: { en: 'Overview', ar: 'المشروع' } },
  { id: 'hub', href: '#/observatory', label: { en: 'Observatory', ar: 'المرصد' }, short: { en: 'Observatory', ar: 'المرصد' } },
  { id: 'journey', href: '#/journey', label: { en: 'Data journey', ar: 'رحلة البيانات' }, short: { en: 'Journey', ar: 'الرحلة' } },
  { id: 'insights', href: '#/insights', label: { en: 'Insights', ar: 'الرؤى والتوصيات' }, short: { en: 'Insights', ar: 'الرؤى' } },
  { id: 'lab', href: '#/lab', label: { en: 'Analytics Lab', ar: 'مختبر التحليلات' }, short: { en: 'Lab', ar: 'المختبر' } },
  { id: 'sim', href: '#/simulator', label: { en: 'Decision Simulator', ar: 'محاكي القرار' }, short: { en: 'Simulator', ar: 'المحاكي' } },
  { id: 'engineering', href: '#/engineering', label: { en: 'Engineering', ar: 'الهندسة' }, short: { en: 'Engineering', ar: 'الهندسة' } },
  { id: 'team', href: '#/team', label: { en: 'Team and resources', ar: 'الفريق والموارد' }, short: { en: 'Team', ar: 'الفريق' } },
];

export const position = (id: string) => SEQUENCE.findIndex((s) => s.id === id);

/** Page header: title, standfirst and the page's place in the sequence (a real order, so it is numbered). */
export function pageHeader(id: string, title: string, standfirst: string, extra = '') {
  const i = position(id);
  return `
  <header class="page-head">
    <nav class="crumbs" aria-label="${L('Breadcrumb', 'مسار التنقل')}"><ol><li><a href="#/">${L('Atlas', 'الأطلس')}</a></li><li aria-current="page">${SEQUENCE[i] ? tr(SEQUENCE[i].label) : title}</li></ol></nav>
    <p class="page-pos num" aria-hidden="true"><span>${String(i).padStart(2, '0')}</span> ${L('of', 'من')} ${String(SEQUENCE.length - 1).padStart(2, '0')}</p>
    <h1 class="display page-title">${title}</h1>
    <p class="lede page-standfirst">${standfirst}</p>
    ${extra}
  </header>`;
}

/** Large link to the next chapter, so every page ends by pointing forward. */
export function nextChapter(id: string, teaser: string) {
  const i = position(id);
  const next = SEQUENCE[(i + 1) % SEQUENCE.length];
  return `
  <a class="next-chapter" href="${next.href}">
    <span class="nc-kicker">${L('Next', 'التالي')}</span>
    <span class="nc-title display">${tr(next.label)}</span>
    <span class="nc-teaser">${teaser}</span>
    <span class="nc-dial" aria-hidden="true"></span>
  </a>`;
}

/** A status mark. 'placeholder' is for content awaiting real material; 'pending' for unconfirmed facts. */
export function statusBadge(status: ValidationStatus | 'placeholder' | 'pending' | 'completed' | 'progress', label?: string) {
  const text: Record<string, string> = {
    placeholder: L('Placeholder', 'عنصر نائب'), pending: L('Awaiting confirmation', 'بانتظار التأكيد'),
    completed: L('Completed', 'مكتمل'), progress: L('In progress', 'قيد التنفيذ'),
  };
  return `<span class="status status-${status}">${label ?? text[status] ?? statusLabel(status as ValidationStatus)}</span>`;
}

/** A deliverable's name, linked to the published file when there is one. */
export function resourceLabel(r: { label: Bi; href?: string }) {
  if (!r.href) return tr(r.label);
  return `<a class="text-link" href="${esc(r.href)}" target="_blank" rel="noopener noreferrer">${tr(r.label)}<span class="sr-only"> ${L('(opens in a new tab)', '(يُفتح في علامة تبويب جديدة)')}</span></a>`;
}

/** Where this website sits: the team's Power BI project, this site's own source, and its author. */
const FOOTER_LINKS: { label: Bi; href: string }[] = [
  { label: { en: 'Power BI report, SQL and Python', ar: 'تقرير Power BI وSQL وPython' }, href: PROJECT_REPO },
  { label: { en: 'Source code of this website', ar: 'الشيفرة المصدرية لهذا الموقع' }, href: 'https://github.com/OmarRez2/meridian-intelligence' },
  { label: { en: 'Built by Omar Rezk', ar: 'بناه عمر رزق' }, href: 'https://omarrez2.github.io/' },
];

export function siteFooter() {
  return `
  <footer class="site-foot">
    <div class="sf-brand">
      <p class="sf-name display">${SITE.name}</p>
      <p>${L(`${SITE.programme}, Professional Data Analyst track. Built on Microsoft’s Wide World Importers sample database.`, 'مشروع تخرج مبادرة رواد مصر الرقمية (DEPI)، مسار محلل البيانات المحترف. مبني على قاعدة بيانات Wide World Importers النموذجية من Microsoft.')}</p>
    </div>
    <nav class="sf-nav" aria-label="${L('Footer', 'روابط التذييل')}">
      <ul>${SEQUENCE.map((s) => `<li><a href="${s.href}">${tr(s.label)}</a></li>`).join('')}<li><a href="#/present">${L('Presentation mode', 'وضع العرض التقديمي')}</a></li><li><a href="#/directions">${L('Design directions', 'الاتجاهات التصميمية')}</a></li></ul>
      <ul class="sf-links">${FOOTER_LINKS.map((l) => `<li>${resourceLabel(l)}</li>`).join('')}</ul>
    </nav>
    <div class="sf-notice">
      <p><span class="status status-reconciled">${statusLabel('reconciled')}</span></p>
      <p>${L('Figures are computed by this website from the project’s read-only exports of the Wide World Importers database and reconcile with the team’s SQL benchmarks. The website’s own analysis has not yet been reviewed or approved by the team.', 'الأرقام محسوبة في هذا الموقع من مستخرجات المشروع للقراءة فقط من قاعدة بيانات Wide World Importers، وهي مطابقة لمعايير الفريق المحسوبة بـ SQL. أما تحليلات الموقع الخاصة فلم يراجعها الفريق أو يعتمدها بعد.')}</p>
    </div>
  </footer>`;
}
