import type { FunctionComponent } from 'preact';
import { courses, jobs, links } from '../database.json';
import ExternalLink from '@components/external-link';
import { DISPLAYED_COURSES, DISPLAYED_JOBS } from '@utils/resume-limits';

const LINKEDIN_DOMAIN = 'linkedin.com';

function getLinkedinUrl(): string {
  const url = links.find((link) => link.includes(LINKEDIN_DOMAIN));
  if (!url) {
    throw new Error(`Nenhum link do ${LINKEDIN_DOMAIN} em database.json.`);
  }
  return url;
}

function countLabel(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

function getHiddenItemsLabel(): string {
  const hiddenJobs = Math.max(jobs.length - DISPLAYED_JOBS, 0);
  const hiddenCourses = Math.max(courses.length - DISPLAYED_COURSES, 0);
  return [
    hiddenJobs > 0 ? countLabel(hiddenJobs, 'experiência', 'experiências') : '',
    hiddenCourses > 0 ? countLabel(hiddenCourses, 'curso', 'cursos') : '',
  ]
    .filter(Boolean)
    .join(' e ');
}

const MoreOnLinkedin: FunctionComponent = () => {
  const hiddenItemsLabel = getHiddenItemsLabel();
  if (!hiddenItemsLabel) {
    return null;
  }
  return (
    <p className="[font-family:var(--font-body)] leading-tight font-normal text-base">
      E mais {hiddenItemsLabel} no <ExternalLink href={getLinkedinUrl()}>LinkedIn</ExternalLink>
    </p>
  );
};

export default MoreOnLinkedin;
