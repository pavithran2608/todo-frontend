import { useEffect, useState } from "react";


export default function Todo({ todo, index }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [editId, setEditId] = useState(-1);

  //edit
   const [editTitle, setEditTitle] = useState("");
   const [editDescription, setEditDescription] = useState("");
  const apiurl = "http://localhost:8000";

  const handleSubmit = () => {
    setError("");
    // Handle form submission
    if (title.trim() !== "" && description.trim() !== "") {
      fetch(apiurl + "/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ title, description })
      })
        .then(res => {
          if (res.ok) {
            // Assuming the backend returns the new todo with _id
            res.json().then(newTodo => setTodos([...todos, newTodo]));
            setTitle("");
            setDescription("");
            setSuccessMessage("Item added successfully!");
            setTimeout(() => {
              setSuccessMessage("");
            }, 3000);
          } else {
            setError("Failed to add todo item");
          }
        }).catch(err => {
          setError("Failed to add todo item: " + err.message);
        });
    }
  };
  
  useEffect(()=>{
    getTodos();
  },[])

  const getTodos = () => {  
    fetch(apiurl + "/todos")
      .then(res => res.json())
      .then(data => setTodos(data))
  };

  const handleUpdate = () => {
    if (editTitle.trim() !== "" && editDescription.trim() !== "") {
      fetch(apiurl + "/todos/" + editId, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ title: editTitle, description: editDescription })
      })
        .then(res => {
          if (res.ok) {
            setTodos(todos.map(t => t._id === editId ? { ...t, title: editTitle, description: editDescription } : t));
            setEditId(-1);
            setEditTitle("");
            setEditDescription("");
            setSuccessMessage("Item updated successfully!");
            setTimeout(() => {
              setSuccessMessage("");
            }, 3000);
          } else {
            setError("Failed to update todo item");
          }
        }).catch(err => {
          setError("Failed to update todo item: " + err.message);
        });
    }
  };

  const handleDelete = (id) => {
    fetch(apiurl + "/todos/" + id, {
      method: "DELETE"
    })
      .then(res => {
        if (res.ok) {
          setTodos(todos.filter(t => t._id !== id));
          setSuccessMessage("Item deleted successfully!");
          setTimeout(() => {
            setSuccessMessage("");
          }, 3000);
        } else {
          setError("Failed to delete todo item");
        }
      }).catch(err => {
        setError("Failed to delete todo item: " + err.message);
      });
  };


  return <>
    <div className="row p-3 my-3 px-4 border border-dark rounded bg-success text-white">
      <h1>Todo Project</h1>
    </div>

    <div className="row">
      <h3>Add Task</h3>
      {successMessage && <p className="text-success">{successMessage}</p>}
      <div className="form-group d-flex gap-3">
        <input type="text" className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
        <input type="text" className="form-control" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
        <button className="btn btn-primary" onClick={handleSubmit}>Add</button>
      </div>

      {error && <p className="text-danger">{error}</p>}
    
    </div>

    <div className="row mt-4">
      <h3>Tasks</h3>
      
      <ul className="list-group">
        {todos.map((todo, index) => (
          <li key={todo._id} className="list-group-item bg-light text-dark d-flex justify-content-between align-items-center my-2 py-2 px-3 border border-dark rounded">
            <div className="d-flex flex-column gap-1">
              {
                editId == todo._id ? (
                <div>
                  <input type="text" className="form-control" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} placeholder="Title" />
                  <input type="text" className="form-control" value={editDescription} onChange={(e) => setEditDescription(e.target.value)} placeholder="Description" />
                </div>
              ) : (
                <>
                  <span className="fw-bold">{todo.title}</span>
                  <span>{todo.description}</span>
                </>
              )}
            </div>

            <div className="d-flex gap-2">
              {editId === todo._id ? (
                <button className="btn btn-success" onClick={handleUpdate}>Update</button>
              ) : (
                <button className="btn btn-warning" onClick={() => { setEditId(todo._id); setEditTitle(todo.title); setEditDescription(todo.description); }}>Edit</button>
              )}
              <button className="btn btn-danger" onClick={() => handleDelete(todo._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>

    </div>
  
  </>;
}