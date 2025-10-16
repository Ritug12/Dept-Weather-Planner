import React, { useMemo, useState } from "react";
import "./WeatherPlanner.css";
import WeatherBlock from "./WeatherBlock";
import normalizeWeather from "../utils/normalizeapi";
import ActivityCard from "./ActivityCard";
import normalizeActivities from "../utils/normalizeActivities";
import useFetch from "../hooks/useFetch";
import ActivityModal from "./ActivityModal";

const API_BASE = "https://dtnl-frontend-case.vercel.app/api";

const LeftPanel = () => {
  const [expanded, setExpanded] = useState(false);
  const { data: rawWeather } = useFetch(`${API_BASE}/get-weather`);
  const { data: rawActivities, loading: loadingActivities } = useFetch(`${API_BASE}/get-things-to-do`);
  
  const w = normalizeWeather(rawWeather);
  const activities = normalizeActivities(rawActivities);

  const [selectedActivityId, setSelectedActivityId] = useState(null);

  // split suitable vs not suitable
  const { suitable, notSuitable } = useMemo(() => {
    const s = [], n = [];
    const temp = w?.temperature ?? null;

    for (const a of activities) {
      const min = a.minTemp ?? a.min ?? null;
      const max = a.maxTemp ?? a.max ?? null;

      if (min === null && max === null) { s.push(a); continue; }
      if (temp === null) { n.push(a); continue; }

      const minOk = min === null || temp >= Number(min);
      const maxOk = max === null || temp <= Number(max);

      if (minOk && maxOk) s.push(a);
      else n.push(a);
    }

    return { suitable: s, notSuitable: n };
  }, [activities, w]);

  return (
    <div className="weather-wrapper">
      {/* LEFT PANEL: intro OR modal */}
      <div className="weather-intro">
        {!selectedActivityId ? (
          <>
            <h1>DEPT® weather planner</h1>
            <p>
              Picture this: an application that doesn’t just tell you the weather,
              but also helps you plan your activities around it...
            </p>

            {expanded && (
              <p>
                Built with cutting-edge technologies, our weather planner brings you
                accurate, real-time weather data with a slick and user-friendly
                interface. But it’s not just a weather app; it’s an intuitive daily
                planner that syncs with the weather. With a range of activities to
                choose from, it suggests the best options based on current and
                forecasted weather conditions.
              </p>
            )}

            <button
              className="read-toggle"
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
            >
              {expanded ? "Read less" : "Read more"}
            </button>
          </>
        ) : (
          <ActivityModal
            id={selectedActivityId}
            onClose={() => setSelectedActivityId(null)}
          />
        )}
      </div>

      {/* RIGHT PANEL */}
      <main>
        <div className="weather-block-container">
          <WeatherBlock rawWeather={rawWeather} />
        </div>

        <div className="grid">
          <section>
            <h3>Some things you could do:</h3>
            <div className="divide-y">
              {loadingActivities && <p>Loading activities...</p>}
              {!loadingActivities && suitable.length === 0 && <p className="text-sm">No suitable activities found.</p>}
              {suitable.map((a) => (
                <ActivityCard key={a.id} activity={a} onOpen={setSelectedActivityId} />
              ))}
            </div>
          </section>

          <section>
            <h3>Some things you should not do:</h3>
            <div className="divide-y">
              {!loadingActivities && notSuitable.length === 0 && <p className="text-sm">Nothing to avoid — looks good!</p>}
              {notSuitable.map((a) => (
                <ActivityCard key={a.id} activity={a} onOpen={setSelectedActivityId} />
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default LeftPanel;
