import { Text } from '@/components/Text';
import { ButtonGroupDemo } from './ButtonGroupDemo';
import { EmptyDemo } from './EmptyDemo';
import { AvatarDemo } from './AvatarDemo';
import { SwitchDemo } from './SwitchDemo';
import { ToggleGroupDemo } from './ToggleGroupDemo';
import { AspectRatioDemo } from './AspectRatioDemo';
import { BreadcrumbDemo } from './BreadcrumbDemo';
import { CollapsibleDemo } from './CollapsibleDemo';
import { ItemDemo } from './ItemDemo';
import { MarkerDemo } from './MarkerDemo';
import { BubbleDemo } from './BubbleDemo';
import { MessageDemo } from './MessageDemo';
import { MessageScrollerDemo } from './MessageScrollerDemo';
import { CodeBlockDemo } from './CodeBlockDemo';
import { PaginationDemo } from './PaginationDemo';
import { DialogDemo } from './DialogDemo';
import { BottomSheetDemo } from './BottomSheetDemo';
import { DropdownMenuDemo } from './DropdownMenuDemo';
import { ContextMenuDemo } from './ContextMenuDemo';
import { MenubarDemo } from './MenubarDemo';
import { NavigationMenuDemo } from './NavigationMenuDemo';
import { ResizableDemo } from './ResizableDemo';
import { ComboboxDemo } from './ComboboxDemo';
import { DatePickerDemo } from './DatePickerDemo';
import { AttachmentDemo } from './AttachmentDemo';
import { QuestionnaireDemo } from './QuestionnaireDemo';
import { TraceDemo } from './TraceDemo';
import { LinkPreviewDemo } from './LinkPreviewDemo';
import { PullToRefreshDemo } from './PullToRefreshDemo';
import { DeepLinkDemo } from './DeepLinkDemo';
import { LabelDemo } from './LabelDemo';
import { FieldDemo } from './FieldDemo';
import { InputDemo } from './InputDemo';
import { TextareaDemo } from './TextareaDemo';
import { InputGroupDemo } from './InputGroupDemo';
import { CheckboxDemo } from './CheckboxDemo';
import { RadioGroupDemo } from './RadioGroupDemo';
import { NativeSelectDemo } from './NativeSelectDemo';
import { SelectDemo } from './SelectDemo';
import { InputOTPDemo } from './InputOTPDemo';
import { SeparatorDemo } from './SeparatorDemo';
import { KbdDemo } from './KbdDemo';
import { SpinnerDemo } from './SpinnerDemo';
import { ProgressDemo } from './ProgressDemo';
import { ToggleDemo } from './ToggleDemo';
import { TabsDemo } from './TabsDemo';
import { AccordionDemo } from './AccordionDemo';
import { PopoverDemo } from './PopoverDemo';
import { HoverCardDemo } from './HoverCardDemo';
import { AlertDialogDemo } from './AlertDialogDemo';
import { SheetDemo } from './SheetDemo';
import { DrawerDemo } from './DrawerDemo';
import { ToastDemo } from './ToastDemo';
import { CommandDemo } from './CommandDemo';
import { CalendarDemo } from './CalendarDemo';
import { CarouselDemo } from './CarouselDemo';
import { ChartDemo } from './ChartDemo';
import { DirectionDemo } from './DirectionDemo';
import { SidebarDemo } from './SidebarDemo';
import { TypographyDemo } from './TypographyDemo';
import { KanbanDemo } from './KanbanDemo';
import { AnimatedListDemo } from './AnimatedListDemo';
import { DockDemo } from './DockDemo';
import { CommandPaletteDemo } from './CommandPaletteDemo';
import { ParticlesBackgroundDemo } from './ParticlesBackgroundDemo';
import { GridBackgroundDemo } from './GridBackgroundDemo';
import { AuroraBackgroundDemo } from './AuroraBackgroundDemo';
import { AnimatedBeamDemo } from './AnimatedBeamDemo';
import { SpotlightCardDemo } from './SpotlightCardDemo';
import { TiltCardDemo } from './TiltCardDemo';
import { LogoCarouselDemo } from './LogoCarouselDemo';

