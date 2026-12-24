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
      <Line d="M146 87c12 -4 13 -31 26 -31h20" missing />
      <Line d="M116 90h28c14 0 14 34 28 34h20" />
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
      <Browser x={36} y={34} w={124} h={112} />
      <Box x={50} y={62} w={96} h={14} r={3} />
      <Box x={50} y={84} w={96} h={26} r={3} />
      <Brick x={50} y={120} w={44} h={14} />
      <Line d="M168 127h26" missing />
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
        [0, 1, 2].map((column) => {
          const at = { x: 150 + column * 46 - (row % 2 ? 23 : 0), y: 54 + row * 26, w: 42, h: 22 };
          return row === 0 && column === 1 ? (
            <Box key="gap" {...at} r={3} missing />
          ) : (
            <Brick key={`${row}-${column}`} {...at} dark />
          );
        })
      )}
      <Brick x={196} y={20} w={42} h={22} />
      <Mail x={30} y={78} w={78} h={52} missing />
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
      <Mail x={104} y={28} w={112} h={72} />
      <Brick x={58} y={118} w={80} h={26} dark />
      <circle cx="160" cy="131" r="5.5" className="drawing__strong" />
      <Line d="M165.5 125.5v7c0 5.5 8 4.5 8 -1.5a13.5 13.5 0 1 0 -5.5 10.9" strong />
      <Brick x={182} y={118} w={80} h={26} />
    </>
  ),

  // ── Domains and hosting ──
  'take-ownership-of-a-website': (
    <>
      <Browser x={150} y={34} w={138} h={112} />
      <Brick x={164} y={66} w={50} h={34} dark />
      <Line d="M226 72h48M226 84h48M226 96h30M164 116h110M164 128h72" />
      <circle cx="54" cy="90" r="22" />
      <Brick x={44} y={84} w={20} h={12} />
      <Line d="M76 90h58v14M120 90v10" strong />
    </>
  ),
  'domain-expired-how-to-get-it-back': (
    <>
      <Box x={52} y={44} w={128} h={100} />
      <Line d="M52 66h128M52 92h128M52 118h128M84 66v78M116 66v78M148 66v78" />
      <Line d="M84 36v16M148 36v16" strong />
      <Brick x={120} y={96} w={24} h={18} />
      <Line d="M224 119a28 28 0 1 0 -2 -46M218 61v14h14" strong />
    </>
  ),
  'website-handover-checklist': (
    <>
      <Box x={76} y={26} w={168} h={128} />
      {[0, 1, 2, 3].map((row) => (
        <g key={row}>
          {row < 3 ? <Tick x={92} y={51 + row * 28} /> : <Box x={91} y={127} w={15} h={14} r={2} missing />}
          <Brick x={122} y={43 + row * 28} w={[92, 68, 104, 80][row]} h={14} dark={row < 3} />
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
      <Line d="M36 134l124 -14 124 20M83 129l-30 -89M236 132l30 -92M112 125l14 31M204 127l-14 29" />
      <Brick x={82} y={82} w={34} h={14} dark />
      <Brick x={204} y={90} w={32} h={14} dark />
      <Brick x={226} y={148} w={40} h={12} dark />
      <Pin x={160} y={114} />
      <Brick x={144} y={57} w={32} h={14} />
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
      <Brick x={48} y={56} w={72} h={18} />
      <Brick x={48} y={81} w={72} h={18} />
      <Brick x={48} y={106} w={72} h={18} />
      <Line d="M130 65h36M130 90h36M130 115h36" missing />
      <Line d="M182 58v60a6 6 0 0 0 6 6h84a6 6 0 0 0 6 -6V58M182 86h26l8 12h28l8 -12h26" />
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
      <Grid x={32} y={36} w={180} h={108} columns={4} rows={4} />
      <Brick x={80} y={67} w={39} h={19} dark />
      <Brick x={125} y={94} w={39} h={19} />
      <Line d="M240 103h-20" missing />
      <Box x={248} y={94} w={39} h={19} r={3} missing />
    </>
  ),
  'business-outgrown-spreadsheets': (
    <>
      <Grid x={62} y={52} w={128} h={76} columns={4} rows={4} />
      <Brick x={65} y={74} w={26} h={13} dark />
      <Brick x={129} y={93} w={26} h={13} dark />
      <Brick x={97} y={55} w={26} h={13} dark />
      <Brick x={196} y={64} w={42} h={14} />
      <Brick x={196} y={86} w={62} h={14} />
      <Brick x={126} y={134} w={52} h={14} />
    </>
  ),

  // ── Costs, choosing and planning ──
  'small-business-website-cost': (
    <>
      <Line d="M40 146h240" />
      {[1, 3, 5].map((height, column) =>
        Array.from({ length: height }, (_, row) => (
          <Brick key={`${column}-${row}`} x={56 + column * 78} y={126 - row * 20} w={52} h={16} dark={row === 0} />
        ))
      )}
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

  // ── Service pages ──
  'custom-booking-system': (
    <>
      <Browser x={30} y={24} w={58} h={40} />
      <Box x={46} y={74} w={26} h={36} />
      <Line d="M54 102h10M36 122h46a6 6 0 0 1 6 6v14a6 6 0 0 1 -6 6h-28l-10 9v-9h-8a6 6 0 0 1 -6 -6v-14a6 6 0 0 1 6 -6z" />
      <Line d="M96 44h8c12 0 8 48 20 48h10M80 92h44M96 135h8c12 0 8 -43 20 -43" />
      <Box x={142} y={36} w={148} h={112} />
      <Line d="M142 58h148M179 58v90M216 58v90M253 58v90M142 88h148M142 118h148" />
      <Line d="M170 29v14M262 29v14" strong />
      <Brick x={220} y={62} w={29} h={22} dark />
      <Brick x={183} y={92} w={29} h={22} />
      <Brick x={257} y={92} w={29} h={22} dark />
      <Brick x={146} y={122} w={29} h={22} dark />
    </>
  ),
  'custom-client-portal': (
    <>
      <Browser x={28} y={30} w={168} h={120} />
      <Line d="M66 46v104M38 62h18M38 76h18M38 90h18" />
      <Brick x={78} y={60} w={104} h={14} dark />
      <Brick x={78} y={82} w={104} h={14} />
      <Brick x={78} y={104} w={72} h={14} dark />
      <Brick x={78} y={126} w={88} h={14} dark />
      <Line d="M204 89h20" />
      <Box x={232} y={42} w={60} h={96} r={9} />
      <Line d="M254 52h16" strong />
      <Line d="M242 68h40M242 108h40M242 120h26" />
      <Brick x={242} y={82} w={40} h={14} />
    </>
  ),
  'custom-ecommerce-website': (
    <>
      <Browser x={28} y={30} w={164} h={120} />
      {[0, 1].map((row) =>
        [0, 1, 2].map((column) => (
          <g key={`${row}-${column}`}>
            <Box x={40 + column * 50} y={56 + row * 44} w={40} h={36} r={4} />
            <Brick x={48 + column * 50} y={68 + row * 44} w={24} h={12} dark={row !== 0 || column !== 1} />
          </g>
        ))
      )}
      <Line d="M200 90h18" />
      <Line d="M226 74l10 -16h46l10 16M259 58v16" />
      <Box x={226} y={74} w={66} h={56} />
      <Brick x={239} y={94} w={40} h={16} />
    </>
  ),
  'small-business-branding-package': (
    <>
      <Box x={30} y={34} w={84} h={52} />
      <Brick x={42} y={46} w={28} h={12} />
      <Line d="M42 70h48" />
      <Mail x={30} y={98} w={84} h={52} />
      <Brick x={78} y={130} w={28} h={12} />
      <Browser x={126} y={34} w={110} h={76} />
      <Brick x={138} y={60} w={56} h={18} />
      <Line d="M138 88h86M138 98h60" />
      <Box x={126} y={122} w={110} h={28} />
      <Brick x={136} y={130} w={28} h={12} />
      <Line d="M174 136h50" />
      <Box x={248} y={34} w={44} h={116} r={8} />
      <Brick x={256} y={60} w={28} h={12} />
      <Line d="M256 84h28M256 94h28M256 104h18" />
      <Line d="M263 43h14" strong />
    </>
  ),
  'domain-and-business-email': (
    <>
      <Box x={36} y={30} w={248} h={40} r={20} />
      <Line d="M58 50h30M222 50h38" />
      <Brick x={98} y={40} w={112} h={20} />
      <Line d="M160 70v18" />
      <Mail x={100} y={88} w={120} h={66} />
      <Brick x={154} y={130} w={56} h={16} />
    </>
  ),
  'google-business-profile': (
    <>
      <Box x={30} y={24} w={140} h={132} />
      <Line d="M30 126l140 -20M50 123l-6 -99M150 109l8 -85M80 119l-8 37M134 111l8 45" />
      <Pin x={104} y={112} />
      <Brick x={88} y={55} w={32} h={14} />
      <Box x={188} y={36} w={102} h={108} />
      <Line d="M200 54h52" strong />
      <Line d="M200 70h72M200 82h54M200 94h64" />
      <Brick x={200} y={114} w={40} h={16} />
      <Brick x={246} y={114} w={32} h={16} dark />
    </>
  ),
  'email-security': (
    <>
      <Mail x={28} y={32} w={74} h={50} />
      <Brick x={64} y={62} w={30} h={12} />
      <Mail x={28} y={98} w={74} h={50} missing />
      <Line d="M108 57h14M198 90h16" />
      <Line d="M108 123h14" missing />
      <Box x={128} y={30} w={64} h={120} />
      <Line d="M160 58h20M160 90h20M160 122h20" />
      <Tick x={138} y={58} />
      <Tick x={138} y={90} />
      <Tick x={138} y={122} />
      <Mail x={220} y={65} w={74} h={50} />
      <Brick x={256} y={95} w={30} h={12} />
    </>
  ),

  // ── Page not found ──
  'not-found': (
    <>
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3].map((column) => {
          const at = { x: 58 + column * 58 - (row % 2 ? 24 : 0), y: 40 + row * 26, w: 54, h: 22 };
          return row === 1 && column === 2 ? (
            <Box key="gap" {...at} r={3} missing />
          ) : (
            <Brick key={`${row}-${column}`} {...at} dark={row !== 2 || column !== 0} />
          );
        })
      )}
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
          <Line d={`M144 ${59 + row * 30}h32`} strong />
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
