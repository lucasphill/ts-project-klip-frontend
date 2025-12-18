import { useEffect, useState } from 'react';
import './NewTask.css';
import useTasks from '../../hooks/useTasks';
import useProjects from '../../hooks/useProjects';
import type { projectModel } from '../../types/projectsModel';
import axios from 'axios';

interface NewTaskProps {
    isOpen: boolean;
    onClose: () => void;
    onCreated?: (task: any) => void;
}

const NewTask = ({ isOpen, onClose, onCreated }: NewTaskProps) => {
    // Estado simples para gerenciar os dados do formulário
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [projectId, setProjectId] = useState<string>('');
    const [dueDate, setDueDate] = useState<string>('');
    const [isRendered, setIsRendered] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { add } = useTasks();

    // Projects
    const { list: listProjects } = useProjects();
    const [projects, setProjects] = useState<projectModel[]>([]);
    const [projectsLoading, setProjectsLoading] = useState(false);
    const [projectsError, setProjectsError] = useState<string | null>(null);
    const [otherProjectSelected, setOtherProjectSelected] = useState(false);

    useEffect(() => {
        let timer: ReturnType<typeof setTimeout> | null = null;

        if (isOpen) {
            // ABRINDO: 
            setIsRendered(true); // 1. Coloca no DOM imediatamente
            // Pequeno timeout para garantir que o CSS registre o estado inicial (opacity-0, scale-95)
            // antes de aplicar o estado final (opacity-100, scale-100).
            timer = setTimeout(() => {
                setShowModal(true); // 2. Aplica as classes de "aberto" para iniciar a transição
            }, 10);

            // Fetch projects para popular o select
            (async () => {
                setProjectsLoading(true);
                setProjectsError(null);
                try {
                    const resp = await listProjects();
                    setProjects(resp || []);
                    if (!resp || resp.length === 0) setProjectsError('nenhum projeto cadastrado');
                } catch (err) {
                    if (axios.isAxiosError(err) && err.response?.status === 404) {
                        setProjectsError('projetos nao encontrados');
                    } else {
                        setProjectsError('Erro ao buscar projetos');
                    }
                    setProjects([]);
                } finally {
                    setProjectsLoading(false);
                }
            })();

        } else if (!isOpen && showModal) {
            // FECHANDO:
            setShowModal(false); // 1. Aplica as classes de "fechado" (inicia a transição CSS)
            
            // 2. Espera a transição CSS terminar antes de remover do DOM
            timer = setTimeout(() => {
                setIsRendered(false);
                // Reseta os campos ao fechar
                setTitle('');
                setDescription('');
                setDueDate('');
                setProjectId('');
                setIsSubmitting(false);
                setProjects([]);
                setProjectsError(null);
                setOtherProjectSelected(false);
            }, TRANSITION_DURATION);
        }

        return () => {
            if (timer) clearTimeout(timer);
        };
    }, [isOpen]);

    if (!isRendered) return null;

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        const payload: any = { title };
        if (dueDate) payload.due_date = new Date(dueDate).toISOString();
        if (description) payload.custom_metadata = { description };
        if (projectId) {
            const parsed = Number(projectId);
            payload.project_id = Number.isNaN(parsed) ? projectId : parsed;
        }

        try {
            const created = await add(payload);
            console.log('Task criada:', created);
            if (onCreated) onCreated(created);
            // Fechar e resetar
            onClose();
        } catch (error) {
            console.error('Erro ao criar task:', error);
            // Aqui você pode mostrar uma notificação ao usuário
        } finally {
            setIsSubmitting(false);
        }
    };

    const TRANSITION_DURATION = 300;

    const overlayClasses = `fixed inset-0 z-50 bg-zinc-800/80 backdrop-blur-sm flex items-center justify-center transition-opacity duration-${TRANSITION_DURATION} ${
        showModal ? 'opacity-100' : 'opacity-0'}`;

    const modalBodyClasses = `bg-white p-6 md:p-8 rounded-xl shadow-2xl w-full max-w-lg mx-4 
        transform transition-all duration-${TRANSITION_DURATION} ease-out 
        ${showModal ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`;

    return (
        <div
            id="new-task-overlay"
            className={overlayClasses}
            onClick={onClose} // Fechar ao clicar no overlay
        >
            {/* 2. CORPO DO MODAL */}
            {/* O `onClick={(e) => e.stopPropagation()}` impede que o clique no modal feche-o */}
            <div
                className={`${modalBodyClasses} p-6 bg-white/70 backdrop-blur-lg rounded-xl shadow-2xl max-w-2xl w-full transform transition-all duration-300 ring-1 ring-white/50`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-start pb-4 mb-4 border-b border-white/20">
                    <h2 className="text-xl font-bold text-gray-800 leading-tight">Nova Task</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-red-500 transition-colors p-1 rounded-full"
                        aria-label="Fechar Modal"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label htmlFor="title" className="block text-xs font-semibold uppercase text-gray-600 mb-1 tracking-wider">
                                Título da Tarefa
                            </label>
                            <input
                                type="text"
                                id="title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                                className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/80 text-gray-900 placeholder-gray-500 \
                               focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-all duration-200"
                                placeholder="Definir Estratégia de Q3"
                            />
                        </div>

                        <div>
                            <label htmlFor="priority" className="block text-xs font-semibold uppercase text-gray-600 mb-1 tracking-wider">
                                Prioridade
                            </label>
                            <select
                                id="priority"
                                // value={priority}
                                // onChange={(e) => setPriority(e.target.value)}
                                className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/80 text-gray-900 \
                               focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-all duration-200 appearance-none"
                            >
                                <option value="urgent">Urgente</option>
                                <option value="high">Alta</option>
                                <option value="medium">Média</option>
                                <option value="low">Baixa</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="dueDate" className="block text-xs font-semibold uppercase text-gray-600 mb-1 tracking-wider">
                                Data de Vencimento
                            </label>
                            <input
                                type="date"
                                id="dueDate"
                                value={dueDate}
                                onChange={(e) => setDueDate(e.target.value)}
                                className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/80 text-gray-900 \
                               focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-all duration-200"
                            />
                        </div>

                        <div>
                            <label htmlFor="projectId" className="block text-xs font-semibold uppercase text-gray-600 mb-1 tracking-wider">Projeto (opcional)</label>

                            {projectsLoading ? (
                                <div className="text-sm text-gray-500">Carregando projetos...</div>
                            ) : projectsError ? (
                                <>
                                    <div className="text-sm text-gray-500 mb-2">{projectsError}</div>
                                    <input
                                        type="text"
                                        id="projectId"
                                        value={projectId}
                                        onChange={(e) => setProjectId(e.target.value)}
                                        placeholder="ID do projeto (informe manualmente)"
                                        className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/80 text-gray-900 placeholder-gray-500 \
                                           focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-all duration-200"
                                    />
                                </>
                            ) : (
                                <>
                                    <select
                                        id="projectId"
                                        value={otherProjectSelected ? '__other' : projectId}
                                        onChange={(e) => {
                                            const v = e.target.value;
                                            if (v === '__other') {
                                                setOtherProjectSelected(true);
                                                setProjectId('');
                                            } else {
                                                setOtherProjectSelected(false);
                                                setProjectId(v);
                                            }
                                        }}
                                        className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/80 text-gray-900 \
                                           focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-all duration-200 appearance-none"
                                    >
                                        <option value="">Nenhum</option>
                                        {projects.map(p => (
                                            <option key={p.id} value={p.id}>{p.name}</option>
                                        ))}
                                        <option value="__other">Outro (inserir ID)</option>
                                    </select>

                                    {otherProjectSelected && (
                                        <input
                                            type="text"
                                            id="projectIdManual"
                                            value={projectId}
                                            onChange={(e) => setProjectId(e.target.value)}
                                            placeholder="ID do projeto"
                                            className="w-full mt-2 px-3 py-2 border border-white/30 rounded-lg bg-white/80 text-gray-900 placeholder-gray-500 \
                                               focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-all duration-200"
                                        />
                                    )}
                                </>
                            )}
                        </div>
                    </div>

                    <div>
                        <label htmlFor="description" className="block text-xs font-semibold uppercase text-gray-600 mb-1 tracking-wider">
                            Descrição Detalhada
                        </label>
                        <textarea
                            id="description"
                            rows={3}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/80 text-gray-900 placeholder-gray-500 \
                           focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none resize-none transition-all duration-200"
                            placeholder="Inclua o contexto, os responsáveis e os principais entregáveis."
                        ></textarea>
                    </div>

                    <div className="flex justify-end pt-3">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`px-5 py-2.5 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/30 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-100 ${isSubmitting ? 'bg-gray-400 cursor-wait' : 'bg-cyan-600 hover:bg-cyan-700'}`}
                        >
                            {isSubmitting ? 'Adicionando...' : 'Adicionar Task'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default NewTask;
