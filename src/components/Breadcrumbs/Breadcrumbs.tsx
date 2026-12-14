import Link from 'next/link';

/** Breadcrumb trail; the last item is the current page. */
export default function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="cp-crumbs">
      <ol>
        {items.map(({ label, href }) => (
          <li key={label}>
            {!href
              ? <span aria-current="page">{label}</span>
              : href.includes('#')
                ? <a href={href}><span className="cp-ul">{label}</span></a>
                : <Link href={href}><span className="cp-ul">{label}</span></Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
