import { languages } from "../database.json";
import Title from "@components/title";

const Languages: React.FC = () => {
  return (
    <section className="[font-family:var(--font-body)]">
      <Title>Idiomas</Title>
      <ul role="list" className="flex flex-col gap-tight">
        {languages.map((lang) => (
          <li key={lang} className="[font-family:var(--font-body)] text-base font-normal leading-tight">
            {lang}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Languages;
