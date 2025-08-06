import axios from "axios";
import { useState } from "react";

const Input = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const addTodo = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3000/api/todo/createTodo",
        { title, description },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        alert("Todo added successfully");
        console.log(res.data);
        setTitle("");
        setDescription("");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="bg-gray-600 max-w-md items-center p-5 m-5">
      <h1 className="text-3xl font-bold">Add Todos</h1>
      <div>
        <h1 className="font-bold mt-4">Title :</h1>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input input-bordered w-full max-w-xs"
        />
      </div>
      <div>
        <fieldset className="fieldset">
          <legend className="fieldset-legend">Description :</legend>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="textarea h-24"
            placeholder="Description"
          ></textarea>
          <div className="label">Required</div>
        </fieldset>
      </div>
      <button className="btn mt-2" onClick={addTodo}>
        Submit
      </button>
    </div>
  );
};

export default Input;
