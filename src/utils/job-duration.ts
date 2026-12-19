import { formatDistance, parse } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const DATE_FORMAT = 'yyyy-MM-dd';

function parseDate(date: string): Date {
  return parse(date, DATE_FORMAT, new Date());
}

// Sem data de fim, o emprego é o atual e a duração vai até hoje
export function formatJobDuration(start: string, end?: string): string {
  return formatDistance(parseDate(start), end ? parseDate(end) : new Date(), { locale: ptBR });
}

// O HTML traz a duração do dia do build; no navegador ela é refeita com a data de hoje
export function updateCurrentJobDurations(): void {
  for (const element of document.querySelectorAll<HTMLElement>('[data-current-job-start]')) {
    element.textContent = formatJobDuration(element.dataset.currentJobStart!);
  }
}
