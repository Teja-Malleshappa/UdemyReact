import NewTask from "./Generics/NewTask";

const Tasks = ({ tasks, onAddTask, onClearTask }) => {
  const handleClear = (taskId) => {
    onClearTask(taskId);
  };
  return (
    <section>
      <h2 className="text-2xl font-bold text-stone-700 mb-4">Tasks</h2>
      <NewTask onAddTask={onAddTask} />

      {!tasks && (
        <p className="text-stone-600 mt-10">
          This Project does not have any tasks yet.
        </p>
      )}
      {tasks && tasks?.length > 0 && (
        <ul className="p-4 mt-8 rounded-md bg-stone-100">
          {tasks.map(({ text, taskId }) => (
            <li className="flex justify-between my-4" key={taskId}>
              <span>{text}</span>
              <button
                className="text-stone-700 hover:text-red-500"
                onClick={() => handleClear(taskId)}
              >
                clear
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default Tasks;
