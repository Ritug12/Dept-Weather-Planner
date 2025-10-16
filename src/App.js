import React, { useState } from "react";
import LeftPanel from "./components/LeftPanel";
import ActivityModal from "./components/ActivityModal";

export default function App() {
  const [selectedActivityId, setSelectedActivityId] = useState(null);

  return (
    <div className="app-container">
      <div className="main-layout">
        <LeftPanel selectedActivityId={selectedActivityId} setSelectedActivityId={setSelectedActivityId} />
      </div>

      {selectedActivityId && (
        <ActivityModal id={selectedActivityId} onClose={() => setSelectedActivityId(null)} />
      )}
    </div>
  );
}
