import { Reveal } from './Reveal.jsx';
import { cx } from '../../utils/format.js';

export default function SectionHeading({ eyebrow, title, intro, action, light = false, center = false, className }) {
  return (
    <Reveal className={cx('mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-14', center && 'flex-col items-center text-center', className)}>
      <div className={cx('max-w-3xl', center && 'mx-auto')}>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className={cx('h-section', light && 'text-white')}>{title}</h2>
        {intro && <p className={cx('lead', light && 'text-white/70', center && 'mx-auto')}>{intro}</p>}
      </div>
      {action}
    </Reveal>
  );
}
