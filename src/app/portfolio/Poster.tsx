import { posters } from "../content/works";

// Illustrative signal, not a plot of the measured latencies.
const bars = Array.from({ length: 86 }, (_, i) => {
  const x = i / 85;
  const height = 3 + 88 * Math.sin(Math.PI * x) * (0.2 + 0.8 * Math.cos(11 * x) ** 2) * (0.6 + 0.4 * Math.cos(32 * x) ** 2);
  return <i key={i} style={{ height: `${height}%`, animationDelay: `${-32 * i}ms` }} />;
});

export function Poster({ name }: { name: keyof typeof posters }) {
  const kind = posters[name];
  return (
    <div className={`poster ${kind}`} aria-hidden="true">
      {kind === "scan" && (
        <>
          <div className="sticker">
            <b>expiry.</b>
            <div className="barcode" />
            <span>
              Best before <i>DD / MM / YY</i>
            </span>
          </div>
          <div className="beam" />
        </>
      )}
      {kind === "board" && (
        <div className="stones">
          <i style={{ "--x": 0, "--y": 0 } as never} />
          <i style={{ "--x": 0, "--y": -1 } as never} />
          <i style={{ "--x": 1, "--y": 0 } as never} />
          <i style={{ "--x": 1, "--y": -1 } as never} />
          <i style={{ "--x": 0, "--y": 1 } as never} />
          <i style={{ "--x": 1, "--y": 1 } as never} />
          <i style={{ "--x": 2, "--y": -1 } as never} />
          <i style={{ "--x": 0, "--y": 2 } as never} />
        </div>
      )}
      {kind === "signal" && (
        <>
          <div className="wave">{bars}</div>
          <div className="scope">
            <b>ECDR</b>
            <span>
              Edge AI
              <br />
              Sensor inference
            </span>
          </div>
        </>
      )}
      {kind === "cinema" && (
        <div className="ticket">
          <div>
            <span>Motion pictures</span>
            <b>CineVerse</b>
            <span>Admit one</span>
          </div>
          <div className="stub">
            <i className="barcode" />
          </div>
        </div>
      )}
      {kind === "receipt" && (
        <>
          <div className="bank-card">
            <i />
            <b>V3</b>
          </div>
          <div className="slip">
            <b>Finance Tracker</b>
            <span>Breakfast</span>
            <strong>35,000</strong>
            <span>VND</span>
            <i className="barcode" />
          </div>
        </>
      )}
      {kind === "mail" && (
        <div className="envelope">
          <div className="letter">
            Unsaid Words,
            <br /> Shared Hearts
          </div>
          <i>t.</i>
        </div>
      )}
    </div>
  );
}
