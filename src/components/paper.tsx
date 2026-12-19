import Contact from '@components/contact';
import Courses from '@components/courses';
import AcademicFormation from '@components/formation';
import HeaderResume from '@components/header';
import Languages from '@components/langs';
import Links from '@components/links';
import MoreOnLinkedin from '@components/more-on-linkedin';
import ProfessionalExperience from '@components/professional-experience';
import Skills from '@components/skills';
import Github from '~icons/bxl/github';
import Print from '~icons/fluent/print-48-regular';
import DarkMode from '~icons/ic/outline-dark-mode';
import LightMode from '~icons/ic/outline-light-mode';
import { toggleColorScheme } from '@utils/color-scheme';

const Paper: React.FC = () => {

  const print = () => {
    window.print()
  }

  const link = () => {
    window.open('https://github.com/Rodrigo54/resume', '_blank', 'noopener noreferrer')
  }

  const actionBtn = "w-[40px] h-[40px] flex flex-row flex-nowrap items-center justify-center bg-transparent border-none rounded-full text-accent cursor-pointer p-0 hover:bg-accent hover:text-on-accent";

  return (
    <div className="flex flex-row flex-nowrap items-start justify-center min-h-screen bg-linear-to-b from-backdrop-start to-backdrop-end py-page px-0">
      <div className="py-page px-0 w-[70px] flex flex-col items-center justify-center gap-item">
        <button className={actionBtn} onClick={() => print()} aria-label="Imprimir currículo">
          <Print width={36} height={36} />
        </button>
        <button className={actionBtn} onClick={() => link()} aria-label="Ver código no GitHub">
          <Github width={30} height={30} />
        </button>
        <button className={actionBtn} onClick={toggleColorScheme} aria-label="Alternar tema">
          <span className="hidden dark:block"><DarkMode width={30} height={30} /></span>
          <span className="dark:hidden"><LightMode width={30} height={30} /></span>
        </button>
      </div>
      <main className="p-page m-0 w-[85vw] max-w-[900px] bg-paper shadow-[0_0_0_1px_var(--color-paper-edge),2px_3px_8px_var(--color-paper-shadow)] grid grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] gap-section">
        <article className="flex flex-col gap-section">
          <HeaderResume />
          <ProfessionalExperience />
          <AcademicFormation />
          <MoreOnLinkedin />
        </article>
        <aside className="flex flex-col gap-section">
          <Contact />
          <Skills />
          <Courses />
          <Languages />
          <Links />
        </aside>
      </main>
      <div className="py-page px-0 w-[70px]" />
    </div>
  );
}

export default Paper;
