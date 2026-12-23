/**
 * Drawing - one line drawing for each guide, blog post and skill.
 *
 * All of them are built from the same few parts, on a 320 x 180 sheet:
 * thin lines for the setting, and bricks for what the text is about.
 *   orange brick - the thing the reader came for
 *   dark brick   - what is around it
 *   dashed line  - what is missing
 *
 * To add one: add an entry to "drawings" with the slug as its name. An article
 * without one gets the drawing of its topic, so nothing breaks.
 */

const Brick = ({ x, y, w = 40, h = 16, dark, r = 3 }) => (
  <rect className={dark ? 'drawing__dark' : 'drawing__brick'} x={x} y={y} width={w} height={h} rx={r} />
);
const Box = ({ x, y, w, h, r = 6, missing }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} className={missing ? 'drawing__missing' : undefined} />
);
const Line = ({ d, missing, strong }) => (
  <path d={d} className={missing ? 'drawing__missing' : strong ? 'drawing__strong' : undefined} />
);
const Mail = ({ x, y, w = 96, h = 64, missing }) => (
  <>
    <Box x={x} y={y} w={w} h={h} missing={missing} />
    <Line d={`M${x + 4} ${y + 6}l${w / 2 - 4} ${h * 0.46}l${w / 2 - 4} -${h * 0.46}`} missing={missing} />
  </>
);
const Browser = ({ x, y, w, h, missing }) => (
  <>
    <Box x={x} y={y} w={w} h={h} missing={missing} />
    <Line d={`M${x} ${y + 16}h${w}M${x + 8} ${y + 8}h.01M${x + 15} ${y + 8}h.01M${x + 22} ${y + 8}h.01`} missing={missing} />
  </>
);
const Page = ({ x, y, w = 72, h = 96 }) => (
  <>
    <Box x={x} y={y} w={w} h={h} />
    <Line d={`M${x + 12} ${y + 18}h${w * 0.4}M${x + 12} ${y + 32}h${w - 24}M${x + 12} ${y + 44}h${w - 24}`} />
  </>
);
const Pin = ({ x, y, missing }) => (
  <Line d={`M${x} ${y}c20 -22 30 -36 30 -50a30 30 0 1 0 -60 0c0 14 10 28 30 50z`} missing={missing} />
);
const Grid = ({ x, y, w, h, columns, rows }) => (
  <>
    <Box x={x} y={y} w={w} h={h} />
    <Line
      d={
        Array.from({ length: columns - 1 }, (_, i) => `M${x + ((i + 1) * w) / columns} ${y}v${h}`).join('') +
        Array.from({ length: rows - 1 }, (_, i) => `M${x} ${y + ((i + 1) * h) / rows}h${w}`).join('')
      }
    />
  </>
);
const Tick = ({ x, y }) => <Line d={`M${x} ${y}l5 5 10 -11`} strong />;

