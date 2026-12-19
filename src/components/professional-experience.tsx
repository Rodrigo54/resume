import React from "react";
import Calendar from '~icons/fa6-regular/calendar-days';
import HomeWork from "~icons/ic/round-home-work";
import Work from "~icons/ic/baseline-work";
import { jobs } from "../database.json";
import Title from "@components/title";
import Blockquote from "@components/blockquote";
import { formatDistance, parse } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import DateFormat from '@components/date-format';
import { parseStarDescription } from '@utils/star-description';
import { DISPLAYED_JOBS } from '@utils/resume-limits';

const infoRow = "flex flex-row flex-nowrap items-center gap-item [font-family:var(--font-body)] leading-tight font-normal text-base";

const ProfessionalExperience: React.FC = () => {
  return (
    <section className="[font-family:var(--font-body)] flex flex-col">
      <Title>Experiências Profissionais</Title>
      <div className="flex flex-col gap-group">
        {jobs
          .toSorted((a, b) => b.duration.init.localeCompare(a.duration.init))
          .slice(0, DISPLAYED_JOBS)
          .map((item) => {
            const initDate = parse(item.duration.init, 'yyyy-MM-dd', new Date());
            const endDate = item.duration.end ? parse(item.duration.end, 'yyyy-MM-dd', new Date()) : new Date();
            const duration = formatDistance(initDate, endDate, { locale: ptBR });

            return (
              <section key={`${item.locale}-${item.position}`} className="flex flex-col">
                <div className="flex flex-col gap-tight">
                  <h3 className="flex flex-row flex-nowrap items-center gap-item [font-family:var(--font-title)] text-[var(--text-color)] leading-tight font-medium text-base">
                    <HomeWork width={12} height={12} /> {item.locale}
                  </h3>
                  <p className={infoRow}>
                    <Work width={12} height={12} /> {item.position}
                  </p>
                  <p className={infoRow}>
                    <Calendar width={12} height={12} />
                    <DateFormat date={item.duration.init} />
                    {' - '}
                    <DateFormat date={item.duration.end} />
                    {' • '}
                    <span>{duration}</span>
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
