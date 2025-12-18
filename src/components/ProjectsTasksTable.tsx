import { useEffect, useState } from "react";
import NewProject from "./NewProject/NewProject";
import TableLoader from "./TableLoader/TableLoader";

interface Project {
    id: number;
    title: string;
    status: string;
}

const ProjectProjectsTable = () => {
    const [currentDateTime, setCurrentDateTime] = useState(new Date());
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [projects, setProjects] = useState<Project[]>([]);
    const [isLoadingData, setIsLoadingData] = useState(true);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const fetchProjects = async () => {
            setIsLoadingData(true);
            try {
                // const response = await fetch('/api/projects/project-id');
                // const data = await response.json();
                
                // Simulação de delay de rede
                await new Promise(resolve => setTimeout(resolve, 1500)); 
                
                const mockData = [
                    { id: 1, title: 'Tarefa A', status: 'pendente' },
                    { id: 2, title: 'Tarefa B', status: 'concluída' },
                ];
                
                setProjects(mockData);

                const timer = setTimeout(() => {
                    setIsVisible(true);
                }, 10);

                return () => {
                    clearTimeout(timer);
                };
            } catch (error) {
                console.error("Erro ao buscar tarefas:", error);
                setProjects([]);
            } finally {
                setIsLoadingData(false);
            }
        };

        fetchProjects();
    }, []);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentDateTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formattedDate = currentDateTime.toLocaleDateString('pt-BR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    if (isLoadingData) {
        return <TableLoader />;
    }

  return (
    <>
        <NewProject 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
        />
        <section className={`bg-zinc-800/80 backdrop-blur-lg md:rounded-2xl pb-6 shadow-lg/30 transition-opacity duration-150 ease-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}> 
            <div className="sm:flex sm:items-center sm:justify-between py-4 px-8">
                <div className="sm:text-left">
                    <h2 className="text-lg font-medium text-gray-800 dark:text-white">Projeto 1</h2>
                    <h4 className="text-xs">{formattedDate}</h4>
                </div>

                <div className="flex justify-center sm:block sm:items-center gap-4">
                    <button onClick={() => setIsModalOpen(true)} className="mt-2 sm:mt-auto flex items-center justify-center w-1/2 px-5 py-2 text-sm tracking-wide text-white transition-colors duration-200 bg-blue-500 rounded-2xl sm:w-auto gap-x-2 hover:bg-red-600 dark:hover:bg-cyan-700 dark:bg-cyan-600">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="4" y="9" width="12" height="2" fill="currentColor"/>
                            <rect x="9" y="4" width="2" height="12" fill="currentColor"/>
                        </svg>
                        <span>Nova Project</span>
                    </button>
                </div>
            </div>
            <div className="flex flex-col">
                <div className="overflow-x-auto">
                    <div className="inline-block w-full">
                        <div className="overflow-hidden">
                            <table className="min-w-full">
                                <thead className="bg-zinc-800/80">
                                    <tr>
                                        <th scope="col" className="py-3.5 px-4 text-sm font-normal text-left rtl:text-right text-gray-500 dark:text-zinc-400">
                                            Title
                                        </th>

                                        <th scope="col" className="px-12 py-3.5 text-sm font-normal text-left rtl:text-right text-gray-500 dark:text-zinc-400">
                                            Project
                                        </th>

                                        <th scope="col" className="px-4 py-3.5 text-sm font-normal text-left rtl:text-right text-gray-500 dark:text-zinc-400">
                                            About
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-gray-200 dark:divide-gray-700 bg-zinc-800/30">
                                    <tr>
                                        <td className="px-4 py-4 text-sm font-medium whitespace-nowrap">
                                            <div>
                                                title
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 text-sm font-medium whitespace-nowrap">
                                            <div>
                                                Project
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 text-sm font-medium whitespace-nowrap">
                                            <div>
                                                About
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}

export default ProjectProjectsTable;