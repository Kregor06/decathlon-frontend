import { useEffect, useState } from "react";
import type { Sportlane } from "../models/Sportlane";

const SPORDIALA_VALIKUD = ["100m", "kaugushüpe"];

function LisaTulemus() {
  const [sportlased, setSportlased] = useState<Sportlane[]>([]);
  const [sportlaneId, setSportlaneId] = useState<number>(0);
  const [spordiala, setSpordiala] = useState<string>(SPORDIALA_VALIKUD[0]);
  const [tulemus, setTulemus] = useState<number>(0);

  useEffect(() => {
    fetch(import.meta.env.VITE_BACK_URL + "/api/sportlased")
      .then((res) => res.json())
      .then((json) => {
        setSportlased(json);
        if (json.length > 0) setSportlaneId(json[0].id);
      });
  }, []);

  const addTulemus = () => {
    fetch(import.meta.env.VITE_BACK_URL + "/api/tulemused", {
      method: "POST",
      body: JSON.stringify({ sportlaneId, spordiala, tulemus }),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((json) => {
        if (json.message) {
          alert("Viga: " + json.message);
        } else {
          alert("Tulemus lisatud!");
        }
      });
  };

  return (
    <div>
      <h2>Lisa tulemus</h2>

      <label>Sportlane</label> <br />
      <select onChange={(e) => setSportlaneId(Number(e.target.value))}>
        {sportlased.map((s) => (
          <option key={s.id} value={s.id}>
            {s.eesnimi} {s.perenimi}
          </option>
        ))}
      </select> <br />

      <label>Spordiala</label> <br />
      <select onChange={(e) => setSpordiala(e.target.value)}>
        {SPORDIALA_VALIKUD.map((ala) => (
          <option key={ala} value={ala}>
            {ala}
          </option>
        ))}
      </select> <br />

      <label>Tulemus</label> <br />
      <input
        onChange={(e) => setTulemus(Number(e.target.value))}
        type="number"
        step="0.01"
      /> <br />

      <button onClick={addTulemus}>Lisa tulemus</button>
    </div>
  );
}

export default LisaTulemus;
