import { observable, action, runInAction, decorate } from "mobx";

export default class TasksStore {
  tasks = [];
  filters = { status: "", search: "" };

  constructor(tasksService) {
    this.tasksService = tasksService;
  }

  updateFilters({ status, search }) {
    this.filters.status = status;
    this.filters.search = search;
    this.fetchTasks();
  }

  resetTasks() {
    this.tasks = [];
  }

  async fetchTasks() {
    const result = await this.tasksService.fetchTasks(this.filters);

    if (result) {
      runInAction(() => {
        this.tasks = result.data;
      });
    }
  }

  async createTask(name, description) {
    const result = await this.tasksService.createTask(name, description);

    if (result) {
      runInAction(() => {
        this.tasks.push(result.data);
      });
    }
  }

  async deleteTask(id) {
    const idx = this.tasks.findIndex((task) => task.id === id);
    await this.tasksService.deleteTask(id);

    runInAction(() => {
      this.tasks.splice(idx, 1);
    });
  }

  async updateTaskStatus(id, status) {
    const task = this.tasks.find((task) => task.id === id);
    await this.tasksService.updateTaskStatus(id, status);

    runInAction(() => {
      if (task) task.status = status;
    });
  }
}

// MobX 5+ decorator-free binding using `decorate`
decorate(TasksStore, {
  tasks: observable,
  filters: observable,
  resetTasks: action,
  fetchTasks: action,
  createTask: action,
  deleteTask: action,
  updateTaskStatus: action,
  updateFilters: action,
});
