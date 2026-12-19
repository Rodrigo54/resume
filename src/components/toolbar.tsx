import type { FunctionComponent } from 'preact';
import Github from '~icons/bxl/github';
import Print from '~icons/fluent/print-48-regular';
import DarkMode from '~icons/ic/outline-dark-mode';
import LightMode from '~icons/ic/outline-light-mode';
import { toggleColorScheme } from '@utils/color-scheme';

const actionBtn = "w-[40px] h-[40px] flex flex-row flex-nowrap items-center justify-center bg-transparent border-none rounded-full text-accent cursor-pointer p-0 hover:bg-accent hover:text-on-accent";

// Único componente que também roda no navegador (src/main.tsx): o resto da página é HTML gerado no build
const Toolbar: FunctionComponent = () => (
  <>
    <button className={actionBtn} onClick={() => window.print()} aria-label="Imprimir currículo">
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
  </>
);

export default Toolbar;
