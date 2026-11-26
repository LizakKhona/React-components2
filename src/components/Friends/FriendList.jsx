import { FriendListItem } from "./FriendListItem"
import PropTypes from "prop-types";

export const FriendList = ({friends}) => {
    return (
      <ul className="friend-list">
        {friends.map(({id, avatar, name, isOnline }) => (
            <FriendListItem key={id} avatar={avatar} name={name} isOnline={isOnline}/>
        ))}
      </ul>
    );
}

FriendList.PropTypes = {
    friends: PropTypes.array
}