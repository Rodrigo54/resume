import type { FunctionComponent } from 'preact';
import { courses } from "../database.json";
import Title from "@components/title";
import ExternalLinkIcon from "@components/external-link-icon";
import { DISPLAYED_COURSES } from "@utils/resume-limits";

const Courses: FunctionComponent = () => {
  function numberFormat(number: number) {
    const stringNumber = Intl.NumberFormat("pt-BR").format(number);
    return <span>{stringNumber} Horas/Aulas</span>;
  }

  return (
    <section className="flex flex-col">
      <Title>Cursos</Title>
      <ul role="list" className="flex flex-col gap-stack">
        {courses
          .toSorted((a, b) => b.year.localeCompare(a.year))
          .slice(0, DISPLAYED_COURSES)
          .map((course) => {
            return (
              <li key={course.name}>
                <a
                  href={course.link}
                  title={course.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col text-text no-underline hover:text-accent focus-visible:text-accent"
                >
                  <div className="flex flex-col gap-tight">
                    <h3 className="[font-family:var(--font-title)] leading-tight font-medium text-base decoration-dashed underline-offset-2 group-hover:underline group-focus-visible:underline">
                      {course.name}
                      <ExternalLinkIcon />
                    </h3>
                    <p className="flex flex-row flex-nowrap items-center gap-tight text-text-soft leading-tight font-normal text-base [font-family:var(--font-body)]">
                      {numberFormat(course.duration)}{" "}
                      {course.online ? "(Online)" : "(Presencial)"}
                    </p>
                    <p className="flex flex-row flex-nowrap items-center gap-tight [font-family:var(--font-body)] text-text-soft leading-tight font-normal text-base text-left">
                      <span>{course.locale}</span>
                      {' - '}
                      <span>
                        Ano: <time>{course.year}</time>
                      </span>
                    </p>
                  </div>
                </a>
              </li>
            );
          })}
      </ul>
    </section>
  );
};

export default Courses;
