import { useRef } from "react";

const NewTask = ({ onAddTask }) => {
  const taskRef = useRef();

  const handleAddTaskClick = () => {
    onAddTask({ taskId: Math.random(), text: taskRef.current.value });
    taskRef.current.value = "";
  };

  return (
    <div className="flex items-center gap-4">
      <input className="w-64 px-2 py-1 rounded-sm bg-stone-200" ref={taskRef} />
      <button
        className="text-stone-700 hover:text-stone-950"
        onClick={handleAddTaskClick}
      >
        Add Task
      </button>
    </div>
  );
};

export default NewTask;