// Um exemplo por componente. Para incluir um novo, crie o arquivo em src/demos/ e acrescente aqui.
const demos: { titulo: string; Exemplo: () => React.ReactNode }[] = [
  { titulo: 'Button Group', Exemplo: ButtonGroupDemo },
  { titulo: 'Empty', Exemplo: EmptyDemo },
  { titulo: 'Avatar', Exemplo: AvatarDemo },
  { titulo: 'Switch', Exemplo: SwitchDemo },
  { titulo: 'Toggle Group', Exemplo: ToggleGroupDemo },
  { titulo: 'Aspect Ratio', Exemplo: AspectRatioDemo },
  { titulo: 'Breadcrumb', Exemplo: BreadcrumbDemo },
  { titulo: 'Collapsible', Exemplo: CollapsibleDemo },
  { titulo: 'Item', Exemplo: ItemDemo },
  { titulo: 'Marker', Exemplo: MarkerDemo },
  { titulo: 'Bubble', Exemplo: BubbleDemo },
  { titulo: 'Message', Exemplo: MessageDemo },
  { titulo: 'Message Scroller', Exemplo: MessageScrollerDemo },
  { titulo: 'Code Block', Exemplo: CodeBlockDemo },
  { titulo: 'Pagination', Exemplo: PaginationDemo },
  { titulo: 'Dialog', Exemplo: DialogDemo },
  { titulo: 'Bottom Sheet', Exemplo: BottomSheetDemo },
  { titulo: 'Dropdown Menu', Exemplo: DropdownMenuDemo },
  { titulo: 'Context Menu', Exemplo: ContextMenuDemo },
  { titulo: 'Menubar', Exemplo: MenubarDemo },
  { titulo: 'Navigation Menu', Exemplo: NavigationMenuDemo },
  { titulo: 'Resizable', Exemplo: ResizableDemo },
  { titulo: 'Combobox', Exemplo: ComboboxDemo },
  { titulo: 'Date Picker', Exemplo: DatePickerDemo },
  { titulo: 'Attachment', Exemplo: AttachmentDemo },
  { titulo: 'Questionnaire', Exemplo: QuestionnaireDemo },
  { titulo: 'Trace', Exemplo: TraceDemo },
  { titulo: 'Link Preview (Open Graph)', Exemplo: LinkPreviewDemo },
  { titulo: 'Pull to Refresh', Exemplo: PullToRefreshDemo },
  { titulo: 'Deep Link', Exemplo: DeepLinkDemo },
  { titulo: 'Label', Exemplo: LabelDemo },
  { titulo: 'Field', Exemplo: FieldDemo },
  { titulo: 'Input', Exemplo: InputDemo },
  { titulo: 'Textarea', Exemplo: TextareaDemo },
  { titulo: 'Input Group', Exemplo: InputGroupDemo },
  { titulo: 'Checkbox', Exemplo: CheckboxDemo },
  { titulo: 'Radio Group', Exemplo: RadioGroupDemo },
  { titulo: 'Native Select', Exemplo: NativeSelectDemo },
  { titulo: 'Select', Exemplo: SelectDemo },
  { titulo: 'Input OTP', Exemplo: InputOTPDemo },
  { titulo: 'Separator', Exemplo: SeparatorDemo },
  { titulo: 'Kbd', Exemplo: KbdDemo },
  { titulo: 'Spinner', Exemplo: SpinnerDemo },
  { titulo: 'Progress', Exemplo: ProgressDemo },
  { titulo: 'Toggle', Exemplo: ToggleDemo },
  { titulo: 'Tabs', Exemplo: TabsDemo },
  { titulo: 'Accordion', Exemplo: AccordionDemo },
  { titulo: 'Popover', Exemplo: PopoverDemo },
  { titulo: 'Hover Card', Exemplo: HoverCardDemo },
  { titulo: 'Alert Dialog', Exemplo: AlertDialogDemo },
  { titulo: 'Sheet', Exemplo: SheetDemo },
  { titulo: 'Drawer', Exemplo: DrawerDemo },
  { titulo: 'Toast', Exemplo: ToastDemo },
  { titulo: 'Command', Exemplo: CommandDemo },
  { titulo: 'Calendar', Exemplo: CalendarDemo },
  { titulo: 'Carousel', Exemplo: CarouselDemo },
  { titulo: 'Chart', Exemplo: ChartDemo },
  { titulo: 'Direction', Exemplo: DirectionDemo },
  { titulo: 'Sidebar', Exemplo: SidebarDemo },
  { titulo: 'Typography', Exemplo: TypographyDemo },
  { titulo: 'LogoCarousel', Exemplo: LogoCarouselDemo },
  { titulo: 'TiltCard', Exemplo: TiltCardDemo },
  { titulo: 'SpotlightCard', Exemplo: SpotlightCardDemo },
  { titulo: 'AnimatedBeam', Exemplo: AnimatedBeamDemo },
  { titulo: 'AuroraBackground', Exemplo: AuroraBackgroundDemo },
  { titulo: 'GridBackground', Exemplo: GridBackgroundDemo },
  { titulo: 'ParticlesBackground', Exemplo: ParticlesBackgroundDemo },
  { titulo: 'CommandPalette', Exemplo: CommandPaletteDemo },
  { titulo: 'Dock', Exemplo: DockDemo },
  { titulo: 'AnimatedList', Exemplo: AnimatedListDemo },
  { titulo: 'Kanban', Exemplo: KanbanDemo }
];

export function Demos() {
  return demos.map(({ titulo, Exemplo }) => (
    <section key={titulo} className="space-y-4">
      <Text variant="secao">{titulo}</Text>
      <Exemplo />
    </section>
  ));
}
