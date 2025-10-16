import React from 'react'
import ActivityCard from './ActivityCard'

export default function ActivitiesList({ title, activities = [], onSelect, loading }) {
  return (
    <section className="activities-list" aria-label={`${title} activities`}>
      <h2>{title} <span className="count">({activities.length})</span></h2>
      {loading ? (
        <div className="loading">Loading activities…</div>
      ) : (
        <div className="cards-grid">
          {activities.length === 0 && <p className="empty">No activities</p>}
          {activities.map(act => (
            <ActivityCard key={act.id} activity={act} onClick={() => onSelect(act)} />
          ))}
        </div>
      )}
    </section>
  )
}
