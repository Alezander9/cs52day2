import "./App.css";
import { useMutation } from "convex/react";
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { useState } from "react";

function App() {
  const tasks = useQuery(api.getuser.get);
  const adduser = useMutation(api.adduser.addUser);
  const [username, setUsername] = useState<string>("");

  const handleClick = async () => {
    await adduser({ username: username, password: "examp" });
  };

  return (
    <div className="App">
      {tasks?.map(({ _id, username }) => <div key={_id}>{username}</div>)}
      <button onClick={handleClick}>Add user</button>
      <div>
        <div> Make an account</div>
        <div>Username <input value={username} onChange={(event) => setUsername(event.target.value)}/></div>
      </div>
    </div>
  );
}

export default App;