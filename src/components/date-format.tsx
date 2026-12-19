import type { FunctionComponent } from 'preact';
import { ptBR } from 'date-fns/locale';
import { format, parse } from 'date-fns';
import { capitalize } from '@utils/capitalize';

const DATE_STYLES = {
  long: { pattern: "MMMM 'de' yyyy", ongoing: 'Até o momento' },
  short: { pattern: 'MM/yyyy', ongoing: 'Atualmente' },
};

interface DateFormatProps {
  date?: string;
  variant?: keyof typeof DATE_STYLES;
}

const DateFormat: FunctionComponent<DateFormatProps> = ({ date, variant = 'long' }) => {
  const { pattern, ongoing } = DATE_STYLES[variant];
  if (!date) {
    return <span>{ongoing}</span>;
  }
  const stringDate = format(parse(date, 'yyyy-MM-dd', new Date()), pattern, { locale: ptBR });
  return <time dateTime={date}>{capitalize(stringDate)}</time>;
};

export default DateFormat;
