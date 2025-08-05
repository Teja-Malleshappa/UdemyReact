import { useRef, useState } from "react";
import ProjectInput from "./Generics/ProjectInput";
import Model from "./Generics/Model";

const CreateNewProject = ({ onSaveNewroject, onCancelNewProject }) => {
  const titleRef = useRef();
  const descriptionRef = useRef();
  const dueDateRef = useRef();
  const inValidRef = useRef();

  const handleProjectSave = () => {
    if (
      titleRef.current.value.trim() === "" ||
      descriptionRef.current.value.trim() === "" ||
      dueDateRef.current.value.trim() === ""
    ) {
      inValidRef.current.open();
      return;
    }

    onSaveNewroject({
      title: titleRef.current.value,
      description: descriptionRef.current.value,
      dueDate: dueDateRef.current.value,
    });
  };

  return (
    <main className="flex flex-col w-4/6 justify-center">
      <Model ref={inValidRef} buttonCaption="Okey">
        <h2 className="text-xl font-bold text-stone-700 my-4">Invalid Input</h2>
        <p className="text-stone-600 mb-4">Oops... looks like you forgot to enter a values.</p>
        <p className="text-stone-600 mb-4">
          Please make ensure to provide a valid value for every input field.
        </p>
      </Model>
      <div className="flex justify-end">
        <button
          className="text-stone-800 hover:text-stone-900 px-5 py-2"
          onClick={onCancelNewProject}
        >
          Cancel
        </button>
        <button
          onClick={handleProjectSave}
          className="bg-stone-800 text-stone-100 hover:bg-stone-900 hover:text-stone-200 px-5 py-2 rounded-md"
        >
          Save
        </button>
      </div>
      <section className="flex flex-col gap-4">
        <ProjectInput type="text" label="Title" ref={titleRef} />
        <ProjectInput isTextarea label="Description" ref={descriptionRef} />
        <ProjectInput type="date" label="Due Date" ref={dueDateRef} />
      </section>
    </main>
  );
};

export default CreateNewProject;
