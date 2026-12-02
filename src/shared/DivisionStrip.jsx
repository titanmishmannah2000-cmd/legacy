import { DIVISIONS, otherDivision, useDivision } from './Division.jsx';
import { useSwitcher } from './Switcher.jsx';

// The thin bar under each catalogue's header that jumps to the other catalogue.
export default function DivisionStrip() {
  const div = useDivision();
  const other = otherDivision(div);
  const switchTo = useSwitcher();
  return (
    <div className="div-strip">
      <div className="div-strip__inner">
        <span>
          You&apos;re in the <b>{DIVISIONS[div].label}</b> catalogue
        </span>
        <button type="button" className="div-strip__btn" onClick={() => switchTo(other)}>
          Switch to {DIVISIONS[other].label} <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
