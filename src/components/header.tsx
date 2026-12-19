import type { FunctionComponent } from 'preact';
import { fullName, resume } from '../database.json';

const HeaderResume: FunctionComponent = () => {
  // Em uma coluna, o resumo ocupa a linha de baixo inteira. Em duas, o avatar ocupa as duas linhas, e self-end/self-start
  // mantêm nome e resumo juntos e centralizados na altura dele
  return (
    <header className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-group gap-y-stack two-columns:gap-y-item">
      <img
        src="/avatar.webp"
        alt={`Foto de ${fullName}`}
        width={96}
        height={96}
        className="w-[96px] h-[96px] rounded-full two-columns:row-span-2"
      />
      <h1 className="[font-family:var(--font-title)] text-[1.8rem] font-bold leading-tight text-accent two-columns:self-end">
        {fullName}
      </h1>
      <p className="col-span-2 two-columns:col-span-1 two-columns:self-start [font-family:var(--font-body)] text-[0.9rem] leading-body">
        {resume}
      </p>
    </header>
  );
}

export default HeaderResume;
