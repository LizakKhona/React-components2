import PropTypes from "prop-types";
import s from "./Statistics.module.css"

export const Statistics = ({ title, stats }) => {
  
  const random = () => {
    const color = Math.floor(Math.random() * (255 - 0) + 0);
    return color
  }
  
  

    return (
      <section className={s.statistics}>
        <h2 className={s.title}>{title}</h2>
        <ul className={s.stat_list}>
          {stats.map(({ id, label, percentage }) => (
            <li
              style={{
                backgroundColor: `rgb(${random()}, ${random()}, ${random()})`,
              }}
              key={id}
              className={s.stat_item}
            >
              <span className={s.label}>{label}</span>
              <span className={s.percentage}>{percentage}%</span>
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