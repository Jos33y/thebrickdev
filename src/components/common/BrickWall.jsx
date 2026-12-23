/**
 * BrickWall - "Bring the vision. We'll build it."
 * The last brick drops into its place while the wall scrolls into view (see
 * .brick-wall in src/styles/articles.css). Without support for that, the wall
 * is simply finished.
 */

const ROWS = 5;
const COLUMNS = 14; // enough to run out of the page on a wide screen
const WIDTH = 112;
const HEIGHT = 44;
const GAP = 8;
const LAST = { row: 1, column: 1 };
const ORANGE = new Set(['0-2', '2-0', '3-3', '4-1', '0-6', '1-5', '2-7', '3-9', '4-6']);

const place = (row, column) => ({
  x: column * (WIDTH + GAP) - (row % 2 ? (WIDTH + GAP) / 2 : 0),
  y: row * (HEIGHT + GAP) + 48,
});

const BrickWall = () => (
  <svg className="brick-wall" viewBox="0 0 420 300" aria-hidden="true">
    {Array.from({ length: ROWS * (COLUMNS + 1) }, (_, i) => {
      const row = Math.floor(i / (COLUMNS + 1));
      const column = i % (COLUMNS + 1);
      if (row === LAST.row && column === LAST.column) return null;
      // The top course is only begun, so the last brick has a way in.
      if (row === 0 && column < 2) return null;
      return (
        <rect
          key={i}
          {...place(row, column)}
          width={WIDTH}
          height={HEIGHT}
          rx="6"
          className={ORANGE.has(`${row}-${column}`) ? 'brick-wall__orange' : 'brick-wall__dark'}
        />
      );
    })}
    <rect {...place(LAST.row, LAST.column)} width={WIDTH} height={HEIGHT} rx="6" className="brick-wall__last" />
  </svg>
);

export default BrickWall;
