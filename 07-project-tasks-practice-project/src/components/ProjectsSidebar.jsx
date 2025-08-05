import Button from "./Generics/Button";

const ProjectsSidebar = ({ onAddNewProject, projects, onSelectProject }) => {
  return (
    <aside className="w-1/3 bg-stone-900 text-stone-50 md:w-72 px-8 py-16 rounded-r-xl h-screen mt-8">
      <h2 className="mb-8 font-bold uppercase md:text-xl text-stone-200 ">
        Your Projects
      </h2>
      <Button onClick={onAddNewProject}>+ Add Project</Button>
      <ul className="mt-8">
        {projects?.map(({ projectId, title }) => (
          <li key={projectId}>
            <button
              className="w-full text-left px-2 py-1 rounded-sm my-1 text-stone-400 hover:text-stone-200 hover:bg-stone-800"
              onClick={() => onSelectProject(projectId)}
            >
              {title}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
};
export default ProjectsSidebar;
