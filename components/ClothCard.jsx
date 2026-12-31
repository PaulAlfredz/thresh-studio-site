'use client';
import Link from 'next/link';
import Lift from './Lift';
import { Cloth } from './canvasui/Cloth';

const OPTS = {
  wind: 0.25, stiffness: 0.5, settle: 0.3, drag: true, float: false, brush: 0.4,
  light: 0.6, sheen: 0.35, weave: 0.3, shadow: 0.4, cornerRadius: 16,
  perspective: 1400, speed: 1, pin: 'top', backing: 'auto',
};

// VHS version: each project picture hangs like fabric and sways a little.
export default function ClothCard({ ratio, href, label, children }) {
  return (
    <Lift slotClass="cloth" slotStyle={{ aspectRatio: ratio.replace(/\s/g, '') }}>
      {(lifted) => {
        const cloth = <Cloth picture style={{ width: '100%', height: '100%' }} {...OPTS}>{children}</Cloth>;
        // Lifted above the tape it sits outside the card's own link, so it gets one of its own.
        return lifted ? <Link href={href} aria-label={label} data-cursor="view" className="cloth-link" tabIndex={-1}>{cloth}</Link> : cloth;
      }}
    </Lift>
  );
}
