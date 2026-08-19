import Friend from "./Friend";

function FriendList({friends, onSelection, selectedFriend}){

  return (
      <>
        <ul>
          {
            friends.map(friend => <Friend
                key={friend.id}
                selectedFriend={selectedFriend}
                friend={friend}
                onSelection={onSelection}
            />)
          }
        </ul>
      </>
  )
}

export default FriendList;