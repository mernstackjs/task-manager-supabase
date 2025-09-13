import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { useApp } from "../context/app_context";

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectTodo, setSelectTodo] = useState({});
  const { user } = useApp();
  const getTasks = async () => {
    const { data } = await supabase.from("tasks").select();

    setTasks(data);
  };

  useEffect(() => {
    getTasks();
  }, []);

  const handleNewTask = async () => {
    if (!title || !desc) return alert("must fill all fields");
    const { data } = await supabase
      .from("tasks")
      .insert([
        {
          title,
          desc,
          user_id: user.id,
        },
      ])
      .select();

    setTasks((prev) => [...prev, ...data]);
    setTitle("");
    setDesc("");
  };

  const onDelete = async (taskId) => {
    await supabase.from("tasks").delete().eq("id", taskId).select();

    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  };
  const onEdit = async (taskId) => {
    setIsEditMode(true);
    const task = tasks.find((t) => t.id === taskId);
    setTitle(task.title);
    setDesc(task.desc);
    setSelectTodo(task);
  };
  const handleSaveTask = async () => {
    const { data, error } = await supabase
      .from("tasks")
      .update({ title, desc })
      .eq("id", selectTodo.id)
      .select();

    if (error) {
      console.error("Failed to update task:", error);
      return;
    }

    setTasks((prev) =>
      prev.map((task) =>
        task.id === selectTodo.id ? { ...task, ...data[0] } : task
      )
    );

    setTitle("");
    setDesc("");
    setIsEditMode(false);
  };

  return (
    <div>
      <div className="my-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border rounded-md w-full p-2"
          type="text"
          placeholder="Title"
        />
        <textarea
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="border rounded-md w-full p-2 my-2 h-32"
          placeholder="Desc"
        />

        {!isEditMode ? (
          <button
            onClick={handleNewTask}
            className="bg-blue-600 text-white rounded-md p-2"
            type="submit"
          >
            Add New
          </button>
        ) : (
          <button
            onClick={handleSaveTask}
            className="bg-blue-600 text-white rounded-md p-2"
            type="submit"
          >
            Save
          </button>
        )}
      </div>
      <div className="grid grid-cols-2 space-x-2 space-y-2 md:grid-cols-3 ">
        {tasks?.map((task) => (
          <div className="border p-3 rounded-md " key={task.id}>
            <h1 className="text-lg font-bold">{task.title}</h1>
            <h1 className="text-sm italic font-extralight">{task.desc}</h1>
            <div className="mt-2 flex space-x-2">
              <button
                onClick={() => onDelete(task.id)}
                className="bg-red-800 w-full text-white p-2 rounded-md"
              >
                Delete
              </button>
              <button
                onClick={() => onEdit(task.id)}
                className="bg-slate-900 w-full text-white p-2 rounded-md"
              >
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
