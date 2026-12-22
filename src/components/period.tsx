import type { FunctionComponent } from 'preact';
import Calendar from '~icons/fa6-regular/calendar-days';
import DateFormat from '@components/date-format';
import { formatJobDuration } from '@utils/job-duration';

interface PeriodProps {
  init: string;
  end?: string;
  hasElapsedTime?: boolean;
}

const periodRow = "flex-row flex-nowrap items-center gap-item [font-family:var(--font-body)] text-text-soft leading-tight font-normal text-base";

// As duas versões vão no HTML, e o CSS mostra a que cabe em uma linha na largura do bloco
const Period: FunctionComponent<PeriodProps> = ({ init, end, hasElapsedTime = false }) => (
  <div className="@container">
    <p className={`${periodRow} flex narrow-block:hidden`}>
      <Calendar width={12} height={12} />
      <DateFormat date={init} />
      {' - '}
      <DateFormat date={end} />
      {hasElapsedTime && (
        <>
          {' • '}
          <span data-current-job-start={end ? undefined : init}>{formatJobDuration(init, end)}</span>
        </>
      )}
    </p>
    <p className={`${periodRow} hidden narrow-block:flex`}>
      <Calendar width={12} height={12} />
      <DateFormat date={init} variant="short" />
      {' - '}
      <DateFormat date={end} variant="short" />
    </p>
  </div>
);

export default Period;
