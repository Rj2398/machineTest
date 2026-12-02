import React, { useState, useEffect } from "react";

export default function TodoApp() {
  const [task, setTask] = useState("");

  // 1. Page reload par localStorage se purana data load karein
  const [listTask, setListTask] = useState(() => {
    const savedTasks = localStorage.getItem("my_todos");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [updateIndexState, setUpdateIndexState] = useState(null);

  // 2. Jab bhi listTask change ho, usko localStorage mein save karein
  useEffect(() => {
    localStorage.setItem("my_todos", JSON.stringify(listTask));
  }, [listTask]);

  const addTask = () => {
    if (task.trim() === "") return;

    if (updateIndexState !== null) {
      const updatedList = listTask.map((item, index) =>
        index === updateIndexState ? task : item
      );
      setListTask(updatedList);
      setUpdateIndexState(null);
    } else {
      setListTask([...listTask, task]);
    }

    setTask("");
  };

  const deleteItem = (deleteIndex) => {
    const updatedTasks = listTask.filter((_, index) => index !== deleteIndex);
    setListTask(updatedTasks);
  };

  const updateItem = (updateIndex) => {
    setUpdateIndexState(updateIndex);
    setTask(listTask[updateIndex]);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <h2>My TODO List</h2>

      {/* Input aur Add Button */}
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Kya kaam karna hai?"
          style={{ flex: 1, padding: "8px" }}
        />
        <button style={{ padding: "8px 16px" }} onClick={addTask}>
          {updateIndexState !== null ? "Update" : "Add"}
        </button>
      </div>

      {/* Tasks ki List */}
      <ul style={{ marginTop: "20px", paddingLeft: "20px" }}>
        {listTask?.map((item, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            {item}{" "}
            <button
              style={{ marginLeft: "10px", color: "red" }}
              onClick={() => deleteItem(index)}
            >
              X
            </button>
            <button
              style={{ marginLeft: "10px", color: "blue" }}
              onClick={() => updateItem(index)}
            >
              update
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
