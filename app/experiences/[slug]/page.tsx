import Image from 'next/image';
import Link from 'next/link';

export default async function ExperiencePage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const highest=slug==='230-metre-bungee-jump';
  const valid=highest||slug==='55-metre-bungee-jump';
  if(!valid) return <main><section className="inner-hero"><h1>EXPERIENCE<br/><em>NOT FOUND</em></h1><Link href="/">Return home ↗</Link></section></main>;

  const title=highest?"India's Highest Bungee Jump":'55-Metre Bungee Jump';
  const price=highest?'₹5,499':'₹1,999';
  const image=highest?'/images/IMG_6448%20(1).PNG':'/images/bungee-55m.webp';
  const inclusion=highest?'Video included':'Free DSLR video';

  return <main>
    <header className="site-header">
      <Link href="/" className="wordmark">JUMPING<span>.</span><i>IN</i></Link>
      <nav><Link href="/#experiences">Experiences</Link><Link href="/safety">Safety</Link></nav>
      <Link className="header-book" href="/book">Request a jump ↗</Link>
    </header>
    <section className="inner-hero">
      <p className="kicker">THE JUMP COLLECTION · SHIVPURI, RISHIKESH</p>
      <h1>{highest?<>INDIA’S HIGHEST<br/><em>BUNGEE JUMP.</em></>:<>YOUR FIRST<br/><em>BUNGEE JUMP.</em></>}</h1>
      <p>{highest?'Experience India’s Highest bungee jump in Rishikesh. The ultimate adventure destination to conquer fear!':'A first leap. A lasting memory. Discover the 55-metre bungee experience in Rishikesh.'}</p>
    </section>
    <section className="content-page">
      <div className="booking-layout">
        <div>
          <div style={{position:'relative',height:440,background:'#222'}}>
            <Image src={image} alt={highest?'230-metre bungee jump at Thrill Factory in Shivpuri, Rishikesh':'55-metre bungee jump'} fill priority sizes="(max-width:800px) 100vw, 55vw" style={{objectFit:'cover',objectPosition:'center'}}/>
          </div>
          <h2>{highest?'India’s Highest Bungee Jump in Rishikesh':'About the 55-Metre Bungee Jump'}</h2>
          <p>{highest?'Experience India’s Highest bungee jump in Rishikesh. The ultimate adventure destination to conquer fear! Take on this 230-metre leap in Shivpuri and take home a video of your jump.':'Take on a 55-metre bungee experience in Shivpuri, Rishikesh. This package includes a free DSLR video.'}</p>
          {highest ? <>
            <h2>Bungee Jumping – Rules &amp; Eligibility Criteria</h2>
            <p>Before participating in India’s Highest Bungee Jumping experience, please carefully read and follow the eligibility criteria and safety guidelines.</p>
            <h3>1. Age Criteria</h3>
            <ul>
              <li>Minimum age: 15+ years.</li>
              <li>Maximum age: 55 years.</li>
              <li>Participation is subject to the final approval of the safety team.</li>
            </ul>
            <h3>2. Weight Criteria</h3>
            <ul>
              <li>Minimum body weight: 40 kg.</li>
              <li>Maximum weight: As per site conditions.</li>
            </ul>
            <h3>3. Medical &amp; Health Conditions</h3>
            <ul>
              <li>Blood Pressure (BP), pulse rate and oxygen (SpO₂) levels will be checked before the jump.</li>
              <li>Participants must be physically fit and medically suitable for bungee jumping.</li>
              <li>Individuals with any existing medical conditions must disclose them before participating.</li>
              <li>Anyone who has undergone major surgery in the past must inform the safety team.</li>
              <li>Hiding any medical history or health-related information is strictly prohibited.</li>
            </ul>
            <h3>4. Safety Guidelines</h3>
            <ul>
              <li>All participants must follow the instructions given by trained jump masters and safety personnel.</li>
              <li>The safety team’s decision regarding eligibility will be final.</li>
              <li>Participants must cooperate during the safety briefing and equipment checks.</li>
              <li>Jumping is permitted only after completing all required safety procedures.</li>
            </ul>
          </> : <>
            <h2>Jump details &amp; eligibility</h2>
            <p>Contact the booking team to confirm the current age, weight and medical eligibility requirements for this experience before booking.</p>
            <h2>Safety process</h2>
            <p>Participants must complete registration, the safety briefing and all equipment checks. Follow the instructions of the trained jump masters and on-site safety personnel at every stage.</p>
          </>}
          <p>Read our <Link href="/safety">safety information</Link> and contact the team if you have questions about eligibility before requesting a booking.</p>
        </div>
        <aside className="booking-aside">
          <p className="kicker">YOUR EXPERIENCE</p>
          <h3>{title}</h3>
          <p style={{fontSize:36,color:'white',fontWeight:800}}>{price}</p>
          <p>{inclusion}</p>
          {highest&&<p>Age: 15–55 years · Minimum weight: 40 kg</p>}
          <p>Preferred dates and slots are subject to operator availability and confirmation.</p>
          <Link className="btn btn-orange" href={'/book?experience='+slug}>Request this jump ↗</Link>
        </aside>
      </div>
    </section>
  </main>;
}
