import { formatPrice, getPackage, type PackageId } from '@/data/pricing';
import { BookButton } from '@/components/pricing/BookPopup';
import { SaleOriginal, PriceText } from '@/components/pricing/SalePrice';

// FEATURE-2 (sp-card) Monthly Content Plans, read from data/pricing.ts (PRICING_SPEC 3.7).

const plans: { id: PackageId; whyTitle: string; why: string[] }[] = [
  {
    id: 'plan-creator',
    whyTitle: 'Why creators choose it',
    why: [
      'Keeps your content moving every week',
      'Test and improve without extra costs',
      'Made for influencers, YouTubers, coaches and personal brands',
      'You create; we handle editing and design',
    ],
  },
  {
    id: 'plan-business',
    whyTitle: 'Why businesses choose it',
    why: [
      'Content and search visibility in one plan',
      'No need to manage several freelancers',
      'Helps customers find you, trust you and contact you',
      'A monthly report shows exactly what was done',
    ],
  },
];

export default function MonthlyPlans() {
  return (
    <>
      <div className="special-grid">
        {plans.map(({ id, whyTitle, why }) => {
          const p = getPackage(id);
          return (
            <div className="sp-card" key={id}>
              <div className="sp-card-inner">
                {p.badge ? <div className="sp-badge">{p.badge}</div> : null}
                <h3 className="sp-name">{p.name}</h3>
                <SaleOriginal pkg={p} />
                <div className="sp-price grad-text"><PriceText pkg={p} /></div>
                <div className="sp-period">{p.unit}</div>
                <div className="sp-divider"></div>

                <div className="sp-section-title">What&apos;s included</div>
                <ul className="tick-list pink" style={{ marginBottom: '0' }}>
                  {p.inclusions.map((item) => <li key={item}><span className="tick" aria-hidden="true"></span><span className="sr-only">Included: </span>{item}</li>)}
                </ul>

                <div className="sp-why">
                  <div className="sp-why-title">{whyTitle}</div>
                  <ul>
                    {why.map((w) => <li key={w}>{w}</li>)}
                  </ul>
                </div>

                <br />
                <BookButton name={p.name} price={`${formatPrice(p.price)}/mo`} variant="solid" style={{ marginTop: 'auto' }} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="sp-clarity">
        <p style={{ margin: 0 }}>Cancel or pause with 30 days&apos; notice. Unused shoot time doesn&apos;t carry over to the next month.</p>
      </div>
    </>
  );
}
