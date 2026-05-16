import { useState } from "react";
import type { Sportlane } from "../models/Sportlane";

function LisaSportlane() {
  const [newSportlane, setNewSportlane] = useState<Sportlane>({
    eesnimi: "",
    perenimi: "",
    riik: "",
    synniaasta: 2000,
  });

  const addSportlane = () => {
    fetch(import.meta.env.VITE_BACK_URL + "/api/sportlased", {
      method: "POST",
      body: JSON.stringify(newSportlane),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then(() => alert("Sportlane lisatud!"));
  };

  return (
    <div>
      <h2>Lisa sportlane</h2>

      <label>Eesnimi</label> <br />
      <input
        onChange={(e) => setNewSportlane({ ...newSportlane, eesnimi: e.target.value })}
        type="text"
      /> <br />

      <label>Perenimi</label> <br />
      <input
        onChange={(e) => setNewSportlane({ ...newSportlane, perenimi: e.target.value })}
        type="text"
      /> <br />

      <label>Riik</label> <br />
      <input
        onChange={(e) => setNewSportlane({ ...newSportlane, riik: e.target.value })}
        type="text"
      /> <br />

      <label>Sünniaasta</label> <br />
      <input
        onChange={(e) => setNewSportlane({ ...newSportlane, synniaasta: Number(e.target.value) })}
        type="number"
        defaultValue={2000}
      /> <br />

      <button onClick={addSportlane}>Lisa sportlane</button>
    </div>
  );
}

export default LisaSportlane;
