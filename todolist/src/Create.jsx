import React, { useState } from "react";
import axios from 'axios'

const Create = () => {
  const [task, setTask] = useState();
 const handleAdd = () => {
  if(!task || task.trim() === "") return;

  axios.post("http://localhost:3001/add", { task })
    .then(() => location.reload())
    .catch(err => console.log(err));
};
  return (
    <div className="create_form">
  <input
    className="input"
    type="text"
    placeholder="Enter Task"
    onChange={(e)=>setTask(e.target.value)}
  />
  <button className="button" onClick={handleAdd}>Add</button>
</div>
  );
};

export default Create;
