import type { FunctionComponent } from 'preact';
import Contact from '@components/contact';
import Courses from '@components/courses';
import AcademicFormation from '@components/formation';
import HeaderResume from '@components/header';
import Languages from '@components/langs';
import Links from '@components/links';
import MoreOnLinkedin from '@components/more-on-linkedin';
import ProfessionalExperience from '@components/professional-experience';
import Skills from '@components/skills';
import Toolbar from '@components/toolbar';

const Paper: FunctionComponent = () => {
  // No celular, o espaço abaixo do papel (pb-page + mb-page) deixa o fim da página acima da barra do Chrome no iPhone,
  // que fica por cima do conteúdo
  // A ordem do HTML é a da coluna única do celular. Em duas colunas, a linha 1 da grade tem a altura do contato e a
  // última absorve a diferença entre as colunas, para o conteúdo de um lado não empurrar o do outro
  return (
    <div className="flex flex-col two-columns:flex-row flex-nowrap items-center two-columns:items-start justify-start two-columns:justify-center min-h-screen bg-linear-to-b from-backdrop-start to-backdrop-end pb-page two-columns:py-page px-0">
      <div id="toolbar" className="py-item two-columns:py-page px-0 two-columns:w-[70px] flex flex-row two-columns:flex-col items-center justify-center gap-item">
        <Toolbar />
      </div>
      <main className="p-section two-columns:p-page m-0 mb-page two-columns:mb-0 w-full two-columns:w-[85vw] max-w-[900px] bg-paper shadow-[0_0_0_1px_var(--color-paper-edge),2px_3px_8px_var(--color-paper-shadow)] grid grid-cols-[minmax(0,1fr)] two-columns:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] two-columns:grid-rows-[minmax(min-content,0px)_auto_auto_1fr] gap-section">
        <div className="two-columns:col-start-1 two-columns:row-start-1 two-columns:row-span-2">
          <HeaderResume />
        </div>
        <div className="two-columns:col-start-2 two-columns:row-start-1">
          <Contact />
        </div>
        <article className="grid grid-cols-[minmax(0,1fr)] content-start print:content-evenly gap-section two-columns:col-start-1 two-columns:row-start-3">
          <ProfessionalExperience />
          <AcademicFormation />
        </article>
        <aside className="grid grid-cols-[minmax(0,1fr)] content-start print:content-between gap-section two-columns:col-start-2 two-columns:row-start-2 two-columns:row-span-3">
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
