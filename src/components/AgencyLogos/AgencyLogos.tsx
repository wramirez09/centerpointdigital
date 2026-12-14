import Image from 'next/image';

// Agencies we've worked with, drawn as dark monochrome logos (CSS filter) at optically matched heights.
const AGENCIES = [
  { name: 'Ogilvy',           src: '/images/brands/agencies/ogilvy.svg',               w: 700,   h: 273.7, height: 30 },
  { name: 'Publicis Sapient', src: '/images/brands/agencies/ps-logo-correct-color.svg', w: 99.6,  h: 54.4,  height: 36 },
  { name: 'Razorfish',        src: '/images/brands/agencies/rf.svg',                   w: 322,   h: 63,    height: 26 },
  { name: 'Designory',        src: '/images/brands/agencies/designory-logo-trim.png',  w: 338,   h: 71,    height: 26 },
  { name: 'AbelsonTaylor',    src: '/images/brands/agencies/at.svg',                   w: 167,   h: 50,    height: 32 },
  { name: 'Trisect',          src: '/images/brands/agencies/trisect-mark.png',         w: 67,    h: 74,    height: 30 },
];

/** Row of agency logos; the page supplies the heading. */
export default function AgencyLogos() {
  return (
    <ul className="cp-logos">
      {AGENCIES.map((a) => (
        <li key={a.name}>
          <Image src={a.src} alt={a.name} width={Math.round((a.w / a.h) * a.height)} height={a.height}
            style={{ height: a.height, width: 'auto' }} />
        </li>
      ))}
    </ul>
  );
}
