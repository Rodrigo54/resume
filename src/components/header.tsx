import type { FunctionComponent } from 'preact';
import { fullName, resume } from '../database.json';

const HeaderResume: FunctionComponent = () => {
  return (
    <header className="flex flex-row flex-nowrap items-center gap-group">
      <img
        src="/avatar.webp"
        alt={`Foto de ${fullName}`}
        width={96}
        height={96}
        className="w-[96px] h-[96px] shrink-0 rounded-full"
      />
      <div>
        <h1 className="[font-family:var(--font-title)] text-[1.8rem] font-bold leading-tight mb-item text-accent">
          {fullName}
        </h1>
        <p className="[font-family:var(--font-body)] text-[0.9rem] leading-body">
          {resume}
        </p>
      </div>
    </header>
  );
}

export default HeaderResume;
