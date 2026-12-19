import { languages } from "../database.json";
import Title from "@components/title";

const Languages: React.FC = () => {
  return (
    <section className="[font-family:var(--font-body)]">
      <Title>Idiomas</Title>
      <div className="flex flex-col gap-tight">
        {languages.map((lang) => (
          <p key={lang} className="[font-family:var(--font-body)] text-base font-normal leading-tight">
            {lang}
          </p>
        ))}
      </div>
    </section>
  );
};

export default Languages;
