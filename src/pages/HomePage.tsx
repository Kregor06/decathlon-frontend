import { useEffect, useState } from "react";
import type { Sportlane } from "../models/Sportlane";
import type { Tulemus } from "../models/Tulemus";

function HomePage() {
  const [sportlased, setSportlased] = useState<Sportlane[]>([]);
  const [valitudId, setValitudId] = useState<number | null>(null);
  const [tulemused, setTulemused] = useState<Tulemus[]>([]);

  useEffect(() => {
    fetch(import.meta.env.VITE_BACK_URL + "/api/sportlased")
      .then((res) => res.json())
      .then((json) => setSportlased(json.content));
  }, []);

  const deleteSportlane = (id: number) => {
    fetch(import.meta.env.VITE_BACK_URL + "/api/sportlased/" + id, {
      method: "DELETE",
    }).then(() => {
      fetch(import.meta.env.VITE_BACK_URL + "/api/sportlased")
        .then((res) => res.json())
        .then((json) => setSportlased(json.content));
    });
  };

  const vaataTulemused = (id: number) => {
    if (valitudId === id) {
      setValitudId(null);
      setTulemused([]);
      return;
    }
    setValitudId(id);
    fetch(import.meta.env.VITE_BACK_URL + "/api/sportlased/" + id + "/tulemused")
      .then((res) => res.json())
      .then((json) => setTulemused(json));
  };

  return (
    <div>
      <h2>Sportlased</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Eesnimi</th>
            <th>Perenimi</th>
            <th>Riik</th>
            <th>Sünniaasta</th>
            <th>Tulemused</th>
            <th>Kustuta</th>
          </tr>
        </thead>
        <tbody>
          {sportlased.map((sportlane) => (
            <>
              <tr key={sportlane.id}>
                <td>{sportlane.id}</td>
                <td>{sportlane.eesnimi}</td>
                <td>{sportlane.perenimi}</td>
                <td>{sportlane.riik}</td>
                <td>{sportlane.synniaasta}</td>
                <td>
                  <button onClick={() => vaataTulemused(Number(sportlane.id))}>
                    {valitudId === sportlane.id ? "Peida" : "Vaata"}
                  </button>
                </td>
                <td>
                  <button onClick={() => deleteSportlane(Number(sportlane.id))}>x</button>
                </td>
              </tr>
              {valitudId === sportlane.id && (
                <tr>
                  <td colSpan={7}>
                    {tulemused.length === 0 ? (
                      <span>Tulemused puuduvad</span>
                    ) : (
                      <table>
                        <thead>
                          <tr>
                            <th>Spordiala</th>
                            <th>Tulemus</th>
                          </tr>
                        </thead>
                        <tbody>
                          {tulemused.map((t) => (
                            <tr key={t.id}>
                              <td>{t.spordiala}</td>
                              <td>{t.tulemus}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </td>
                </tr>
              )}
            </>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default HomePage;
