import { Component } from "react";
import Task from "./Task"

export default class TaskList extends Component {
  state = {
    tasks: [],
    taskText: "",
  };

  handleAddTask = () => {
    if (this.state.taskText.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: this.state.taskText,
    };

    this.setState((prevState) => ({
      tasks: [...prevState.tasks, newTask],
      taskText: "", // Очищаємо поле вводу після додавання
    }));
  };

  handleRemoveTask = (idToRemove) => {
    this.setState((prevState) => ({
      tasks: prevState.tasks.filter((task) => task.id !== idToRemove),
    }));
  };

  handleInputChange = (event) => {
    this.setState({ taskText: event.target.value });
  };

  render = () => (
    <section className="p-4 sm:p-8 bg-gray-100 dark:bg-gray-800 rounded-lg shadow-lg max-w-lg mx-auto mt-10 select-none">
      <h1 className="text-3xl font-bold text-center text-gray-900 dark:text-gray-100 mb-6">
        Task List 📝
      </h1>

      <ul className="space-y-3 mb-6">
        {this.state.tasks.map((task) => (
          <Task
            key={task.id}
            id={task.id}
            text={task.text}
            onRemove={() => this.handleRemoveTask(task.id)}
          />
        ))}
      </ul>

      <div className="tasklist__add flex flex-col md:flex-row gap-3">
        <h2 className="sr-only">Додати справу</h2>
        <input
          type="text"
          value={this.state.taskText}
          onChange={this.handleInputChange}
          placeholder="Type your new task! 🎯"
          className="flex-grow p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-100"
        />
        <button
          className="cursor-pointer px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
          onClick={this.handleAddTask}
        >
          Add ✏️
        </button>
      </div>
    </section>
  );
}
