import { event } from '../config/site';
import { Icon } from '../components/Icon';
import { SectionHeading } from '../components/SectionHeading';

export function About() {
  const registrationIsOpen = Boolean(event.registrationUrl);

  return (
    <section id="about" className="section about-section reveal" aria-labelledby="about-title">
      <SectionHeading number="01" label="THE GATHERING" id="about-title">
        A little less city.
        <br />
        <em>A little more infinity.</em>
      </SectionHeading>

      <div className="registration-spotlight" id="event-details">
        <div className="registration-copy">
          <p className="eyebrow amber">
            <span className="status-dot" />
            CELESTIAL DIVE 5.0 · REGISTRATION
          </p>

          <h3 id="registration-title">
            {registrationIsOpen ? 'Your place under the stars awaits.' : 'Registration is opening soon.'}
          </h3>

          <p>
            {registrationIsOpen
              ? 'Reserve your place for VIT Stellar’s stargazing experience.'
              : 'The official date, venue, and registration link are being finalised. Follow VIT Stellar so you are among the first to know.'}
          </p>

          {registrationIsOpen ? (
            <a
              className="button registration-button"
              href={event.registrationUrl}
              target="_blank"
              rel="noreferrer"
            >
              Register now <Icon name="diagonal" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <a
              className="button registration-button"
              href={event.updatesUrl}
              target="_blank"
              rel="noreferrer"
            >
              Get registration updates <Icon name="diagonal" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>

        <dl className="registration-details" aria-label="Event details">
          <div>
            <dt>WHEN</dt>
            <dd>{event.dates}</dd>
          </div>
          <div>
            <dt>TIME</dt>
            <dd>{event.time}</dd>
          </div>
          <div>
            <dt>WHERE</dt>
            <dd>{event.venue}</dd>
          </div>
          <div>
            <dt>STATUS</dt>
            <dd>
              <span className="status-dot" />
              {event.registrationLabel}
            </dd>
          </div>
        </dl>
      </div>

      <div className="about-grid">
        <p className="lead-copy">
          Some things are better
          <br />
          seen with your own eyes.
        </p>

        <div className="about-copy">
          <p>
            There’s a whole universe above the everyday. Celestial Dive is VIT Stellar’s invitation
            to pause, look up, and get a little closer to it.
          </p>
          <p>
            Our fifth edition brings curious minds together for an evening of stargazing,
            telescope-side discoveries, and conversations that wander well beyond Earth. No
            expertise needed. Just bring your sense of wonder.
          </p>
          <a
            href="https://vitstellar.vercel.app/"
            className="text-link"
            target="_blank"
            rel="noreferrer"
          >
            Meet VIT Stellar <Icon name="diagonal" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}