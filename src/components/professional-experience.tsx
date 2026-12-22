import type { FunctionComponent } from 'preact';
import HomeWork from "~icons/ic/round-home-work";
import Work from "~icons/ic/baseline-work";
import { jobs } from "../database.json";
import Title from "@components/title";
import Blockquote from "@components/blockquote";
import Period from '@components/period';
import { parseStarDescription } from '@utils/star-description';
import { DISPLAYED_JOBS } from '@utils/resume-limits';

const ProfessionalExperience: FunctionComponent = () => {
  return (
    <section className="[font-family:var(--font-body)] flex flex-col">
      <Title>Experiências Profissionais</Title>
      <div className="flex flex-col gap-group">
        {jobs
          .toSorted((a, b) => b.duration.init.localeCompare(a.duration.init))
          .slice(0, DISPLAYED_JOBS)
          .map((item) => {
            return (
              <section key={`${item.locale}-${item.position}`} className="flex flex-col">
                <div className="flex flex-col gap-tight">
                  <h3 className="flex flex-row flex-nowrap items-center gap-item [font-family:var(--font-title)] text-accent leading-tight font-medium text-base">
                    <HomeWork width={12} height={12} /> {item.locale}
                  </h3>
                  <p className="flex flex-row flex-nowrap items-center gap-item [font-family:var(--font-body)] text-text-soft leading-tight font-normal text-base">
                    <Work width={12} height={12} /> {item.position}
                  </p>
                  <Period init={item.duration.init} end={item.duration.end} hasElapsedTime />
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
