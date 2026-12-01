import { PHASES } from '../data';

export function PhaseRoadmapTab() {
  return (
    <>
      {PHASES.map((phase) => (
        <div className="card" style={{ margin: '8px 0' }} key={phase.title}>
          <h3>
            {phase.title} <span className="mu">· {phase.duration}</span>
          </h3>
          <div className="mu">Exit gate: {phase.exitGate}</div>
          <ul>
            {phase.activities.map((activity) => (
              <li key={activity}>{activity}</li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
