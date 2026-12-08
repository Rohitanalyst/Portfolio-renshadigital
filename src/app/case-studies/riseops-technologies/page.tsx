import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'RiseOps Technologies Case Study | Rensha Digital',
  description: 'How Rensha Digital built an enterprise software website, interactive product education and enquiry infrastructure for RiseOps Technologies.',
  alternates: { canonical: '/case-studies/riseops-technologies' },
  openGraph: { title: 'RiseOps Technologies | Rensha Digital', description: 'Enterprise web development, product storytelling and B2B marketing infrastructure.', type: 'website', url: '/case-studies/riseops-technologies', images: ['/assets/case-studies/riseops/solutions.webp'] },
};
const results = [['15', 'Public pages validated'], ['72/72', 'Regression tests passed'], ['18', 'Client logos integrated'], ['0', 'Dependency vulnerabilities reported']];
const services = [
  ['01', 'Enterprise website', 'A 15-page Next.js experience covering ERP, CRM, MES and manufacturing software, deployed on Windows IIS infrastructure.'],
  ['02', 'Product storytelling', 'Interactive module architecture, custom hero backgrounds and clearer discovery of PPC, maintenance and fixed asset management.'],
  ['03', 'Enquiry infrastructure', 'Contact and Product Tour journeys, Google Sheets lead capture and Pinbot notification integration. Valid submissions were verified with mocked integrations.'],
  ['04', 'Search & social strategy', 'Technical SEO, structured data, AEO/GEO planning and a B2B editorial calendar with educational manufacturing content.'],
];
const asset = '/assets/case-studies/riseops/';
export default function RiseOpsCaseStudy() {
  return <><Navigation isHome={false} /><main id="main" className="pt-16 md:pt-20">
    <section className="premium-hero text-[#f5f0e8]">
      <div className="shell py-16 md:py-24">
        <Link href="/#featured-client-work" className="text-sm text-[#e8d6b9]">← Back to work</Link>
        <p className="premium-kicker mt-12 text-[#c9ad80]">Client case study / Enterprise software / 2026</p>
        <h1 className="premium-title mt-5">RiseOps <em>Technologies.</em></h1>
        <div className="mt-8 grid gap-8 md:grid-cols-2 md:items-end"><p className="max-w-2xl text-xl leading-8 text-[#e9e0d4]">A connected digital experience built to explain complex manufacturing software and give buyers a clearer path to enquiry.</p><div className="md:justify-self-end"><a href="https://riseops.in" target="_blank" rel="noopener noreferrer" className="premium-button">View live website ↗</a></div></div>
        <div className="mt-12 overflow-hidden border border-[#bda47e]/40"><Image src={asset+'solutions.webp'} alt="Actual RiseOps Solutions website screenshot" width={1600} height={778} className="h-auto w-full" priority /></div>
        <p className="mt-3 text-xs text-[#cfc7bb]">Actual project capture · December 2026 release preview</p>
      </div>
    </section>
    <section className="shell py-16 md:py-24"><p className="premium-kicker text-[#866b49]">Release evidence</p><div className="mt-6 grid grid-cols-2 gap-6 border-y border-[#d7cfc4] py-8 md:grid-cols-4">{results.map(([value,label])=><div key={label}><p className="font-serif text-5xl">{value}</p><p className="mt-3 text-sm text-[#686158]">{label}</p></div>)}</div><p className="mt-4 text-sm text-[#686158]">Technical validation reported for the December 3 release, not business growth or conversion metrics.</p></section>
    <section className="bg-[#f3eee6] py-16 md:py-24"><div className="shell"><p className="premium-kicker text-[#866b49]">The challenge &amp; approach</p><h2 className="premium-section-title mt-5">Make complex software <em className="!text-[#866b49]">easier to understand.</em></h2><div className="mt-10 grid gap-10 md:grid-cols-2"><div className="border-t border-[#d7cfc4] pt-5"><h3 className="font-serif text-3xl">The challenge</h3><p className="mt-4 leading-8 text-[#686158]">Manufacturing decision-makers need to understand connected operational capabilities, not just a list of software products. RiseOps needed a modern presence that explains the platform and makes relevant enquiries easier.</p></div><div className="border-t border-[#d7cfc4] pt-5"><h3 className="font-serif text-3xl">Our approach</h3><p className="mt-4 leading-8 text-[#686158]">We combined enterprise web design, workflow-led product education, technical search foundations and enquiry infrastructure around the buyer journey.</p></div></div></div></section>
    <section className="shell py-16 md:py-24"><p className="premium-kicker text-[#866b49]">What we delivered</p><div className="mt-8 grid gap-8 md:grid-cols-2">{services.map(([num,title,body])=><article key={num} className="border-t border-[#d7cfc4] pt-5"><p className="text-sm text-[#866b49]">{num}</p><h3 className="mt-3 font-serif text-3xl">{title}</h3><p className="mt-4 leading-7 text-[#686158]">{body}</p></article>)}</div></section>
    <section className="bg-[#f3eee6] py-16 md:py-24"><div className="shell"><p className="premium-kicker text-[#866b49]">Project showcase</p><h2 className="premium-section-title mt-5">A coherent digital presence.</h2><figure className="mt-10"><Image src={asset+'homepage.webp'} alt="Actual RiseOps homepage hero, cropped from server preview" width={1600} height={630} className="h-auto w-full border border-[#d7cfc4]" /><figcaption className="mt-3 text-sm text-[#686158]">01 / Homepage · Product discovery and enquiry calls to action (cropped capture)</figcaption></figure><div className="mt-12 grid gap-8 md:grid-cols-[0.8fr_1fr] md:items-center"><figure><Image src={asset+'campaign.webp'} alt="RiseOps thought-leadership social creative about better software decisions" width={1122} height={1402} className="h-auto w-full max-w-[460px]" loading="lazy" /><figcaption className="mt-3 text-sm text-[#686158]">02 / November thought-leadership creative · campaign artwork</figcaption></figure><div><h3 className="font-serif text-4xl">Beyond the website.</h3><p className="mt-4 leading-8 text-[#686158]">An educational content approach designed for manufacturing leaders, with practical questions about ERP selection, process visibility and software adoption.</p></div></div></div></section>
    <section className="shell py-16 md:py-24"><p className="premium-kicker text-[#866b49]">Technical delivery outcome</p><h2 className="premium-section-title mt-5">Built and validated for release.</h2><p className="mt-5 max-w-3xl leading-8 text-[#686158]">Final release checks reported no broken images, automated contrast failures or horizontal overflow across four tested viewport widths. Contact and Product Tour submissions passed isolated mock tests. Production lead volumes, revenue and real-world conversion impact have not been measured.</p><p className="mt-4 max-w-3xl leading-8 text-[#686158]">The project delivered a modern, production-deployed digital platform designed to support buyer understanding and business enquiries.</p></section>
    <section className="premium-hero text-[#f5f0e8]"><div className="shell py-16 md:py-24"><p className="premium-kicker text-[#c9ad80]">Your next project</p><h2 className="premium-section-title mt-5">Turn a complex offer into a <em>clear digital experience.</em></h2><Link href="/#contact" className="premium-button mt-8">Discuss your project ↗</Link></div></section>
  </main><Footer /></>;
}
