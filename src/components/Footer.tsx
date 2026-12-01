import { useState } from 'react';
import { site } from '../config/site';
import { Icon, StarMark } from './Icon';
import { SocialIcon } from './SocialIcon';
import { usePointerLight } from '../hooks/usePointerLight';
export function Footer() {
  const ref = usePointerLight<HTMLDivElement>();
  const [copyMessage, setCopyMessage] = useState('');

async function copyEmail() {
  if (!navigator.clipboard?.writeText) {
    setCopyMessage('Copying is not supported in this browser.');
    return;
  }

  try {
    await navigator.clipboard.writeText(site.contact.email);
    setCopyMessage('Email address copied.');
  } catch {
    setCopyMessage('Could not copy the email address. Please select it manually.');
  }
}
  return (
    <footer id="contact" className="site-footer" aria-labelledby="contact-title">
      <div className="footer-top section reveal">
        <div className="footer-invitation">
          <p className="eyebrow">
            <StarMark /> THE UNIVERSE CAN WAIT. SAY HELLO.
          </p>
          <h2 id="contact-title">
            See you
            <br />
            <em>under the stars.</em>
          </h2>
          <div className="footer-contact-actions">
  <a className="footer-email" href={`mailto:${site.contact.email}`}>
    {site.contact.email}
    <Icon name="diagonal" />
  </a>

  <button type="button" className="copy-email-button" onClick={copyEmail}>
    Copy email
  </button>

  <p className="copy-email-status" role="status" aria-live="polite">
    {copyMessage}
  </p>
</div>
          <div className="footer-socials">
            {site.socials.map((s) => (
              <a
                href={s.url}
                key={s.label}
                target="_blank"
                rel="noreferrer"
                aria-label={`${s.label} (opens in a new tab)`}
              >
                <SocialIcon name={s.label} />
              </a>
            ))}
          </div>
        </div>
        <div className="footer-team">
          <p className="eyebrow">THE STELLAR TECH TEAM</p>
          <ul>
            {site.team.map((member) => (
              <li key={member.name}>
                <span>{member.name}</span>
                <div>
                  {member.profiles.map((p) => (
                    <a
                      key={p.label}
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} on ${p.label} (opens in a new tab)`}
                      title={`${member.name} on ${p.label}`}
                    >
                      <SocialIcon name={p.label} />
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer-wordmark pointer-light" ref={ref} aria-hidden="true">
        <span>CELESTIAL DIVE</span>
        <StarMark />
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} VIT Stellar · Celestial Dive 5.0</span>
        <span>Small planet. Endless possibilities.</span>
        <a href="#home">
          Back to the stars <Icon name="arrow" />
        </a>
      </div>
    </footer>
  );
}
