import {useState} from "react";
import Button from "./Button";

function FormAddFriend({onHanldeAddFriend}){
  const [name, setName] = useState("")
  const [image, setImage] = useState("https://i.pravatar.cc/48?u=118836")

  function handleSubmit(e){
    e.preventDefault();
    if (!name || !image)
        return;

    const id = crypto.randomUUID()
    const friend = {
      name,
      image: `${image}?=${id}`,
      balance: 0,
        id: id
    };
    onHanldeAddFriend(friend);
    setName("");
    setImage("https://i.pravatar.cc/48?u=118836");
  }

  return (
      <form className="form-add-friend" onSubmit={handleSubmit}>
        <label>Friend Name</label>
        <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)}/>

        <label>Image URL</label>
        <input type="text" value={image} onChange={e=>setImage(e.target.value)}/>

        <Button>Add Friend</Button>
      </form>
  )
}

export default FormAddFriend;