import type { FunctionComponent } from 'preact';
import Calendar from '~icons/fa6-regular/calendar-days';
import HomeWork from "~icons/ic/round-home-work";
import Work from "~icons/ic/baseline-work";
import { jobs } from "../database.json";
import Title from "@components/title";
import Blockquote from "@components/blockquote";
import DateFormat from '@components/date-format';
import { formatJobDuration } from '@utils/job-duration';
import { parseStarDescription } from '@utils/star-description';
import { DISPLAYED_JOBS } from '@utils/resume-limits';

const infoRow = "flex flex-row flex-nowrap items-center gap-item [font-family:var(--font-body)] leading-tight font-normal text-base";

const ProfessionalExperience: FunctionComponent = () => {
  return (
    <section className="[font-family:var(--font-body)] flex flex-col">
      <Title>Experiências Profissionais</Title>
      <div className="flex flex-col gap-group">
        {jobs
          .toSorted((a, b) => b.duration.init.localeCompare(a.duration.init))
          .slice(0, DISPLAYED_JOBS)
          .map((item) => {
            const { init, end } = item.duration;
            return (
              <section key={`${item.locale}-${item.position}`} className="flex flex-col">
                <div className="flex flex-col gap-tight">
                  <h3 className="flex flex-row flex-nowrap items-center gap-item [font-family:var(--font-title)] text-text leading-tight font-medium text-base">
                    <HomeWork width={12} height={12} /> {item.locale}
                  </h3>
                  <p className={infoRow}>
                    <Work width={12} height={12} /> {item.position}
                  </p>
                  <p className={infoRow}>
                    <Calendar width={12} height={12} />
                    <DateFormat date={init} />
                    {' - '}
                    <DateFormat date={end} />
                    {' • '}
                    <span data-current-job-start={end ? undefined : init}>{formatJobDuration(init, end)}</span>
                  </p>
                </div>
                <Blockquote>{parseStarDescription(item.description)}</Blockquote>
              </section>
            );
          })}
      </div>
    </section>
  );
};

export default ProfessionalExperience;
