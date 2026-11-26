import s from "../Friends/FriendListItem.module.css"
import PropTypes from "prop-types";


export const FriendListItem = ({ avatar, name, isOnline }) => {
    return (
        <li className={s.item}>
        <span className={isOnline ? s.green : s.red}></span>
        <img className={s.avatar} src={avatar} alt="User avatar" width="48" />
        <p className={s.name}>{name}</p>
      </li>
    );
}

FriendListItem.PropTypes = {
  avatar: PropTypes.string,
  name: PropTypes.string,
  isOnline: PropTypes.boolean
};