export function PixelBand() {
  return (
    <div
      className="booking-pixels"
      aria-hidden="true"
    >
      {Array.from({ length: 200 }, (_, i) => {
        const row = Math.floor(i / 40);
        const column = i % 40;
        const random = ((i * 73 + row * 37 + i * i * 19 + 17) % 101) / 101;
        const visible = random > row * 0.21;
        return (
          <span
            key={i}
            className={visible && i % 17 === 0 ? "pixel-breathe" : ""}
            style={{
              gridColumn: column + 1,
              gridRow: row + 1,
              opacity: visible ? 0.18 + random * 0.32 : 0,
              backgroundColor: ["#b4c8f5", "#d5defc", "#c3d7f5", "#e2eafa"][
                (i + row) % 4
              ],
              animationDelay: `${(i % 7) * -0.8}s`,
            }}
          />
        );
      })}
    </div>
  );
}
