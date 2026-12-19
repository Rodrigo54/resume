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

  const actionBtn = "w-[40px] h-[40px] flex flex-row flex-nowrap items-center justify-center bg-transparent border-none rounded-full text-accent cursor-pointer p-0 hover:bg-accent hover:text-on-accent";

  // No celular, o espaço abaixo do papel (pb-page + mb-page) deixa o fim da página acima da barra do Chrome no iPhone,
  // que fica por cima do conteúdo
  // A ordem do HTML é a da coluna única do celular. Em duas colunas, a linha 1 da grade tem a altura do contato e a
  // última absorve a diferença entre as colunas, para o conteúdo de um lado não empurrar o do outro
  return (
    <div className="flex flex-col two-columns:flex-row flex-nowrap items-center two-columns:items-start justify-start two-columns:justify-center min-h-screen bg-linear-to-b from-backdrop-start to-backdrop-end pb-page two-columns:py-page px-0">
      <div className="py-item two-columns:py-page px-0 two-columns:w-[70px] flex flex-row two-columns:flex-col items-center justify-center gap-item">
        <button className={actionBtn} onClick={() => print()} aria-label="Imprimir currículo">
          <Print width={36} height={36} />
        </button>
        <a
          className={actionBtn}
          href="https://github.com/Rodrigo54/resume"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ver código no GitHub"
        >
          <Github width={30} height={30} />
        </a>
        <button className={actionBtn} onClick={toggleColorScheme} aria-label="Alternar tema">
          <span className="hidden dark:block"><DarkMode width={30} height={30} /></span>
          <span className="dark:hidden"><LightMode width={30} height={30} /></span>
        </button>
      </div>
      <main className="p-section two-columns:p-page m-0 mb-page two-columns:mb-0 w-full two-columns:w-[85vw] max-w-[900px] bg-paper shadow-[0_0_0_1px_var(--color-paper-edge),2px_3px_8px_var(--color-paper-shadow)] grid grid-cols-[minmax(0,1fr)] two-columns:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] two-columns:grid-rows-[minmax(min-content,0px)_auto_auto_1fr] gap-section">
        <div className="two-columns:col-start-1 two-columns:row-start-1 two-columns:row-span-2">
          <HeaderResume />
        </div>
        <div className="two-columns:col-start-2 two-columns:row-start-1">
          <Contact />
        </div>
        <article className="flex flex-col gap-section two-columns:col-start-1 two-columns:row-start-3">
          <ProfessionalExperience />
          <AcademicFormation />
        </article>
        <aside className="flex flex-col gap-section two-columns:col-start-2 two-columns:row-start-2 two-columns:row-span-3">
          <Skills />
          <Courses />
          <Languages />
          <Links />
        </aside>
        <div className="two-columns:col-start-1 two-columns:row-start-4">
          <MoreOnLinkedin />
        </div>
      </main>
      <div className="hidden two-columns:block py-page px-0 w-[70px]" />
    </div>
  );
}

export default Paper;
