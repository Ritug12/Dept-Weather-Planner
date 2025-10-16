import React from "react";
import { ReactComponent as IceSkating } from "../assets/ice-skating.svg";

export default function ActivityCard({ activity, onOpen }) {
  if (!activity) return null;

  return (
    <article
      onClick={() => onOpen(activity.id)}
      className="activity-card"
    >
      <IceSkating className="activity-card-icon" />
      <div>
        <h4>{activity.title}</h4>
        <p>{activity.shortDescription}</p>
      </div>
    </article>
  );
}
