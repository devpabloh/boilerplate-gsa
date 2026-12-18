import { DayPicker } from 'react-day-picker';
import { ptBR } from 'react-day-picker/locale';
import { cn } from '@/utils/cn';

const botaoNav =
  'inline-flex size-9 cursor-pointer items-center justify-center rounded-campo text-link hover:bg-superficie-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco disabled:cursor-not-allowed disabled:opacity-40';

const classes = {
  root: 'relative w-fit',
  months: 'flex flex-col gap-6 sm:flex-row',
  month: 'flex flex-col gap-3',
  month_caption: 'flex h-9 items-center pr-20',
  caption_label: 'flex items-center gap-1 text-apoio font-semibold capitalize',
  dropdowns: 'flex items-center gap-2',
  dropdown_root:
    'relative inline-flex h-9 items-center rounded-campo border border-borda-campo px-2 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-foco',
  dropdown: 'absolute inset-0 cursor-pointer opacity-0',
  nav: 'absolute top-0 right-0 flex gap-1',
  button_previous: botaoNav,
  button_next: botaoNav,
  chevron: 'size-4 fill-current',
  month_grid: 'border-collapse',
  weekdays: 'flex',
  weekday: 'w-10 pb-1 text-legenda font-medium text-conteudo-sec',
  week: 'flex',
  // Largura fixa: os dias escondidos do mês vizinho são células vazias e sumiriam no flex
  day: 'w-10 p-0 text-center',
  day_button:
    'size-10 cursor-pointer rounded-campo text-apoio tabular-nums hover:bg-superficie-alt focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco',
  selected: '[&>button]:bg-marca [&>button]:text-sobre-marca [&>button]:hover:bg-marca-forte',
  // Intervalo: pontas cheias, meio em azul suave com texto normal
  range_start: '[&>button]:rounded-r-none',
  range_end: '[&>button]:rounded-l-none',
  // "!" porque o meio também recebe a classe `selected` (fundo azul cheio, texto branco)
  range_middle:
    '[&>button]:rounded-none [&>button]:bg-marca-suave! [&>button]:text-conteudo! [&>button]:hover:bg-marca-suave',
  today: '[&>button]:font-bold [&>button]:underline [&>button]:underline-offset-4',
  outside: 'text-conteudo-sec',
  disabled: '[&>button]:cursor-not-allowed [&>button]:opacity-40 [&>button]:hover:bg-transparent',
  hidden: 'invisible'
};

type CalendarProps = React.ComponentProps<typeof DayPicker>;

/**
 * Calendário em português (semana começa no domingo), com navegação por teclado do
 * react-day-picker: setas mudam o dia, PageUp/PageDown o mês, Home/End a semana.
 * Aceita mode "single", "multiple" e "range". Para campo de data, use o DatePicker,
 * que também deixa digitar.
 */
export function Calendar({ className, classNames, ...props }: CalendarProps) {
  return (
    <DayPicker
      locale={ptBR}
      className={cn(className)}
      classNames={{ ...classes, ...classNames }}
      {...props}
    />
  );
}
