import path from "path";
import fs from "fs/promises";
import { nanoid } from "nanoid";

const tasksPath = path.resolve("db", "tasks.json");

const updateTasks = async (tasks) => {
  await fs.writeFile(tasksPath, JSON.stringify(tasks, null, 2));
};

const listTasks = async () => {
  const list = await fs.readFile(tasksPath);
  return JSON.parse(list);
};

const getTaskById = async (id) => {
  const list = await listTasks();
  const taskById = list.find((item) => item.id === id);
  return taskById || null;
};

const addTask = async (data) => {
  const list = await listTasks();
  const newTask = createTask(data);
  list.push(newTask);
  await updateTasks(list);
  return newTask;
};

// const task = {
//   title: "Налаштувати репозиторій",
//   description: "Створити репо, додати .gitignore і README",
//   priority: "high",
//   status: "done",
// };
// console.log(await addTask({ title: "Налаштувати репозиторій" }));

const updateTask = async (id, data) => {
  const list = await listTasks();
  const index = list.findIndex((item) => item.id === id);
  if (index === -1) return null;
  const changedTask = { ...list[index], ...data };
  list.push(changedTask);
  await updateTasks(list);
  return changedTask;
};

const removeTask = async (id) => {
  const list = await listTasks();
  const index = list.findIndex((item) => item.id === id);
  if (index === -1) return null;
  const deleteItem = list[index];
  list.splice(index);
  await updateTasks(list);
  return deleteItem;
};

function createTask(data) {
  return {
    priority: "medium",
    id: nanoid(),
    status: "todo",
    dueDate: null,
    createAt: new Date().toDateString(),
    ...data,
  };
}
