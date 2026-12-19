import type { FunctionComponent } from 'preact';
import { address, email, phone } from '../database.json';

const Contact: FunctionComponent = () => {
  return (
    <div className="flex flex-col gap-tight">
      <address className="[font-family:var(--font-body)] text-base leading-tight">
        {address.city} - {address.state}, {address.country}
      </address>
      <a href={`tel:${phone}`} className="no-underline text-inherit [font-family:var(--font-body)] text-base font-bold leading-tight">
        {phone}
      </a>
      <a href={`mailto:${email}`} className="no-underline text-inherit [font-family:var(--font-body)] text-base font-bold leading-tight">
        {email}
      </a>
    </div>
  );
}

export default Contact;
