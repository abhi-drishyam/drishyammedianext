import type { ReactNode } from 'react';

interface TextCardProps {
  title?: string;
  ticks?: ReactNode[];
  crossTitle?: string;
  crosses?: ReactNode[];
  children?: ReactNode;
}

/** TEXT-CARD format: title, tick list, optional cross list, optional extra content. */
export default function TextCard({ title, ticks = [], crossTitle, crosses = [], children }: TextCardProps) {
  return (
    <div className="unlimited-wrap">
      <div className="unlimited-card">
        {title ? <h3 className="unlimited-title">{title}</h3> : null}
        {ticks.length > 0 && (
          <ul className="tick-list" style={{ marginBottom: crosses.length || children ? '24px' : 0 }}>
            {ticks.map((t, i) => (
              <li key={i}><span className="tick" aria-hidden="true"></span><span className="sr-only">Included: </span>{t}</li>
            ))}
          </ul>
        )}
        {crosses.length > 0 && (
          <>
            {crossTitle ? (title ? <h4>{crossTitle}</h4> : <h3 className="pr-sub">{crossTitle}</h3>) : null}
            <ul className="cross-list">
              {crosses.map((c, i) => <li key={i}><span className="sr-only">Not included: </span>{c}</li>)}
            </ul>
          </>
        )}
        {children}
      </div>
    </div>
  );
}
