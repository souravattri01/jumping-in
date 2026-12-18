import Image from 'next/image';
import Link from 'next/link';

const experiences = [
  {
    name: '230-Metre Bungee Jump',
    slug: '230-metre-bungee-jump',
    price: '₹5,499',
    note: 'Video included',
    image: '/images/bungee-230m.webp',
    alt: 'Bungee jumping experience at an elevated adventure platform in Rishikesh',
    tag: 'For the fearless',
    description:
      'Take on a bigger challenge with an unforgettable free-fall experience in the mountains of Shivpuri, Rishikesh.',
  },
  {
    name: '55-Metre Bungee Jump',
    slug: '55-metre-bungee-jump',
    price: '₹1,999',
    note: 'Free DSLR video',
    image: '/images/bungee-55m.webp',
    alt: 'Bungee jumper leaping from an adventure platform above a green mountain valley',
    tag: 'Your first leap',
    description:
      'Make your first leap count with an accessible bungee experience surrounded by the Rishikesh landscape.',
  },
];

const schema = {
  '@context': 'https://schema.org',
  '@type': 'TouristAttraction',
  name: 'Jumping.in - Bungee Jumping in Rishikesh',
  description: 'Bungee jumping experiences in Shivpuri, Rishikesh, Uttarakhand.',
  url: 'https://jumping.in',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Shivpuri, Rishikesh',
    addressRegion: 'Uttarakhand',
    addressCountry: 'IN',
  },
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <header className="site-header">
        <Link href="/" className="brand" aria-label="Jumping.in home">
          <Image
            src="/images/jumping-logo.webp"
            alt="Jumping.in logo"
            width={220}
            height={110}
            priority
          />
        </Link>
        <nav aria-label="Main navigation">
          <a href="#experiences">Experiences</a>
          <a href="#why-jump">Why Jumping.in</a>
          <a href="#location">Location</a>
        </nav>
        <a className="nav-cta" href="#experiences">
          Explore jumps <span>↗</span>
        </a>
      </header>

      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">
            <span /> SHIVPURI · RISHIKESH · UTTARAKHAND
          </p>
          <h1>
            Bungee Jumping in Rishikesh. <em>Feel the free fall.</em>
          </h1>
          <p className="hero-copy">
            One leap. A thousand stories. Find your next adrenaline rush in the
            mountains of Shivpuri.
          </p>
          <div className="hero-actions">
            <a className="button button-orange" href="#experiences">
              Explore experiences <span>↗</span>
            </a>
            <a className="text-link" href="#location">
              Discover the location ↓
            </a>
          </div>
          <div className="hero-foot">
            <span>01 / 02 EXPERIENCES</span>
            <span>BUILT FOR THE BRAVE</span>
          </div>
        </div>
        <div className="vertical-word">TAKE THE LEAP</div>
      </section>

      <section className="intro section-wrap" id="experiences">
        <div className="section-kicker">
          THE JUMP COLLECTION <span>— 01</span>
        </div>
        <div className="intro-heading">
          <h2>
            Two ways to
            <br />
            <em>defy gravity.</em>
          </h2>
          <p>
            Whether it’s your first leap or your next big challenge, choose the
            experience that gets your heart racing.
          </p>
        </div>
        <div className="experience-grid">
          {experiences.map((item, index) => (
            <article className="experience-card" key={item.slug}>
              <div className="card-image-wrap">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 800px) 100vw, 50vw"
                  className="card-image"
                />
                <span className="card-index">0{index + 1}</span>
                <span className="card-tag">{item.tag}</span>
              </div>
              <div className="card-details">
                <div>
                  <p className="card-kicker">BUNGEE EXPERIENCE · SHIVPURI</p>
                  <h3>{item.name}</h3>
                  <p className="card-description">{item.description}</p>
                  <p className="included">✓ {item.note}</p>
                </div>
                <div className="card-buy">
                  <span className="price-label">STARTING AT</span>
                  <strong>{item.price}</strong>
                  <a
                    href={`mailto:hello@jumping.in?subject=${encodeURIComponent(`Enquiry: ${item.name}`)}`}
                    aria-label={`Enquire about ${item.name}`}
                  >
                    ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="manifesto" id="why-jump">
        <div className="manifesto-inner">
          <p className="section-kicker">
            NOT JUST A JUMP <span>— 02</span>
          </p>
          <h2>
            The view is beautiful.
            <br />
            <em>The feeling is unreal.</em>
          </h2>
          <p>
            Come for the adventure. Leave with a story you’ll tell for years.
            Your Rishikesh bungee jumping experience starts here.
          </p>
          <a className="button button-light" href="#experiences">
            Find your jump <span>↗</span>
          </a>
        </div>
        <div className="manifesto-mark">J!</div>
      </section>

      <section className="location-section section-wrap" id="location">
        <div>
          <p className="section-kicker">
            FIND YOUR EDGE <span>— 03</span>
          </p>
          <h2>
            Meet us in
            <br />
            <em>Shivpuri, Rishikesh.</em>
          </h2>
        </div>
        <div className="location-copy">
          <p>
            Set in the Himalayan foothills, Shivpuri is a well-known base for
            outdoor adventure near Rishikesh. Plan your visit and confirm your
            jump details before travelling.
          </p>
          <p className="location-note">
            Exact meeting point and operator details will be shared after
            booking confirmation.
          </p>
        </div>
      </section>

      <section className="seo-copy section-wrap">
        <p className="section-kicker">
          YOUR RISHIKESH ADVENTURE GUIDE <span>— 04</span>
        </p>
        <h2>Looking for the best bungee jumping in Rishikesh?</h2>
        <p>
          Jumping.in helps you explore bungee jumping in Rishikesh, with
          experiences based in Shivpuri. Compare the available jump options,
          understand the bungee jumping price, and enquire before you book. Each
          experience has its own listed inclusions, so check the details
          carefully before confirming your adventure.
        </p>
        <h3>Bungee jumping price in Rishikesh</h3>
        <p>
          Current listed prices start at ₹1,999 for the 55-metre experience and
          ₹5,499 for the 230-metre experience. Prices and availability should
          be reconfirmed with the operating team before payment.
        </p>
        <h3>Comparing the highest bungee jumping in India?</h3>
        <p>
          When comparing the highest bungee jumping in India, check the
          documented jump height, operating company, eligibility rules and
          current booking details. Jumping.in lists a 230-metre experience in
          Shivpuri; confirm its measured height and any national ranking with
          the operator before relying on a superlative claim.
        </p>
      </section>

      <footer className="footer">
        <div className="footer-top">
          <Image
            src="/images/jumping-logo.webp"
            alt="Jumping.in"
            width={190}
            height={95}
          />
          <p>
            TAKE THE LEAP.
            <br />
            MAKE IT COUNT.
          </p>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} JUMPING.IN</span>
          <span>SHIVPURI · RISHIKESH · INDIA</span>
          <a href="mailto:hello@jumping.in">CONTACT ↗</a>
        </div>
      </footer>
    </main>
  );
}
