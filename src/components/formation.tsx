import type { FunctionComponent } from 'preact';
import Title from '@components/title';
import University from '~icons/fa6-solid/building-columns';
import UserGraduate from '~icons/fa6-solid/user-graduate';
import { formation } from '../database.json';
import Period from '@components/period';

const AcademicFormation: FunctionComponent = () => {
  return (
    <section className="[font-family:var(--font-body)] flex flex-col">
      <Title>Formação Acadêmica</Title>
      <div className="flex flex-col gap-group">
        {formation
          .toSorted((a, b) => b.duration.init.localeCompare(a.duration.init))
          .map((work) => {
            return (
              <section key={work.name} className="flex flex-col gap-tight">
                <h3 className="flex flex-row flex-nowrap items-center gap-item [font-family:var(--font-title)] text-accent leading-tight font-medium text-base">
                  <UserGraduate width={12} height={12} />
                  <span>{work.name}</span>
                  <span className="text-[0.9rem] rounded-[5px] bg-tag px-item py-tight">
                    {work.level}
                  </span>
                </h3>
                <p className="flex flex-row flex-nowrap items-center gap-item [font-family:var(--font-body)] text-text-soft leading-tight font-normal text-base">
                  <University width={12} height={12} /> {work.locale}
                </p>
                <Period init={work.duration.init} end={work.duration.end} />
              </section>
            );
          })}
      </div>
    </section>
  );
};

export default AcademicFormation;