const drawings = {
  // ── Business email ──
  'quickbooks-invoices-going-to-spam': (
    <>
      <Page x={36} y={42} />
      <Brick x={48} y={110} w={48} />
      <Line d="M116 90h28c14 0 14 -34 28 -34h20" missing />
      <Line d="M144 90c14 0 14 34 28 34h20" />
      <Box x={196} y={34} w={92} h={44} missing />
      <Box x={196} y={102} w={92} h={44} />
      <Brick x={208} y={116} w={48} />
    </>
  ),
  'why-business-emails-go-to-spam': (
    <>
      <Mail x={36} y={54} w={112} h={72} />
      <Brick x={180} y={46} w={104} h={24} />
      <Brick x={180} y={78} w={104} h={24} />
      <Box x={181} y={111} w={102} h={22} r={3} missing />
    </>
  ),
  'xero-invoices-going-to-spam': (
    <>
      <Page x={64} y={30} w={84} h={112} />
      <Brick x={76} y={112} w={60} />
      <Mail x={170} y={74} w={104} h={68} />
      <Brick x={222} y={118} w={42} h={14} dark />
    </>
  ),
  'wordpress-contact-form-emails-going-to-spam': (
    <>
      <Browser x={36} y={34} w={128} h={112} />
      <Box x={50} y={62} w={100} h={14} r={3} />
      <Box x={50} y={84} w={100} h={26} r={3} />
      <Brick x={50} y={120} w={44} h={14} />
      <Line d="M106 127h84" missing />
      <Mail x={202} y={98} w={84} h={56} />
    </>
  ),
  'someone-is-sending-emails-as-my-business': (
    <>
      <Mail x={44} y={56} w={108} h={70} />
      <Brick x={96} y={102} w={46} h={14} />
      <Mail x={170} y={56} w={108} h={70} missing />
      <Brick x={222} y={102} w={46} h={14} dark />
    </>
  ),
  'dmarc-policy-not-enabled': (
    <>
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2].map((column) => (
          <Brick
            key={`${row}-${column}`}
            x={150 + column * 46 - (row % 2 ? 23 : 0)}
            y={38 + row * 26}
            w={42}
            h={22}
            dark={(row + column) % 2 === 1}
          />
        ))
      )}
      <Mail x={28} y={62} w={78} h={52} missing />
      <Line d="M110 88h10" missing />
    </>
  ),
  'shopify-emails-going-to-spam': (
    <>
      <Line d="M48 66h84l8 80H40zM70 66v-8a20 20 0 0 1 40 0v8" />
      <Brick x={62} y={104} w={56} h={18} />
      <Mail x={176} y={66} w={108} h={70} />
      <Line d="M188 122h34" strong />
    </>
  ),
  'multiple-spf-records': (
    <>
      <Brick x={36} y={48} w={104} h={26} />
      <Brick x={36} y={106} w={104} h={26} dark />
      <Line d="M148 61h18c14 0 10 29 24 29M148 119h18c14 0 10 -29 24 -29" />
      <Box x={196} y={74} w={92} h={32} r={4} />
      <Line d="M208 90h56" strong />
    </>
  ),
  'business-email-with-your-own-domain': (
    <>
      <Mail x={92} y={40} w={136} h={90} />
      <Brick x={60} y={118} w={84} h={24} dark />
      <Line d="M153 126a8 8 0 1 0 0 8v4c0 6 10 5 10 -8a18 18 0 1 0 -9 15" strong />
      <Brick x={172} y={118} w={88} h={24} />
    </>
  ),

  // ── Domains and hosting ──
  'take-ownership-of-a-website': (
    <>
      <Browser x={130} y={34} w={154} h={112} />
      <Brick x={146} y={66} w={60} h={34} dark />
      <Line d="M218 72h50M218 84h50M218 96h32M146 116h122M146 128h80" />
      <circle cx="58" cy="90" r="24" />
      <Brick x={48} y={84} w={20} h={12} />
      <Line d="M82 90h72v14M136 90v10" strong />
    </>
  ),
  'domain-expired-how-to-get-it-back': (
    <>
      <Grid x={52} y={52} w={128} h={92} columns={5} rows={4} />
      <Line d="M80 40v20M152 40v20" />
      <Brick x={105} y={101} w={22} h={17} />
      <Line d="M224 116a28 28 0 1 0 -2 -46M218 58v14h14" strong />
    </>
  ),
  'website-handover-checklist': (
    <>
      <Box x={76} y={26} w={168} h={128} />
      {[0, 1, 2, 3].map((row) => (
        <g key={row}>
          {row < 3 ? <Tick x={92} y={51 + row * 28} /> : <Box x={91} y={128} w={15} h={12} r={2} missing />}
          <Brick x={122} y={43 + row * 28} w={[92, 68, 104, 80][row]} h={14} dark={row !== 1} />
        </g>
      ))}
    </>
  ),
  'transfer-domain-from-wix': (
    <>
      <Browser x={30} y={56} w={104} h={80} missing />
      <Browser x={186} y={56} w={104} h={80} />
      <Brick x={200} y={86} w={76} h={18} />
      <Line d="M82 44c20 -20 130 -20 154 0M236 30v14h-14" strong />
      <Line d="M200 116h76" />
    </>
  ),

  // ── Being found on Google ──
  'put-your-business-on-google-maps': (
    <>
      <Line d="M36 118l74 -26 80 22 94 -34M70 146l40 -54M190 114l24 38M36 62l74 30M190 114l-10 -84M284 134l-94 -20" />
      <Brick x={44} y={74} w={36} h={12} dark />
      <Brick x={216} y={126} w={44} h={12} dark />
      <Pin x={150} y={112} />
      <Brick x={134} y={55} w={32} h={14} />
    </>
  ),
  'website-not-showing-on-google': (
    <>
      <Box x={60} y={30} w={200} h={28} r={14} />
      <circle cx="78" cy="43" r="5" />
      <Line d="M82 47l5 5" />
      <Line d="M98 44h70" strong />
      <Brick x={60} y={76} w={120} h={14} dark />
      <Box x={61} y={103} w={150} h={14} r={3} missing />
      <Brick x={60} y={130} w={96} h={14} dark />
    </>
  ),
  'google-business-profile-video-verification-failed': (
    <>
      <Line d="M52 80h120v66H52zM44 80l12 -28h112l12 28zM76 146v-36h30v36" />
      <Brick x={118} y={96} w={42} h={22} dark />
      <Box x={204} y={30} w={68} h={120} r={10} />
      <Line d="M214 62V50h12M262 62V50h-12M214 108v12h12M262 108v12h-12" strong />
      <Brick x={226} y={78} w={24} h={14} />
    </>
  ),
  'google-business-profile-suspended': (
    <>
      <Pin x={160} y={150} missing />
      <Brick x={147} y={86} w={10} h={28} />
      <Brick x={163} y={86} w={10} h={28} />
      <Line d="M52 150h72M196 150h72" />
      <Brick x={52} y={128} w={34} h={14} dark />
      <Brick x={234} y={128} w={34} h={14} dark />
    </>
  ),

  // ── Website forms ──
  'wix-form-not-sending-email': (
    <>
      <Box x={44} y={30} w={116} h={120} />
      <Box x={58} y={48} w={88} h={14} r={3} />
      <Box x={58} y={72} w={88} h={14} r={3} />
      <Box x={58} y={96} w={88} h={14} r={3} />
      <Brick x={58} y={122} w={48} h={14} />
      <Mail x={194} y={64} w={84} h={56} missing />
    </>
  ),
  'squarespace-form-submissions-not-received': (
    <>
      <Brick x={52} y={38} w={72} h={18} />
      <Brick x={52} y={64} w={72} h={18} />
      <Brick x={52} y={90} w={72} h={18} />
      <Line d="M136 47h30M136 73h30M136 99h30" missing />
      <Line d="M184 86v48a6 6 0 0 0 6 6h84a6 6 0 0 0 6 -6V86M184 104h26l8 12h28l8 -12h26" />
    </>
  ),

  // ── Running the business ──
  'excel-to-web-app': (
    <>
      <Grid x={32} y={44} w={104} h={92} columns={4} rows={5} />
      <Brick x={60} y={64} w={22} h={14} dark />
      <Line d="M148 90h24M164 82l8 8 -8 8" strong />
      <Browser x={184} y={38} w={104} h={104} />
      <Brick x={196} y={66} w={80} h={22} />
      <Line d="M196 104h80M196 118h50" />
    </>
  ),
  'how-to-stop-double-bookings': (
    <>
      <Grid x={52} y={36} w={216} h={108} columns={4} rows={4} />
      <Brick x={110} y={67} w={44} h={18} dark />
      <Brick x={164} y={94} w={44} h={18} />
      <Box x={173} y={101} w={44} h={18} r={3} missing />
    </>
  ),
  'business-outgrown-spreadsheets': (
    <>
      <Grid x={72} y={52} w={128} h={76} columns={4} rows={4} />
      <Brick x={72} y={34} w={32} h={14} dark />
      <Brick x={108} y={34} w={32} h={14} />
      <Brick x={204} y={62} w={42} h={14} />
      <Brick x={204} y={84} w={58} h={14} dark />
      <Brick x={204} y={106} w={32} h={14} />
      <Brick x={136} y={132} w={48} h={14} dark />
    </>
  ),

  // ── Costs, choosing and planning ──
  'small-business-website-cost': (
    <>
      <Line d="M40 146h240" />
      <Brick x={56} y={126} w={52} h={16} dark />
      {[0, 1, 2].map((row) => <Brick key={row} x={134} y={126 - row * 20} w={52} h={16} dark={row === 1} />)}
      {[0, 1, 2, 3, 4].map((row) => <Brick key={row} x={212} y={126 - row * 20} w={52} h={16} dark={row % 2 === 1} />)}
    </>
  ),
  'booking-app-cost': (
    <>
      <Box x={112} y={22} w={96} h={136} r={12} />
      <Line d="M126 44h36" strong />
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2].map((column) => {
          const at = { x: 126 + column * 24, y: 58 + row * 18, w: 20, h: 13 };
          return row === 1 && column === 1 ? <Brick key="now" {...at} /> : <Box key={`${row}${column}`} {...at} r={3} />;
        })
      )}
      <Brick x={126} y={136} w={68} h={12} dark />
    </>
  ),
  'do-you-need-a-website-if-you-have-social-media': (
    <>
      <Line d="M36 44h92a6 6 0 0 1 6 6v52a6 6 0 0 1 -6 6H76l-20 20v-20H42a6 6 0 0 1 -6 -6z" />
      <Line d="M85 92c-14 -10 -20 -16 -20 -23a10 10 0 0 1 20 -4 10 10 0 0 1 20 4c0 7 -6 13 -20 23z" strong />
      <Browser x={170} y={40} w={116} h={100} missing />
      <Brick x={184} y={70} w={60} h={18} />
      <Brick x={184} y={96} w={88} h={12} dark />
    </>
  ),
  'how-to-choose-a-web-developer': (
    <>
      {[44, 128, 212].map((x) => (
        <g key={x}>
          <Box x={x} y={36} w={64} h={92} />
          <circle cx={x + 32} cy={62} r={12} />
        </g>
      ))}
      <Brick x={56} y={90} w={40} h={12} dark />
      <Brick x={140} y={90} w={40} h={12} />
      <Brick x={224} y={90} w={40} h={12} dark />
      <Tick x={152} y={144} />
    </>
  ),
  'how-long-does-it-take-to-build-a-website': (
    <>
      <Line d="M52 34v112M124 34v112M196 34v112M268 34v112" />
      <Brick x={52} y={46} w={56} h={18} dark />
      <Brick x={96} y={78} w={112} h={18} />
      <Brick x={196} y={110} w={72} h={18} dark />
    </>
  ),
  'wordpress-vs-custom-website': (
    <>
      <Browser x={30} y={40} w={118} h={100} />
      <Box x={42} y={68} w={94} h={18} r={3} />
      <Box x={42} y={94} w={26} h={32} r={3} />
      <Box x={76} y={94} w={26} h={32} r={3} />
      <Box x={110} y={94} w={26} h={32} r={3} />
      <Browser x={172} y={40} w={118} h={100} />
      <Brick x={184} y={68} w={58} h={34} />
      <Brick x={248} y={68} w={30} h={14} dark />
      <Brick x={248} y={88} w={30} h={38} />
      <Brick x={184} y={108} w={58} h={18} dark />
    </>
  ),
  'website-maintenance-cost': (
    <>
      <Browser x={84} y={30} w={128} h={86} />
      <Line d="M96 122v6a6 6 0 0 0 6 6h116a6 6 0 0 0 6 -6V52a6 6 0 0 0 -6 -6M110 140v4a6 6 0 0 0 6 6h116a6 6 0 0 0 6 -6V68a6 6 0 0 0 -6 -6" />
      <Brick x={98} y={58} w={46} h={44} dark />
      <Brick x={152} y={58} w={46} h={18} />
      <Line d="M152 88h46M152 100h30" />
    </>
  ),
  'custom-software-vs-off-the-shelf': (
    <>
      <Line d="M40 82h150M40 142h150M48 30v118M182 30v118" />
      <Box x={60} y={48} w={32} h={34} r={3} />
      <Box x={98} y={48} w={32} h={34} r={3} />
      <Box x={136} y={48} w={32} h={34} r={3} />
      <Box x={60} y={108} w={32} h={34} r={3} />
      <Box x={99} y={109} w={30} h={32} r={3} missing />
      <Box x={136} y={108} w={32} h={34} r={3} />
      <Brick x={214} y={76} w={68} h={18} />
      <Brick x={214} y={100} w={30} h={42} />
      <Brick x={250} y={100} w={32} h={18} dark />
      <Brick x={250} y={124} w={32} h={18} />
    </>
  ),
  'shopify-vs-custom-website': (
    <>
      <Line d="M46 68h76l7 74H39zM66 68v-7a18 18 0 0 1 36 0v7" />
      <Line d="M160 40v104" missing />
      <Line d="M196 78v64h84V78M188 78l10 -30h80l10 30z" />
      <Brick x={208} y={96} w={28} h={46} dark />
      <Brick x={244} y={96} w={26} h={22} />
      <Brick x={64} y={96} w={40} h={16} dark />
    </>
  ),
  'when-to-redesign-a-website': (
    <>
      <Browser x={66} y={30} w={188} h={120} />
      <Line d="M160 46v104" strong />
      <Box x={78} y={60} w={70} h={24} r={3} missing />
      <Box x={78} y={94} w={30} h={42} r={3} missing />
      <Box x={116} y={94} w={32} h={42} r={3} missing />
      <Brick x={172} y={60} w={70} h={36} />
      <Brick x={172} y={104} w={40} h={14} dark />
      <Line d="M172 130h70" />
    </>
  ),
  'customer-portal-cost': (
    <>
      <Browser x={104} y={30} w={176} h={120} />
      <circle cx="126" cy="66" r="9" />
      <Line d="M142 66h36M116 94h152M116 114h152M116 134h152" />
      <Brick x={236} y={82} w={32} h={10} />
      <Brick x={236} y={102} w={32} h={10} dark />
      <Brick x={236} y={122} w={32} h={10} />
      <Line d="M36 90h52M78 80l10 10 -10 10" strong />
    </>
  ),

  // ── About page ──
  building: (
    <>
      <Browser x={36} y={34} w={164} h={112} />
      <Brick x={50} y={64} w={64} h={30} />
      <Brick x={122} y={64} w={64} h={30} dark />
      <Line d="M50 110h136M50 124h90" />
      <Box x={222} y={50} w={60} h={104} r={9} />
      <Brick x={232} y={68} w={40} h={20} />
      <Line d="M232 104h40M232 116h28" />
      <Brick x={232} y={130} w={40} h={10} dark />
    </>
  ),
  payments: (
    <>
      <Box x={36} y={34} w={104} h={112} />
      <Box x={180} y={34} w={104} h={112} />
      {[0, 1, 2].map((row) => (
        <g key={row}>
          <Brick x={48} y={50 + row * 30} w={80} h={18} dark={row === 1} />
          <Brick x={192} y={50 + row * 30} w={80} h={18} dark={row === 1} />
          <Line d={`M134 ${59 + row * 30}h52`} strong />
        </g>
      ))}
    </>
  ),
  servers: (
    <>
      {[0, 1, 2].map((row) => (
        <g key={row}>
          <Box x={48} y={36 + row * 38} w={136} h={30} />
          <Brick x={58} y={45 + row * 38} w={row === 1 ? 56 : 36} h={12} dark={row !== 1} />
          <Line d={`M162 ${51 + row * 38}h.01M172 ${51 + row * 38}h.01`} strong />
        </g>
      ))}
      <Box x={222} y={74} w={56} h={30} missing />
      <Line d="M250 66V50h-54M206 42l-10 8 10 8" strong />
    </>
  ),
  assistant: (
    <>
      <Line d="M42 32h126a6 6 0 0 1 6 6v30a6 6 0 0 1 -6 6H42a6 6 0 0 1 -6 -6V38a6 6 0 0 1 6 -6zM54 48h88M54 60h52" />
      <Line d="M130 88h148a6 6 0 0 1 6 6v52a6 6 0 0 1 -6 6H130a6 6 0 0 1 -6 -6V94a6 6 0 0 1 6 -6zM142 104h84" />
      <Brick x={142} y={120} w={58} h={20} />
      <Box x={208} y={121} w={58} h={18} r={3} />
      <Line d="M164 130l5 5 9 -10" strong />
    </>
  ),
};

const topicDrawings = {
  'Business email': 'why-business-emails-go-to-spam',
  'Domains and hosting': 'take-ownership-of-a-website',
  'Being found on Google': 'put-your-business-on-google-maps',
  'Website forms': 'wix-form-not-sending-email',
  'Running the business': 'excel-to-web-app',
  'Planning a project': 'how-long-does-it-take-to-build-a-website',
  'Getting started': 'how-to-choose-a-web-developer',
  'Choosing what to use': 'wordpress-vs-custom-website',
  'What things cost': 'small-business-website-cost',
};

const Drawing = ({ name, topic }) => (
  <svg className="drawing" viewBox="0 0 320 180" aria-hidden="true">
    {drawings[name] ?? drawings[topicDrawings[topic]]}
  </svg>
);

export default Drawing;
