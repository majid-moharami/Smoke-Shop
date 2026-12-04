import { ShieldAlert } from 'lucide-react';

interface AgeGateModalProps {
  onConfirm: () => void;
}

export function AgeGateModal({ onConfirm }: AgeGateModalProps) {
  return (
    <div className="agegate-backdrop" role="dialog" aria-modal="true" aria-labelledby="agegate-title">
      <div className="agegate-card">
        <div className="agegate-badge">
          <ShieldAlert size={16} />
          21+ ADULT AGE VERIFICATION
        </div>
        <h2 id="agegate-title">Confirm You Are 21 Years or Older</h2>
        <p>
          ASH &amp; COIL supplies adult tobacco products, refillable pod systems, and nicotine e-liquids.
          By entering this storefront, you certify that you meet the legal smoking age in your jurisdiction.
        </p>

        <div className="agegate-warning-box">
          <strong>WARNING:</strong> Products sold on this site contain nicotine. Nicotine is an addictive chemical.
        </div>

        <div className="agegate-actions">
          <button type="button" className="btn-primary-full" onClick={onConfirm}>
            I Am 21+ — Enter Smoke Shop
          </button>
          <a href="https://www.google.com" className="agegate-exit-link">
            Exit Site (Under 21)
          </a>
        </div>
      </div>
    </div>
  );
}
