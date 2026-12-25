import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '../../components/JsonLd';

export const metadata: Metadata = {
  title: 'Bungee Jumping in Rishikesh: Heights, Prices & Booking Guide',
  description: 'Planning bungee jumping in Rishikesh? Compare Jumping.in experiences in Shivpuri, understand package inclusions, eligibility checks and how to send a booking enquiry.',
  alternates: { canonical: 'https://www.jumping.co.in/guides/bungee-jumping-in-rishikesh' },
};

const faqs = [
  { question: 'Where can I book bungee jumping in Rishikesh?', answer: 'Jumping.in lists bungee jumping experiences in Shivpuri, Rishikesh, Uttarakhand. Choose an experience page and send a booking enquiry. The team confirms availability and final terms.' },
  { question: 'What bungee jumping options are listed on Jumping.in?', answer: 'The website lists a 55-metre bungee experience, a freestyle bungee experience and a listed 230-metre bungee package. Check each experience page for current details.' },
  { question: 'What is included in the 55-metre bungee package?', answer: 'The listed 55-metre package includes a free DSLR video, with a water-splash option shown on the experience page. Confirm current inclusions with the booking team.' },
  { question: 'Are there age and weight requirements?', answer: 'Eligibility depends on the selected activity. The website lists age and weight information on each experience page. Final approval is made by the on-site operating and safety team.' },
  { question: 'How do I confirm a bungee booking?', answer: 'Send your preferred date and experience through the booking enquiry. Your booking is not confirmed until the team confirms availability and the booking terms.' },
];

export default function BungeeGuidePage() {
  return <main className="product-page">
    <JsonLd data={{'@context':'https://schema.org','@type':'Article','headline':'Bungee Jumping in Rishikesh: Heights, Prices & Booking Guide','description':'A practical guide to choosing a bungee jumping experience in Shivpuri, Rishikesh.','mainEntityOfPage':'https://www.jumping.co.in/guides/bungee-jumping-in-rishikesh','publisher':{'@id':'https://www.jumping.co.in/#organization'}}} />
    <JsonLd data={{'@context':'https://schema.org','@type':'FAQPage','mainEntity':faqs.map(f=>({'@type':'Question','name':f.question,'acceptedAnswer':{'@type':'Answer','text':f.answer}}))}} />
    <header className="site-header"><Link href="/" className="wordmark">Jumping.in</Link><nav><Link href="/experiences/55-metre-bungee-jump">Bungee</Link><Link href="/experiences/rafting">Rafting</Link><Link href="/safety">Safety</Link></nav></header>
    <section className="product-intro">
      <div className="product-breadcrumb"><Link href="/">HOME</Link><span>/</span><strong>BUNGEE JUMPING GUIDE</strong></div>
      <p className="kicker">SHIVPURI · RISHIKESH · UTTARAKHAND</p>
      <h1>Bungee Jumping<br/><em>in Rishikesh.</em></h1>
      <p className="product-lead">Compare bungee jump experiences in Shivpuri, understand what to check before booking and find the package that suits your adventure plans.</p>
    </section>
    <section className="product-description"><div className="description-main">
      <p className="kicker">YOUR RISHIKESH BUNGEE GUIDE</p><h2>Choose the right bungee jump experience</h2>
      <p>Rishikesh is a popular destination for adventure activities, and Shivpuri is one of the areas visitors explore for bungee jumping. Before choosing a jump, compare the stated height, package inclusions, participant eligibility, location and booking conditions. Do not rely on a headline price alone: confirm the final package and availability with the operating team.</p>
      <h2>Compare the experiences listed on Jumping.in</h2>
      <article className="eligibility-card"><h3>55-metre bungee jumping in Rishikesh</h3><p>The 55-metre experience is listed with a free DSLR video and an optional water-splash feature. Solo and couple packages are shown on the experience page.</p><Link href="/experiences/55-metre-bungee-jump">View 55-metre bungee details →</Link></article>
      <article className="eligibility-card"><h3>Freestyle bungee jumping</h3><p>The freestyle package is listed as a 160-foot experience with a drone video inclusion. Review the stated age, height and weight requirements before sending an enquiry.</p><Link href="/experiences/freestyle-bungee-jump">View freestyle bungee details →</Link></article>
      <article className="eligibility-card"><h3>Listed 230-metre bungee package</h3><p>Jumping.in also lists a 230-metre bungee package. Confirm the exact operating location, activity specification, inclusions and current availability with the booking team before making travel plans.</p><Link href="/experiences/230-metre-bungee-jump">View 230-metre package details →</Link></article>
      <h2>What to check before booking bungee jumping</h2>
      <ul><li><b>Jump height and activity type:</b> confirm the exact height and whether the experience is a standard or freestyle jump.</li><li><b>Participant eligibility:</b> read the age, weight and other restrictions for the selected activity.</li><li><b>Safety briefing:</b> follow the on-site team's instructions and equipment checks. The operator makes the final participation decision.</li><li><b>Video and package inclusions:</b> confirm whether DSLR, drone or other video coverage is included and when it will be delivered.</li><li><b>Price and booking terms:</b> confirm the final amount, cancellation terms, reporting point and date before payment.</li><li><b>Weather and site conditions:</b> activities may be paused or rescheduled when conditions are unsuitable.</li></ul>
      <h2>How to book with Jumping.in</h2><ol><li>Open the experience page and review its details.</li><li>Choose your preferred package and date.</li><li>Send a booking enquiry with participant details.</li><li>Wait for the team to confirm availability, eligibility and final terms.</li></ol>
      <div className="safety-callout"><strong>Make an informed booking.</strong><p>Activity details and prices can change. Confirm all specifications and safety requirements with the on-site operator before travelling.</p><Link href="/safety">Read safety information →</Link></div>
      <h2>Frequently asked questions</h2>
      <div className="product-faqs">{faqs.map(f=><details key={f.question}><summary>{f.question}<span>+</span></summary><p>{f.answer}</p></details>)}</div>
    </div><aside className="description-aside"><span className="kicker">EXPLORE EXPERIENCES</span><h3>Ready to choose your jump?</h3><p>Compare the listed packages and confirm details with the booking team.</p><Link href="/experiences/55-metre-bungee-jump">55-metre bungee</Link><Link href="/experiences/230-metre-bungee-jump">230-metre package</Link><Link href="/experiences/freestyle-bungee-jump">Freestyle bungee</Link></aside></section>
  </main>;
}
