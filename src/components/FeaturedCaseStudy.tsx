import Image from 'next/image';
import Link from 'next/link';

export default function FeaturedCaseStudy() {
  return (
    <section id="featured-client-work" aria-labelledby="riseops-feature-title" className="bg-[#f8f5ef] py-20 text-[#24211d] md:py-28">
      <div className="shell">
        <div className="border-t border-[#d7cfc4] pt-8">
          <p className="premium-kicker text-[#866b49]">Featured client work / Enterprise technology</p>
          <h2 id="riseops-feature-title" className="premium-section-title mt-5">Complex software. <em className="!text-[#866b49]">Clearer decisions.</em></h2>
        </div>
        <article className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          <Link href="/case-studies/riseops-technologies" className="block overflow-hidden border border-[#d7cfc4] bg-[#e4ddd2] focus-visible:outline-2 focus-visible:outline-offset-4">
            <Image src="/assets/case-studies/riseops/solutions.webp" alt="RiseOps Solutions page with connected module architecture" width={1600} height={778} className="h-auto w-full" sizes="(max-width: 1024px) 100vw, 60vw" />
          </Link>
          <div>
            <p className="premium-kicker text-[#866b49]">RiseOps Technologies / 2026</p>
            <h3 className="mt-4 font-serif text-4xl leading-tight">From product complexity to a connected digital experience.</h3>
            <p className="mt-5 leading-7 text-[#686158]">A production-deployed enterprise website, interactive ERP education, enquiry infrastructure and B2B content strategy for a manufacturing software brand.</p>
            <div className="mt-8 grid grid-cols-3 border-y border-[#d7cfc4] py-5">
              {[["15", "Pages validated"], ["72/72", "Tests passed"], ["18", "Client logos"]].map(([value, label]) => <div key={label}><p className="font-serif text-3xl">{value}</p><p className="mt-1 text-xs text-[#686158]">{label}</p></div>)}
            </div>
            <Link href="/case-studies/riseops-technologies" className="mt-8 inline-flex gap-2 border-b border-[#24211d] pb-1 text-sm font-medium">Read case study <span aria-hidden="true">↗</span></Link>
          </div>
        </article>
      </div>
    </section>
  );
}
