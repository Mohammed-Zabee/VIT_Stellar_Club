import { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { Icon } from '../components/Icon';
import { usePointerLight } from '../hooks/usePointerLight';

type Star = {
  name: string;
  x: number;
  y: number;
  detail: string;
  warm?: boolean;
};

type Constellation = {
  id: string;
  name: string;
  title: string;
  summary: string;
  connections: string;
  stars: Star[];
};

const constellations: Constellation[] = [
  {
    id: 'orion',
    name: 'Orion',
    title: 'The Hunter',
    summary:
      'A few bright points. A familiar pattern. Start with Orion and discover how a constellation comes together.',
    connections: 'M32 22 65 28 60 43 73 73 37 77 42 49 32 22M42 49 51 46 60 43',
    stars: [
      {
        name: 'Betelgeuse',
        x: 32,
        y: 22,
        detail: 'A prominent star at one of Orion’s shoulders.',
        warm: true,
      },
      {
        name: 'Bellatrix',
        x: 65,
        y: 28,
        detail: 'The other shoulder in this simplified Orion outline.',
      },
      {
        name: 'Alnitak',
        x: 42,
        y: 49,
        detail: 'One of the three stars in Orion’s belt.',
      },
      {
        name: 'Alnilam',
        x: 51,
        y: 46,
        detail: 'The middle star in Orion’s belt.',
      },
      {
        name: 'Mintaka',
        x: 60,
        y: 43,
        detail: 'The third star along Orion’s belt.',
      },
      {
        name: 'Saiph',
        x: 37,
        y: 77,
        detail: 'One of the stars at Orion’s feet.',
      },
      {
        name: 'Rigel',
        x: 73,
        y: 73,
        detail: 'A bright star near Orion’s lower edge.',
      },
    ],
  },
  {
    id: 'cassiopeia',
    name: 'Cassiopeia',
    title: 'The Queen',
    summary:
      'Cassiopeia is a bright zig-zag pattern, often recognised as a W-shaped arrangement of stars.',
    connections: 'M18 65 34 31 51 57 68 29 85 62',
    stars: [
      {
        name: 'Caph',
        x: 18,
        y: 65,
        detail: 'One end of Cassiopeia’s distinctive zig-zag.',
      },
      {
        name: 'Schedar',
        x: 34,
        y: 31,
        detail: 'A bright star near the first peak of the W shape.',
      },
      {
        name: 'Navi',
        x: 51,
        y: 57,
        detail: 'The middle point in this simplified Cassiopeia guide.',
      },
      {
        name: 'Ruchbah',
        x: 68,
        y: 29,
        detail: 'The second peak in Cassiopeia’s recognisable pattern.',
      },
      {
        name: 'Segin',
        x: 85,
        y: 62,
        detail: 'The far end of this five-star constellation outline.',
      },
    ],
  },
  {
  id: 'ursa-major',
  name: 'Ursa Major',
  title: 'The Great Bear',
  summary:
    'Follow the well-known Big Dipper shape through this larger constellation.',
  connections: 'M18 31 32 38 38 55 53 52 68 42 82 28 89 14',
  stars: [
    {
      name: 'Dubhe',
      x: 18,
      y: 31,
      detail: 'One of the two pointer stars in the Big Dipper.',
    },
    {
      name: 'Merak',
      x: 32,
      y: 38,
      detail: 'The second pointer star in the Dipper’s bowl.',
    },
    {
      name: 'Phecda',
      x: 38,
      y: 55,
      detail: 'A lower point in the Big Dipper bowl.',
    },
    {
      name: 'Megrez',
      x: 53,
      y: 52,
      detail: 'The star where the bowl and handle meet.',
    },
    {
      name: 'Alioth',
      x: 68,
      y: 42,
      detail: 'A bright star along the Dipper handle.',
    },
    {
      name: 'Mizar',
      x: 82,
      y: 28,
      detail: 'A familiar star near the end of the handle.',
    },
    {
      name: 'Alkaid',
      x: 89,
      y: 14,
      detail: 'The star at the far end of the Big Dipper handle.',
    },
  ],
},
];

export function SkyGuide() {
  const [activeConstellation, setActiveConstellation] = useState(0);
  const [selectedStar, setSelectedStar] = useState(0);
  const [lines, setLines] = useState(true);
  const ref = usePointerLight<HTMLDivElement>();

  const constellation = constellations[activeConstellation];
  const star = constellation.stars[selectedStar];

  function chooseConstellation(index: number) {
    setActiveConstellation(index);
    setSelectedStar(0);
  }

  return (
    <section id="sky-guide" className="sky-section reveal" aria-labelledby="sky-title">
      <div className="section sky-inner">
        <SectionHeading number="03" label="A LITTLE SKY CURIOSITY" id="sky-title">
          There’s a story
          <br />
          <em>in every constellation.</em>
        </SectionHeading>

        <div className="constellation-switcher" aria-label="Choose a constellation">
          {constellations.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className="outline-button"
              aria-pressed={activeConstellation === index}
              onClick={() => chooseConstellation(index)}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div className="sky-layout">
          <div className="sky-copy">
            <p className="eyebrow amber">
              {constellation.title.toUpperCase()} / {constellation.name.toUpperCase()}
            </p>

            <p className="section-copy">{constellation.summary}</p>

            <div className="star-insight" aria-live="polite" aria-atomic="true">
              <span className="eyebrow">IN THE SPOTLIGHT</span>
              <h3>{star.name}</h3>
              <p>{star.detail}</p>
            </div>

            <div className="sky-controls">
              <button
                type="button"
                className="outline-button"
                onClick={() => setLines((visible) => !visible)}
                aria-pressed={lines}
              >
                <Icon name="spark" />
                {lines ? 'Hide connections' : 'Connect the stars'}
              </button>

              <p>
                Choose a constellation, then tap a star to explore.
                <br />
                Keyboard explorers: use Tab and Enter.
              </p>
            </div>
          </div>

          <div className="star-map pointer-light" ref={ref}>
            <div className="map-top">
              <span>THE CELESTIAL ATLAS</span>
              <span>PLATE / {String(activeConstellation + 1).padStart(3, '0')}</span>
            </div>

            <div className="map-field">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <pattern id="sky-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path
                      d="M10 0H0V10"
                      fill="none"
                      stroke="#a2b7c5"
                      strokeOpacity=".08"
                      strokeWidth=".15"
                    />
                  </pattern>
                </defs>

                <rect width="100" height="100" fill="url(#sky-grid)" />

                <g fill="#d0dce4" opacity=".45">
                  {Array.from({ length: 40 }, (_, index) => (
                    <circle
                      key={index}
                      cx={(index * 37 + 6) % 100}
                      cy={(index * 53 + 4) % 100}
                      r={index % 4 === 0 ? 0.22 : 0.12}
                    />
                  ))}
                </g>

                <path
                  className={`constellation-lines${lines ? '' : ' lines-hidden'}`}
                  d={constellation.connections}
                  stroke="#cfb18b"
                  strokeWidth=".18"
                  fill="none"
                />
              </svg>

              {constellation.stars.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  className={`map-star${selectedStar === index ? ' is-selected' : ''}${
                    item.warm ? ' warm-star' : ''
                  }`}
                  style={{ left: `${item.x}%`, top: `${item.y}%` }}
                  onClick={() => setSelectedStar(index)}
                  aria-label={`Explore ${item.name}`}
                  aria-pressed={selectedStar === index}
                >
                  <span className="star-core" />
                  <span className="star-label">{item.name}</span>
                </button>
              ))}
            </div>

            <div className="map-bottom">
              <span>
                <Icon name="spark" />
                {constellation.stars.length} STARS. ONE DISCOVERY.
              </span>
              <span>{constellation.name.toUpperCase()}</span>
            </div>
          </div>
        </div>

        <p className="map-disclaimer">
          Illustrative guide, not a live sky map. Positions are simplified; visibility depends on
          the observing date, location, and conditions.
        </p>
      </div>
    </section>
  );
}