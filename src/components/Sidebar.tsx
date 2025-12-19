import { useEffect, useState } from "react";
import NewTask from "./NewTask/NewTask";
import NewProject from "./NewProject/NewProject";
import { Link } from 'react-router-dom';
import type { projectModel } from "../types/projectsModel";
import useProjects from "../hooks/useProjects";

const Sidebar = () => {
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
    const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
    const [projectList, setProjectList] = useState<projectModel[]>([]);
    const [emptyMessage, setEmptyMessage] = useState<string | null>(null);

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const response: projectModel[] = await useProjects().list();
            setProjectList(response);
            setEmptyMessage(response.length === 0 ? "nenhum projeto cadastrado" : null);
            console.log('Projects fetched:', response);
        } catch (error) {
            console.error('Erro ao buscar projetos', error);
        }
    };

    const [deletingProjectId, setDeletingProjectId] = useState<number | null>(null);
    const { deleteById } = useProjects();

    const handleDeleteProject = async (projectId: number | string) => {
        const ok = window.confirm('Deseja realmente excluir este projeto? Essa ação não pode ser desfeita.');
        if (!ok) return;
        try {
            setDeletingProjectId(Number(projectId));
            await deleteById(String(projectId));
            await fetchProjects();
        } catch (error) {
            console.error('Erro ao excluir projeto', error);
        } finally {
            setDeletingProjectId(null);
        }
    };

  return (
    <>
    <NewTask 
        isOpen={isTaskModalOpen} 
        onClose={() => setIsTaskModalOpen(false)} 
    />
    <NewProject 
        isOpen={isProjectModalOpen} 
        onClose={() => setIsProjectModalOpen(false)} 
        onCreated={() => fetchProjects()} 
    />
        <aside className="flex flex-col w-full h-screen px-5 py-6 overflow-y-auto rounded-2xl bg-zinc-900/70 backdrop-blur-md shadow-lg/30 hidden md:block">
            {/* <a href="#">
                <img className="w-auto h-7" src="https://merakiui.com/images/logo.svg" alt="">
            </a> */}

            <div className="flex flex-col justify-between flex-1">
                <div className="flex items-center justify-between">
                    <h2 className="text-base font-semibold text-gray-800 dark:text-white">Tasks</h2>

                    <button onClick={() => setIsTaskModalOpen(true)} className="p-0.5 hover:bg-gray-100 duration-200 transition-colors text-gray-500 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 border rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                    </button>
                </div>
                <nav className="mt-2 -mx-3 space-y-2 ">
                    <Link 
                        to="/" 
                        className="flex items-center px-3 py-2 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
                    >
                        <svg className="w-5 h-6 text-gray-600 dark:text-gray-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                            <path strokeLinecap="round" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" d="M8 8v1h4V8m4 7H4a1 1 0 0 1-1-1V5h14v9a1 1 0 0 1-1 1ZM2 1h16a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1Z"></path>
                        </svg>

                        <span className="mx-2 text-sm font-medium">
                            Todas as tasks
                        </span>
                    </Link>

                    {/* <a className="flex items-center px-3 py-2 text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700" href="#">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="w-5 h-5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
                        </svg>

                        <span className="mx-2 text-sm font-medium">Todos os projetos</span>
                    </a> */}
                </nav>

                <div>
                    <div className="flex items-center justify-between pt-6">
                        <h2 className="text-base font-semibold text-gray-800 dark:text-white">Projetos</h2>

                        <button onClick={() => setIsProjectModalOpen(true)} className="p-0.5 hover:bg-gray-100 duration-200 transition-colors text-gray-500 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 border rounded-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                            </svg>
                        </button>
                    </div>

                    <nav className="mt-4 -mx-3 space-y-3 ">
                        {emptyMessage ? (
                            <div className="px-3 py-2 text-xs text-gray-500 dark:text-gray-400">{emptyMessage}</div>
                        ) : (
                            projectList.map((project) => (
                                <div
                                    key={project.id}
                                    className="flex items-center justify-between w-full px-3 py-2 text-xs font-medium text-gray-600 transition-colors duration-300 transform rounded-lg dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-200 hover:text-gray-700"
                                >
                                    <Link to={`/projetos/${project.id}`} className="flex items-center gap-x-2">
                                        <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
                                        <span>{project.name}</span>
                                    </Link>

                                    <button
                                        onClick={(e) => { e.stopPropagation(); e.preventDefault(); handleDeleteProject(project.id); }}
                                        className="p-0.5 hover:bg-gray-100 duration-200 transition-colors text-gray-500 rounded-lg"
                                        aria-label="Excluir projeto"
                                        disabled={deletingProjectId === project.id}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9l-.75 8.25A1.5 1.5 0 0112 18.75H9.75a1.5 1.5 0 01-1.5-1.5L7.5 9M6 6.75h12M9 6.75V5.25A1.5 1.5 0 0110.5 3.75h3A1.5 1.5 0 0115 5.25v1.5" />
                                        </svg>
                                    </button>
                                </div>
                            ))
                        )}
                    </nav>
                </div>
            </div>
        </aside>
    </>
  )
}

export default Sidebar;