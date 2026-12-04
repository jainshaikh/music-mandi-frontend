// Red asterisk after a required field's label. Hidden from assistive tech:
// the control's own `required`/`aria-required` already announces it.
export default function RequiredMark() {
  return (
    <span aria-hidden="true" className="ml-0.5 text-red-500">
      *
    </span>
  );
}
