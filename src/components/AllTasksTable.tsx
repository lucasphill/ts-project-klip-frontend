import { useEffect, useMemo, useState } from "react";
import NewTask from "./NewTask/NewTask";
import TableLoader from "./TableLoader/TableLoader";
import Table from "./Table/Table";
import { makeColumns as makeTaskColumns } from "./Table/Columns";
import type { taskModel } from "../types/tasksModel";
import type { projectModel } from "../types/projectsModel";
import useTasks from "../hooks/useTasks";
import useProjects from "../hooks/useProjects";
import NewCustomList from "./NewCustomList/NewCustomList";

const AllTasksTable = () => {
    const [currentDateTime, setCurrentDateTime] = useState(new Date());
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);

    const [isLoadingData, setIsLoadingData] = useState(true);
    const [isVisible, setIsVisible] = useState(false);

    const [taskList, setTaskList] = useState<taskModel[]>([]);
    const [emptyMessage, setEmptyMessage] = useState<string | null>(null);

    // Columns factory state
    const noopDelete = async (id: string): Promise<void> => {};
    const [taskColumns, setTaskColumns] = useState(() => makeTaskColumns(noopDelete));

    // Projects cache to show project names
    const [projects, setProjects] = useState<projectModel[]>([]);
    const [projectsError, setProjectsError] = useState<string | null>(null);
    const { list: listProjects } = useProjects();

    useEffect(() => {
        let timer: ReturnType<typeof setTimeout> | null = null;

        const loadTasks = async () => {
            setIsLoadingData(true);
            try {
                const response: taskModel[] = await useTasks().list();
                setTaskList(response);
                setEmptyMessage(response.length === 0 ? "nenhuma task cadastrada" : null);
                console.log('Tasks fetched:', response);
            } catch (error) {
                console.error('Erro ao buscar tasks', error);
                setEmptyMessage("nenhuma task cadastrada");
                setTaskList([]);
            } finally {
                setIsLoadingData(false);
                timer = setTimeout(() => setIsVisible(true), 10);
            }

                    // Fetch projects in background (non-blocking for tasks list)
            (async () => {
                try {
                    const resp = await listProjects();
                    setProjects(resp || []);
                } catch (err) {
                    console.error('Erro ao buscar projetos', err);
                    setProjects([]);
                    setProjectsError('Erro ao buscar projetos');
                }
            })();

            // delete handler to be used by columns factory
            const deleteHandler = async (id: string) => {
                try {
                    await useTasks().deleteById(id);
                    setTaskList(prev => {
                        const next = prev.filter(t => String(t.id) !== String(id));
                        if (next.length === 0) setEmptyMessage('nenhuma task cadastrada');
                        return next;
                    });
                } catch (err) {
                    console.error('Erro ao excluir task', err);
                    window.alert('Erro ao excluir task');
                }
            };

            setTaskColumns(() => makeTaskColumns(deleteHandler));
        };

        loadTasks();

        return () => {
            if (timer) {
                clearTimeout(timer);
            }
        };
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

    const tableData = useMemo(
        () =>
            taskList.map((task) => {
                const proj = projects.find(p => String(p.id) === String(task.project_id));
                return {
                    ...task,
                    name: task.title,
                    status: '-',
                    dueDate: task.due_date || null,
                    project: proj ? proj.name : (task.project_id ?? null),
                    project_name: proj ? proj.name : null,
                };
            }),
        [taskList, projects]
    );

    if (isLoadingData) {
        return <TableLoader />;
    }

  return (
    <>
        <NewTask 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
            onCreated={(created) => {
                // atualiza a lista local sem refazer fetch completo
                setTaskList(prev => [created, ...prev]);
                setEmptyMessage(null);
            }}
        />
        <NewCustomList
            isOpen={isCustomModalOpen}
            onClose={() => setIsCustomModalOpen(false)}
        />
        <section className={`bg-zinc-900/70 backdrop-blur-lg md:rounded-2xl pb-6 shadow-lg/30 transition-opacity duration-150 ease-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}> 
            <div className="sm:flex sm:items-center sm:justify-between py-4 px-8">
                <div className="sm:text-left">
                    <h2 className="text-lg font-medium text-gray-800 dark:text-white">Todas as tasks</h2>
                    <h4 className="text-xs">{formattedDate}</h4>
                </div>

                <div className="flex justify-center sm:block sm:items-center">
                    <div className="flex">
                        <button 
                            onClick={() => setIsCustomModalOpen(true)} 
                            className="
                                flex items-center justify-center 
                                px-5 py-2 text-sm tracking-wide text-white 
                                transition-colors duration-200 
                                bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-vlue-700
                                
                                border border-cyan-600 
                                rounded-l-lg
                            "
                        >
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fillRule="evenodd" clipRule="evenodd" d="M3 5.5H17V6.5H3V5.5ZM3 13.5H17V14.5H3V13.5ZM3 9.5H17V10.5H3V9.5Z" fill="currentColor"/>
                            </svg>
                            <span className="ml-2">Adicionar campo personalizado</span>
                        </button>
                        <button 
                            onClick={() => setIsModalOpen(true)} 
                            className="
                                flex items-center justify-center 
                                px-5 py-2 text-sm tracking-wide text-white 
                                transition-colors duration-200 
                                bg-cyan-600 hover:bg-cyan-700 dark:bg-cyan-600 dark:hover:bg-cyan-700
                                
                                border border-r-0 border-cyan-600 
                                rounded-r-lg
                            "
                        >
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="4" y="9" width="12" height="2" fill="currentColor"/>
                                <rect x="9" y="4" width="2" height="12" fill="currentColor"/>
                            </svg>
                            <span className="ml-2">Nova Task</span>
                        </button>
                    </div>
                </div>
            </div>
            {emptyMessage ? (
                <div className="px-8 py-6 text-sm text-gray-400">{emptyMessage}</div>
            ) : (
                <Table data={tableData} columns={taskColumns} />
            )}
        </section>
    </>
  )
}

export default AllTasksTable;