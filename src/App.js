import './App.css';
import {useState} from "react";
import Button from "./Button";
import FriendList from "./FriendList";
import FormSplitBill from "./SpillBill";
import FormAddFriend from "./AddFriend";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

function App() {
    const [friends, setFriends] = useState(initialFriends)
    const [showAddFriend, setShowAddFriend] = useState(false)
    const [selectedFriend, setSelectedFriend] = useState(null);

    function handleShowAddFriend()
    {
        setShowAddFriend(showAddFriend => !showAddFriend)
    }

    function handleAddFriend(friend)
    {
      setFriends(friends => [...friends, friend])
      setShowAddFriend(false)
    }

    function handleSelectedFriend(friend){
        setSelectedFriend(curr => curr?.id === friend.id ? null : friend);
        setShowAddFriend(false)
    }

    function handleSpillBill(value)
    {
        setFriends(friends =>
            friends.map(friend =>
                friend.id === selectedFriend.id ? {...friend, balance: friend.balance + Number(value)} : friend))
        setSelectedFriend(null)
    }

  return (
      <div className="app">
        <div className="sidebar">
          <FriendList
              friends={friends}
              selectedFriend={selectedFriend}
              onSelection={handleSelectedFriend}/>

          {showAddFriend && <FormAddFriend onHanldeAddFriend={handleAddFriend}/>}
          <Button onClick={handleShowAddFriend}>{showAddFriend ? 'Close' : 'Add Friend'}</Button>

        </div>
          {selectedFriend && <FormSplitBill key={selectedFriend.id} selectedFriend={selectedFriend} onSpillBill={handleSpillBill}/>}
      </div>
  )
}







export default App;
