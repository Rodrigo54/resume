import Title from '@components/title';
import Calendar from '~icons/fa6-regular/calendar-days';
import University from '~icons/fa6-solid/building-columns';
import UserGraduate from '~icons/fa6-solid/user-graduate';
import { formation } from '../database.json';
import DateFormat from '@components/date-format';
import React from 'react';

const AcademicFormation: React.FC = () => {
  return (
    <section className="[font-family:var(--font-body)] flex flex-col">
      <Title>Formação Acadêmica</Title>
      <div className="flex flex-col gap-group">
        {formation
          .toSorted((a, b) => b.duration.init.localeCompare(a.duration.init))
          .map((work) => {
            return (
              <section key={work.name} className="flex flex-col gap-tight">
                <h3 className="flex flex-row flex-nowrap items-center gap-item [font-family:var(--font-title)] leading-tight font-medium text-base">
                  <UserGraduate width={12} height={12} />
                  <span>{work.name}</span>
                  <span
                    className="text-[0.9rem] rounded-[5px] text-[var(--color1-shade)] px-item py-tight"
                    style={{ backgroundColor: 'color-mix(in srgb, var(--color1-light), white 60%)' }}
                  >
                    {work.level}
                  </span>
                </h3>
                <p className="flex flex-row flex-nowrap items-center gap-item [font-family:var(--font-body)] leading-tight font-normal text-base">
                  <University width={12} height={12} /> {work.locale}
                </p>
                <p className="flex flex-row flex-nowrap items-center gap-item [font-family:var(--font-body)] leading-tight font-normal text-base">
                  <Calendar width={12} height={12} />
                  <DateFormat date={work.duration.init} /> -
                  <DateFormat date={work.duration.end} />
                </p>
              </section>
            );
          })}
      </div>
    </section>
  );
};

export default AcademicFormation;
