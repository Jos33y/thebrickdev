/**
 * BrickIcon - the studio's own icon family.
 *
 * One rule for all of them: a thin outline shows what the thing is, and one
 * solid orange brick marks the part that matters. 24 x 24, line 1.5.
 * The outline takes the text colour around it.
 *
 * <BrickIcon name="mail" size={24} />
 */

const brick = (x, y, width = 6, height = 3.5) => (
  <rect x={x} y={y} width={width} height={height} rx="1" fill="var(--color-primary)" stroke="none" />
);

const icons = {
  // Topics of the guides and the blog
  mail: <><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="M3 7l9 6 9-6" />{brick(14, 13.5, 5, 3)}</>,
  domain: <><circle cx="12" cy="12" r="9.25" /><path d="M12 2.75c-3 2.6-4.25 5.7-4.25 9.25s1.25 6.65 4.25 9.25M12 2.75c3 2.6 4.25 5.7 4.25 9.25s-1.25 6.65-4.25 9.25" />{brick(6, 10, 12, 4)}</>,
  found: <><path d="M12 21.25c4.7-4.9 7-8.3 7-11.25a7 7 0 1 0-14 0c0 2.95 2.3 6.35 7 11.25z" />{brick(8.75, 8.25, 6.5, 3.5)}</>,
  running: <><rect x="2.75" y="3.75" width="18.5" height="16.5" rx="2" /><path d="M2.75 9.25h18.5M9 3.75v16.5M2.75 14.75H9" />{brick(11, 12.5, 8, 4)}</>,
  form: <><rect x="3.75" y="2.75" width="16.5" height="18.5" rx="2" /><path d="M7.25 7h9.5M7.25 11h9.5" />{brick(7.25, 14.5, 7, 3.5)}</>,
  plan: <><path d="M3.75 2.75v18.5M7 6h6M10.5 18h9.5" />{brick(8.5, 10, 10, 4)}</>,
  start: <><path d="M5 21.25V3.75M5 4.75h13.5l-3 4 3 4H5" />{brick(2, 18.5, 9, 3.5)}</>,
  choose: <><path d="M12 21.25v-6.5M12 14.75L5.5 9.5V8M12 14.75l6.5-5.25V8" /><rect x="2.25" y="3.25" width="6.5" height="4.5" rx="1" />{brick(15.25, 3.25, 6.5, 4.5)}</>,
  cost: <><rect x="2.75" y="16.25" width="5" height="5" rx="1" /><rect x="9.5" y="11.25" width="5" height="10" rx="1" />{brick(16.25, 4.75, 5, 16.5)}</>,

  // Services (the others use the topic icons above)
  booking: <><rect x="2.75" y="4.25" width="18.5" height="17" rx="2" /><path d="M2.75 9.25h18.5M7.75 2.25v4M16.25 2.25v4M6.5 13h3M6.5 17h3" />{brick(12, 12.5, 6.5, 5)}</>,
  portal: <><rect x="2.75" y="3.75" width="18.5" height="16.5" rx="2" /><path d="M8.75 3.75v16.5M5 8h1.5M5 12h1.5M11.75 8h6.5M11.75 11.25h4" />{brick(11.5, 14, 7, 3.5)}</>,
  store: <><path d="M4 11v8.25a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V11M4.75 3.25h14.5L21.75 8.5a2.45 2.45 0 0 1-4.85 0 2.45 2.45 0 0 1-4.9 0 2.45 2.45 0 0 1-4.9 0 2.45 2.45 0 0 1-4.85 0L4.75 3.25z" />{brick(8, 14.5, 8, 6.75)}</>,

  // Parts of a service
  website: <><rect x="2.75" y="3.75" width="18.5" height="16.5" rx="2" /><path d="M2.75 8.25h18.5M6 17h9" />{brick(6, 11, 9, 3.5)}</>,
  people: <><circle cx="9" cy="7.25" r="3.5" /><path d="M2.75 20.25v-1.5a5 5 0 0 1 5-5h2.5a5 5 0 0 1 5 5v1.5M15.75 4a3.5 3.5 0 0 1 0 6.5M18 14a5 5 0 0 1 3.25 4.75v1.5" />{brick(6, 16.75, 6, 3.5)}</>,
  rules: <><path d="M3 6h3.5M12.5 6H21M3 12h8M18.5 12H21M3 18h2.5M11.5 18H21" /><rect x="6.5" y="4.25" width="6" height="3.5" rx="1" /><rect x="5.5" y="16.25" width="6" height="3.5" rx="1" />{brick(11, 10, 7.5, 4)}</>,
  card: <><rect x="2.75" y="5.25" width="18.5" height="13.5" rx="2" /><path d="M2.75 9.5h18.5M14.5 14.5h3.5" />{brick(5.75, 12.75, 6, 3.5)}</>,
  chart: <><path d="M3.75 2.75v18.5h17.5" /><rect x="7" y="13.25" width="3.5" height="4.5" rx="1" /><rect x="17.25" y="10.25" width="3.5" height="7.5" rx="1" />{brick(11.75, 6, 4.25, 12)}</>,
  parcel: <><path d="M3.25 8l2.75-4.75h12L20.75 8M12 3.25V8" /><rect x="3.25" y="8" width="17.5" height="13" rx="1.5" />{brick(8.25, 12, 7.5, 4)}</>,
  search: <><circle cx="10.5" cy="10.5" r="7.75" /><path d="M16.25 16.25l5 5" />{brick(7, 8.75, 7, 3.5)}</>,
  logo: <><rect x="2.75" y="2.75" width="18.5" height="18.5" rx="4" /><rect x="6.75" y="7.25" width="5" height="3.5" rx="1" /><rect x="14" y="7.25" width="3.25" height="3.5" rx="1" />{brick(6, 13, 12, 4)}</>,
  book: <><path d="M12 6.25c-2-1.5-5-2-9.25-2v14c4.25 0 7.25.5 9.25 2 2-1.5 5-2 9.25-2v-14c-4.25 0-7.25.5-9.25 2zM12 6.25v14M5.75 8.5c1.25.1 2.25.3 3.25.6M5.75 12c1.25.1 2.25.3 3.25.6" />{brick(14, 9, 5, 4)}</>,
  cards: <><rect x="6.25" y="3.75" width="15" height="11" rx="2" /><path d="M17.75 17.75v.5a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2M9.5 7.5h5" />{brick(9.25, 9.75, 7, 2.75)}</>,
  photo: <><path d="M8 6.25l1.5-2.5h5l1.5 2.5h3.25a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4.75a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2H8z" /><circle cx="12" cy="13" r="4.25" />{brick(9.5, 11.5, 5, 3)}</>,
  video: <><rect x="2.75" y="5.75" width="13" height="12.5" rx="2" /><path d="M15.75 10.75l5.5-3.25v9l-5.5-3.25" />{brick(5.75, 10.25, 7, 3.5)}</>,
  star: <><path d="M12 2.75l2.85 5.9 6.4.9-4.65 4.5 1.15 6.45L12 17.4 6.25 20.5l1.15-6.45-4.65-4.5 6.4-.9L12 2.75z" />{brick(9, 10.5, 6, 3.5)}</>,
  shield: <><path d="M12 2.75l7.75 2.75v6c0 4.75-3.25 8.25-7.75 9.75-4.5-1.5-7.75-5-7.75-9.75v-6L12 2.75z" />{brick(8.25, 9.75, 7.5, 4)}</>,
  move: <><rect x="2.75" y="6.75" width="6" height="10.5" rx="1.5" /><path d="M11 12h4.25M13 9.5l2.5 2.5-2.5 2.5" />{brick(17.75, 6.5, 4, 11)}</>,

  // Things you can do and facts
  all: <><rect x="2.75" y="4.75" width="8" height="6" rx="1" /><rect x="2.75" y="13.25" width="11" height="6" rx="1" /><rect x="16.25" y="13.25" width="5" height="6" rx="1" />{brick(13.25, 4.75, 8, 6)}</>,
  list: <><path d="M9.5 6h11.5M9.5 12h11.5M9.5 18h11.5" />{brick(2.5, 4.25, 5, 3.5)}<path d="M3.25 12h3.5M3.25 18h3.5" /></>,
  note: <><path d="M4.75 2.75h14.5a2 2 0 0 1 2 2v10.5a2 2 0 0 1-2 2H13l-4.5 4v-4H4.75a2 2 0 0 1-2-2V4.75a2 2 0 0 1 2-2z" />{brick(8, 8.25, 8, 3.5)}</>,
  clock: <><circle cx="12" cy="12" r="9.25" /><path d="M12 6.75V12" />{brick(11, 10.75, 6.5, 2.75)}</>,
  agreed: <><path d="M14 2.75H6.75a2 2 0 0 0-2 2v14.5a2 2 0 0 0 2 2h10.5a2 2 0 0 0 2-2V8L14 2.75zM8.25 9.25h4M8.25 12.75h7.5" />{brick(8.25, 15.5, 7.5, 3)}</>,
  yours: <><circle cx="8" cy="15.75" r="5.25" /><path d="M11.75 12L21 2.75M20 3.75l2 2M16 7.75l3.25 3.25" />{brick(5.25, 14.25, 5.5, 3)}</>,
  support: <><path d="M3.25 15v-3a8.75 8.75 0 0 1 17.5 0v3M20.75 16.5c0 3-2 4.5-5.25 4.5" /><rect x="2.75" y="12.75" width="4" height="6" rx="1" />{brick(17.25, 12.75, 4, 6)}</>,
  certificate: <><rect x="2.75" y="3.75" width="18.5" height="13" rx="2" /><path d="M6.25 8h7M6.25 11.5h4" /><path d="M14.75 16v5.25l2.25-1.5 2.25 1.5V16" />{brick(14, 11.5, 6, 4)}</>,
  school: <><path d="M12 4.25L1.75 9 12 13.75 22.25 9 12 4.25zM6 11.25v5.5c1.8 1.5 3.8 2.25 6 2.25s4.2-.75 6-2.25v-5.5" />{brick(9, 7.75, 6, 2.5)}</>,
  company: <><path d="M4.75 21.25V4.75a2 2 0 0 1 2-2h7.5a2 2 0 0 1 2 2v16.5M16.25 10.25h3a2 2 0 0 1 2 2v9M2.25 21.25h19.5M8 7h5M8 11h5" />{brick(8.25, 15.5, 4.5, 5.75)}</>,
  phone: <><rect x="6.25" y="2.25" width="11.5" height="19.5" rx="2.5" />{brick(9, 16, 6, 3)}</>,
  invoice: <><path d="M5.25 2.75h13.5v18.5l-2.25-1.5-2.25 1.5-2.25-1.5-2.25 1.5-2.25-1.5-2.25 1.5V2.75zM8.5 7h7M8.5 10.5h4" />{brick(11.5, 13, 4.5, 3)}</>,
  lock: <><rect x="4.25" y="10.25" width="15.5" height="11" rx="2" /><path d="M7.75 10.25V7a4.25 4.25 0 0 1 8.5 0v3.25" />{brick(9, 14, 6, 3.5)}</>,
  law: <><path d="M12 3v18M7 21.25h10M4.5 6.75L12 5l7.5 1.75M4.5 6.75l-2.25 6.5h4.5L4.5 6.75z" />{brick(16, 13, 6, 3)}<path d="M19.5 6.75l-2 6M19.5 6.75l2 6" /></>,
};

const BrickIcon = ({ name, size = 24, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`brick-icon ${className}`.trim()}
    aria-hidden="true"
  >
    {icons[name]}
  </svg>
);

export default BrickIcon;
