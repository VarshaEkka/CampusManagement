
import "./StatsCard.css";

function StatsCard({ title, value, icon: Icon, color = "blue" }) {
  return (
    <div className="stats-card">
      <div>
        <p>{title}</p>
        <h2>{value}</h2>
      </div>

      <div className={`stats-icon ${color}`}>
        {Icon && <Icon size={22} />}
      </div>
    </div>
  );
}

export default StatsCard;
