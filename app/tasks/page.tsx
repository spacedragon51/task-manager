"use client";
import { useRouter } from "next/navigation";
import React, { FormEvent, useEffect, useRef, useState } from "react";
export interface Task {
  _id: string;
  title: string;
  description: string;
  status: string;
  duedate: string;
}
export const TasksPage = () => {
  const router = useRouter();
  const formRef = useRef<HTMLDivElement>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [addTask, setAddTask] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [status, setStatus] = useState("");
  const [date, setDate] = useState("");
  useEffect(() => {
    fetch("http://localhost:5000/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, []);
  useEffect(() => {
    if (addTask) {
      setTimeout(() => {
        formRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    }
  }, [addTask]);
  const handleNavigate = () => router.push("/Dashboard1");
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const taskPayload = {
    title,
    description: desc,
    status,
    duedate: date,
  };
  if (editId) {
    const res = await fetch(`http://localhost:5000/tasks/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(taskPayload),
    });
    const updatedTask = await res.json();
    setTasks(prev =>
      prev.map(task =>
        task._id === updatedTask._id ? updatedTask : task
      )
    );
  } else {
    const res = await fetch("http://localhost:5000/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(taskPayload),
    });

    const newTask = await res.json();
    setTasks(prev => [...prev, newTask]);
  }
  setAddTask(false);
  setEditId(null);
  setTitle("");
  setDesc("");
  setStatus("");
  setDate("");
};
  const handleDelete = (id: string) => {
    fetch(`http://localhost:5000/tasks/${id}`, { method: "DELETE" })
      .then(() => {
        setTasks(prev => prev.filter(task => task._id !== id));
      });
  };
  const handleComplete = async (id: string) => {
    const res = await fetch(`http://localhost:5000/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "Completed" }),
    });
    const updated = await res.json();
    setTasks(prev =>
      prev.map(t => (t._id === updated._id ? updated : t))
    );
  };
  const handleEdit = (task: Task) => {
    setEditId(String(task._id));
    setAddTask(true);
    setTitle(task.title);
    setDesc(task.description);
    setDate(task.duedate);
    setStatus(task.status);
  };
  return (
    <div className="min-h-screen bg-transparent">
      <div className="max-w-7xl mx-auto bg-transparent bg-white/10 backdrop-blur-md rounded-lg shadow-sm p-8">
        <h1 className="text-3xl font-bold text-slate-100 mb-8">Tasks</h1>
        <section className="space-y-6">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="flex justify-between items-center bg-white/10 backdrop-blur-md rounded-lg shadow-md p-6 border-l-4"
              style={{
                borderColor:
                  task.status === "Completed"
                    ? "green"
                    : task.status === "In Progress"
                      ? "yellow"
                      : "red",
              }}
            >
              <div>
                <h2 className="text-xl font-semibold text-white">
                  {task.title}
                </h2>
                <p className="text-amber-400 font-semibold">
                  {task.description}
                </p>
                <p className="text-yellow-100">{task.duedate}</p>
              </div>
              <section className="flex space-x-4">
                <span
                  className={`px-4 py-3 text-sm rounded-full ${task.status === "Completed"
                    ? "bg-green-100 text-green-600"
                    : task.status === "In Progress"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-red-100 text-red-600"
                    }`}
                >
                  {task.status}
                </span>
                <button
                  className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                  onClick={() => handleEdit(task)}
                >
                  Edit
                </button>
                {task.status !== "Completed" && (
                  <button
                    className="bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700 text-white"
                    onClick={() => handleComplete(task._id)}
                  >
                    Mark Completed
                  </button>
                )}
                <button
                  className="px-4 py-2 text-gray-800 bg-gray-200 rounded-lg hover:bg-gray-300"
                  onClick={() => handleDelete(task._id)}
                >
                  Delete
                </button>
              </section>
            </div>
          ))}
        </section>
      </div>
      <button
        className="bg-gray-600 text-white w-24 h-10 rounded-lg mt-6 mx-4 hover:bg-gray-400"
        onClick={handleNavigate}
      >
        Back
      </button>
      <button
        className="bg-gray-600 text-white w-24 h-10 rounded-lg mt-6 hover:bg-gray-400"
        onClick={() => {
          setAddTask(true);
          setEditId(null);
        }}
      >
        + Add Task
      </button>
      {/* Add / Edit Form */}
      {addTask && (
        <section
          ref={formRef}
          className="mx-auto bg-white/10 backdrop-blur-md rounded-lg shadow-sm text-center mt-12 w-120 flex justify-center p-8 text-cyan-50"
        >
          <form onSubmit={handleSubmit} className="w-full max-w-md">
            <button className="relative left-45 border 2px solid rounded-4xl w-8 text-2xl h-8 text-center hover:delay-150 duration-300 ease-in-out hover:-translate-y-1 cursor-pointer" onClick={() => setAddTask(false)}>X</button>
            <h2 className="text-2xl font-bold mb-4">
              {editId ? "Edit Task" : "Add New Task"}
            </h2>

            <label className="text-xl">Title</label>
            <input
              type="text"
              className="border-2 rounded-lg h-10 w-full mb-3 text-black px-2"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <label className="text-xl">Description</label>
            <input
              type="text"
              className="border-2 rounded-lg h-10 w-full mb-3 text-black px-2"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              required
            />
            <label className="text-xl">Status</label>
            <div className="flex justify-center gap-5 my-3">
              {["Completed", "In Progress", "Pending"].map((st) => (
                <label key={st}>
                  <input
                    type="radio"
                    name="status"
                    value={st}
                    checked={status === st}
                    onChange={(e) => setStatus(e.target.value)}
                  />
                  {st}
                </label>
              ))}
            </div>
            <label className="text-xl">Due Date</label>
            <input
              type="text"
              className="border-2 rounded-lg h-10 w-full text-black px-2"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
            <button
              type="submit"
              className="mt-5 bg-green-600 text-white rounded-lg px-6 py-2 hover:bg-green-500"
            >
              {editId ? "Update" : "Submit"}
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
export default TasksPage;