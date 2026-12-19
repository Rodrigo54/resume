import type { FunctionComponent } from 'preact';
import { skills } from "../database.json";
import { capitalize } from '@utils/capitalize';
import Title from '@components/title';

const Skills: FunctionComponent = () => {
  return (
    <section className="[font-family:var(--font-body)] flex flex-col">
      <Title>Habilidades</Title>
      <div className="flex flex-col gap-item">
        {Object.entries(skills).map(([item, list]) => {
          return (
            <p key={item} className="leading-body text-base">
              <span className="[font-family:var(--font-title)] font-bold mr-item">
                {capitalize(item)}:
              </span>
              <span className="[font-family:var(--font-body)] font-normal">
                {list.join(", ")}
              </span>
            </p>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
