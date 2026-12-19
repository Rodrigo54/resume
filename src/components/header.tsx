import { fullName, resume } from '../database.json';

const HeaderResume: React.FC = () => {
  return (
    <header className="flex flex-row flex-nowrap items-center gap-group">
      <img
        src="https://avatars.githubusercontent.com/u/8932920?v=4"
        alt="Avatar"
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
