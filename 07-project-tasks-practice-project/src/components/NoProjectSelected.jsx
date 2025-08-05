import No_Project_Logo from "../assets/no-projects.png";
import Button from "./Generics/Button";

const NoProjectSelected = ({onAddNewProject}) => {
  return (
    <main className="flex flex-col justify-center mx-auto items-center gap-5 w-4/6">
      <img src={No_Project_Logo} className="size-16" />
      <h2 className="text-2xl text-stone-600 font-bold">No Project Selected</h2>
      <p className="text-stone-400">
        Select a project or get started with new one
      </p>
      <Button onClick={onAddNewProject}>Create new project</Button>
    </main>
  );
};

export default NoProjectSelected;
