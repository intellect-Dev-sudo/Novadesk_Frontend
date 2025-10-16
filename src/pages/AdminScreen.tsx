import React, { useState } from "react";
import "../css/Admin.css";

interface Task {
    id: number;
    assignee: string;
    title: string;
}

export const AdminScreen = () => {
    const [assignee, setAssignee] = useState("manager");
    const [title, setTitle] = useState("");
    const [tasks, setTasks] = useState<Task[]>([]);

    const handleAddTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title) return;

        const newTask: Task = {
            id: Date.now(),
            assignee,
            title,
        };

        setTasks((prev) => [...prev, newTask]);
        setTitle("");
    };

    return (
        <div className="admin-screen">
            <div className="admin-logo">
                <h1>Admin Dashboard</h1>
            </div>

            <div className="task-form">
                <form onSubmit={handleAddTask} className="task-form-flex">
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter task title"
                        className="task-title-input"
                    />

                    <select
                        value={assignee}
                        onChange={(e) => setAssignee(e.target.value)}
                        className="task-assignee-select"
                    >
                        <option value="manager">Manager</option>
                        <option value="employee">Employee</option>
                    </select>

                    <button type="submit" className="task-submit-button">
                        Assign Task
                    </button>
                </form>
            </div>

            <div className="task-list">
                <h2>Assigned Tasks</h2>
                {tasks.length === 0 ? (
                    <p>No tasks assigned yet.</p>
                ) : (
                    <ul>
                        {tasks.map((task) => (
                            <li key={task.id} className="task-item">
                                <span className="task-assignee">{task.assignee}</span>
                                <span className="task-title">{task.title}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};
