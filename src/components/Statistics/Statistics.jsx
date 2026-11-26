import PropTypes from "prop-types";

export const Statistics = ({ title, stats }) => {
    return (
      <section className="statistics">
        <h2 className="title">{title}</h2>
        <ul className="stat-list">
          {stats.map(({ id, label, percentage }) => (
            <li key={id}>
                  <span className="label">{label}</span> 
                  <span className="percentage">{percentage}%</span>
            </li>
          ))}
        </ul>
      </section>
    );
}

Statistics.PropTypes = {
    title: PropTypes.string,
    stats: PropTypes.array.isRequired
};