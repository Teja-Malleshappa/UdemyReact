import { useState } from "react";
import NoProjectSelected from "./components/NoProjectSelected";
import ProjectsSidebar from "./components/ProjectsSidebar";
import CreateNewProject from "./components/CreateNewProject";
import Selectedproject from "./components/SelectedProject";

function App() {
  const [projectState, setProjectState] = useState({
    selectedProjectId: undefined,
    projects: [],
  });

  const handleAddNewProject = () => {
    setProjectState((prevState) => ({ ...prevState, selectedProjectId: null }));
  };

  const handleSaveNewProject = (projectData) => {
    setProjectState((prevState) => ({
      ...prevState,
      selectedProjectId: undefined,
      projects: [
        ...prevState.projects,
        { projectId: Math.random(), ...projectData },
      ],
    }));
  };

  const handleCancelNewProject = () => {
    setProjectState((prevState) => ({
      ...prevState,
      selectedProjectId: undefined,
    }));
  };

  const handleSelectProject = (projectId) => {
    setProjectState((prevState) => ({
      ...prevState,
      selectedProjectId: projectId,
    }));
  };

  const handleDeleteProject = () => {
    setProjectState((prevState) => ({
      ...prevState,
      selectedProjectId: undefined,
      projects: prevState.projects.filter(
        (project) => project.projectId !== projectState.selectedProjectId
      ),
    }));
  };

  const handleAddTask = (task) => {
    setProjectState((prevState) => ({
      ...prevState,
      projects: prevState.projects.map((project) =>
        project.projectId === projectState.selectedProjectId
          ? { ...project, tasks: [...(project.tasks || []), task] }
          : project
      ),
    }));
  };

  const handleClearTask = (taskId) => {
    setProjectState(prevState => ({
      ...prevState,
      projects: prevState.projects.map(project => project.projectId === projectState.selectedProjectId ? {
        ...project,
        tasks: project.tasks.filter(task => task.taskId !== taskId)
      }:project)
    }))
  }

  const selectedProjectId = projectState.projects.find(
    (project) => project.projectId === projectState.selectedProjectId
  );

  let content = (
    <Selectedproject
      {...selectedProjectId}
      onDeleteProject={handleDeleteProject}
      onAddTask={handleAddTask}
      onClearTask={handleClearTask}
    />
  );

  if (projectState.selectedProjectId === null) {
    content = (
      <CreateNewProject
        onSaveNewroject={handleSaveNewProject}
        onCancelNewProject={handleCancelNewProject}
      />
    );
  }

  if (projectState.selectedProjectId === undefined) {
    content = <NoProjectSelected onAddNewProject={handleAddNewProject} />;
  }

  return (
    <main className="flex gap-8 w-full">
      <ProjectsSidebar
        onAddNewProject={handleAddNewProject}
        projects={projectState.projects}
        onSelectProject={handleSelectProject}
      />
      <main className="w-full flex justify-center items-center">{content}</main>
    </main>
  );
}

export default App;
