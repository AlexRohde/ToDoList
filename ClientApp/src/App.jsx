import { useState } from "react";
import {
    Box,
    Button,
    Container,
    CssBaseline,
    Paper,
    Stack,
    TextField,
    Typography
} from "@mui/material";

const initialTasks = [
    { id: 1, text: "Create the Vite React client", done: true },
    { id: 2, text: "Add MUI components", done: true },
    { id: 3, text: "Connect tasks to the ASP.NET API", done: false }
];

function App() {
    const [tasks, setTasks] = useState(initialTasks);
    const [newTask, setNewTask] = useState("");

    function addTask() {
        const text = newTask.trim();
        if (!text) {
            return;
        }

        setTasks(currentTasks => currentTasks.concat({
            id: Date.now(),
            text,
            done: false
        }));
        setNewTask("");
    }

    function toggleTask(id) {
        setTasks(currentTasks =>
            currentTasks.map(task =>
                task.id === id ? { ...task, done: !task.done } : task
            )
        );
    }

    function deleteTask(id) {
        setTasks(currentTasks => currentTasks.filter(task => task.id !== id));
    }

    return (
        <>
            <Typography variant="body2" color="textSecondary">
                Grrr
            </Typography>
            <CssBaseline />
            <Box className="page-shell">
                <Container maxWidth="md">
                    <Paper className="app-shell" elevation={0}>
                        <Stack spacing={3}>
                            <Box>
                                <Typography variant="overline" className="eyebrow">
                                    React + Vite + MUI asdf
                                </Typography>
                                <Typography variant="h2" className="title">
                                    ToDoList
                                </Typography>
                                <Typography variant="body1" className="subtitle">
                                    This page is rendered by a proper Vite React app, and MUI Typography is now available.
                                </Typography>
                            </Box>

                            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                                <TextField
                                    fullWidth
                                    label="Add a task"
                                    value={newTask}
                                    onChange={event => setNewTask(event.target.value)}
                                    onKeyDown={event => {
                                        if (event.key === "Enter") {
                                            addTask();
                                        }
                                    }}
                                />
                                <Button variant="contained" size="large" onClick={addTask}>
                                    Add Task
                                </Button>
                            </Stack>

                            <Stack spacing={1.5}>
                                {tasks.map(task => (
                                    <Paper key={task.id} className="task-card" elevation={0}>
                                        <Stack
                                            direction={{ xs: "column", sm: "row" }}
                                            spacing={1.5}
                                            justifyContent="space-between"
                                            alignItems={{ xs: "stretch", sm: "center" }}
                                        >
                                            <Typography
                                                variant="body1"
                                                className={task.done ? "task-text is-done" : "task-text"}
                                            >
                                                {task.text}
                                            </Typography>
                                            <Stack direction="row" spacing={1}>
                                                <Button
                                                    variant="outlined"
                                                    onClick={() => toggleTask(task.id)}
                                                >
                                                    {task.done ? "Undo" : "Done"}
                                                </Button>
                                                <Button
                                                    variant="text"
                                                    color="error"
                                                    onClick={() => deleteTask(task.id)}
                                                >
                                                    Delete
                                                </Button>
                                            </Stack>
                                        </Stack>
                                    </Paper>
                                ))}
                            </Stack>
                        </Stack>
                    </Paper>
                </Container>
            </Box>
        </>
    );
}

export default App;
