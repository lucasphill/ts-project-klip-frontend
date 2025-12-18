import React, { useState, useEffect } from 'react';
import { X, Save, Plus, Edit2, Trash2, CheckCircle, Clock, AlertCircle } from 'lucide-react';
 // --- Componente TaskDrawer (O Modal Lateral) ---
const TaskDrawer = ({ isOpen, onClose, onSave, taskInitialData }) => {
  // Estado do formulário
  const [formData, setFormData] = useState({
    id: null,
    title: '',
    description: '',
    status: 'pending',
    priority: 'medium',
    dueDate: ''
  });

  // Atualiza o formulário quando abre ou quando os dados iniciais mudam
  useEffect(() => {
    if (isOpen) {
      if (taskInitialData) {
        setFormData({ ...taskInitialData });
      } else {
        // Reset para nova tarefa
        setFormData({
          id: Date.now(), // ID temporário para novas tarefas
          title: '',
          description: '',
          status: 'pending',
          priority: 'medium',
          dueDate: new Date().toISOString().split('T')[0]
        });
      }
    }
  }, [taskInitialData, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  // Se não estiver aberto, não renderizamos a estrutura externa para evitar problemas de z-index invisíveis,
  // mas mantemos o DOM montado para animações se necessário (aqui controlamos via classes CSS)
  
  return (
    <div 
      className={`fixed inset-0 z-50 overflow-hidden ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
      role="dialog" 
      aria-modal="true"
    >
      <div className="absolute inset-0 overflow-hidden">
        
        {/* Backdrop (Fundo escuro) */}
        <div 
          className={`absolute inset-0 bg-gray-900/75 backdrop-blur-sm transition-opacity duration-500 ease-in-out ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`} 
          onClick={onClose}
          aria-hidden="true"
        ></div>

        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
          
          {/* Painel Deslizante */}
          {/* w-screen max-w-md no mobile, w-[45vw] no desktop para ser "pouco menos da metade" */}
          <div 
            className={`pointer-events-auto w-screen max-w-md md:max-w-[45vw] transform transition duration-500 ease-in-out sm:duration-500 ${
              isOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            <form onSubmit={handleSubmit} className="flex h-full flex-col bg-white shadow-2xl">
              
              {/* Cabeçalho do Drawer */}
              <div className="bg-indigo-600 px-4 py-6 sm:px-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold leading-6 text-white">
                    {taskInitialData ? 'Editar Tarefa' : 'Nova Tarefa'}
                  </h2>
                  <div className="ml-3 flex h-7 items-center">
                    <button
                      type="button"
                      className="relative rounded-md text-indigo-200 hover:text-white focus:outline-none focus:ring-2 focus:ring-white"
                      onClick={onClose}
                    >
                      <span className="sr-only">Fechar</span>
                      <X size={24} />
                    </button>
                  </div>
                </div>
                <div className="mt-1">
                  <p className="text-sm text-indigo-100">
                    {taskInitialData 
                      ? 'Altere os detalhes da tarefa e salve as mudanças.' 
                      : 'Preencha as informações para criar um novo item.'}
                  </p>
                </div>
              </div>

              {/* Corpo do Formulário (Scrollável) */}
              <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 bg-gray-50">
                <div className="space-y-6">
                  
                  {/* Título */}
                  <div>
                    <label htmlFor="title" className="block text-sm font-medium leading-6 text-gray-900">
                      Título
                    </label>
                    <div className="mt-2">
                      <input
                        type="text"
                        name="title"
                        id="title"
                        required
                        className="block w-full rounded-md border-0 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-3"
                        placeholder="Ex: Finalizar relatório financeiro"
                        value={formData.title}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* Descrição */}
                  <div>
                    <label htmlFor="description" className="block text-sm font-medium leading-6 text-gray-900">
                      Descrição Detalhada
                    </label>
                    <div className="mt-2">
                      <textarea
                        id="description"
                        name="description"
                        rows={6}
                        className="block w-full rounded-md border-0 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-3"
                        placeholder="Descreva o que precisa ser feito..."
                        value={formData.description}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Status */}
                    <div>
                      <label htmlFor="status" className="block text-sm font-medium leading-6 text-gray-900">
                        Status
                      </label>
                      <select
                        id="status"
                        name="status"
                        className="mt-2 block w-full rounded-md border-0 py-2 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6"
                        value={formData.status}
                        onChange={handleChange}
                      >
                        <option value="pending">Pendente</option>
                        <option value="in_progress">Em Andamento</option>
                        <option value="completed">Concluída</option>
                      </select>
                    </div>

                    {/* Prioridade */}
                    <div>
                      <label htmlFor="priority" className="block text-sm font-medium leading-6 text-gray-900">
                        Prioridade
                      </label>
                      <select
                        id="priority"
                        name="priority"
                        className="mt-2 block w-full rounded-md border-0 py-2 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6"
                        value={formData.priority}
                        onChange={handleChange}
                      >
                        <option value="low">Baixa</option>
                        <option value="medium">Média</option>
                        <option value="high">Alta</option>
                      </select>
                    </div>
                  </div>
                  
                  {/* Data de Vencimento */}
                   <div>
                    <label htmlFor="dueDate" className="block text-sm font-medium leading-6 text-gray-900">
                      Data de Vencimento
                    </label>
                    <div className="mt-2">
                      <input
                        type="date"
                        name="dueDate"
                        id="dueDate"
                        className="block w-full rounded-md border-0 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-3"
                        value={formData.dueDate}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                </div>
              </div>

              {/* Rodapé com Ações */}
              <div className="flex flex-shrink-0 justify-end px-4 py-4 sm:px-6 border-t border-gray-200 bg-white">
                <button
                  type="button"
                  className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition-colors"
                  onClick={onClose}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="ml-4 inline-flex justify-center items-center gap-2 rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-colors"
                >
                  <Save size={16} />
                  Salvar
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Componente Principal (App) ---
export default function App() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  
  // Dados simulados iniciais
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Desenhar protótipo da Homepage',
      description: 'Criar wireframes de baixa fidelidade para a nova home do site institucional.',
      status: 'completed',
      priority: 'high',
      dueDate: '2023-10-25'
    },
    {
      id: 2,
      title: 'Integrar API de Pagamentos',
      description: 'Conectar o checkout com o Stripe e testar transações em sandbox.',
      status: 'in_progress',
      priority: 'high',
      dueDate: '2023-11-05'
    },
    {
      id: 3,
      title: 'Atualizar documentação',
      description: 'Revisar o README e adicionar instruções de deploy.',
      status: 'pending',
      priority: 'low',
      dueDate: '2023-11-10'
    }
  ]);

  const handleOpenNew = () => {
    setEditingTask(null);
    setIsDrawerOpen(true);
  };

  const handleOpenEdit = (task) => {
    setEditingTask(task);
    setIsDrawerOpen(true);
  };

  const handleSaveTask = (taskData) => {
    if (editingTask) {
      // Editar existente
      setTasks(tasks.map(t => t.id === taskData.id ? taskData : t));
    } else {
      // Criar nova
      setTasks([...tasks, { ...taskData, id: Date.now() }]);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza que deseja excluir esta tarefa?')) {
      setTasks(tasks.filter(t => t.id !== id));
    }
  };

  // Helpers visuais
  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-700 ring-green-600/20';
      case 'in_progress': return 'bg-blue-100 text-blue-700 ring-blue-700/10';
      default: return 'bg-gray-100 text-gray-600 ring-gray-500/10';
    }
  };
  
  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed': return <CheckCircle size={16} />;
      case 'in_progress': return <Clock size={16} />;
      default: return <AlertCircle size={16} />;
    }
  };

  const getPriorityBadge = (priority) => {
    switch(priority) {
      case 'high': return <span className="inline-flex items-center rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/10">Alta</span>;
      case 'medium': return <span className="inline-flex items-center rounded-md bg-yellow-50 px-2 py-1 text-xs font-medium text-yellow-800 ring-1 ring-inset ring-yellow-600/20">Média</span>;
      default: return <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">Baixa</span>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8 font-sans">
      <div className="mx-auto max-w-5xl">
        
        {/* Header da Página */}
        <div className="md:flex md:items-center md:justify-between mb-8">
          <div className="min-w-0 flex-1">
            <h2 className="text-3xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
              Quadro de Tarefas
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Gerencie seus projetos e acompanhe o progresso da equipe.
            </p>
          </div>
          <div className="mt-4 flex md:ml-4 md:mt-0">
            <button
              type="button"
              onClick={handleOpenNew}
              className="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all"
            >
              <Plus className="-ml-0.5 mr-1.5 h-5 w-5" aria-hidden="true" />
              Nova Tarefa
            </button>
          </div>
        </div>

        {/* Lista de Tarefas */}
        <div className="bg-white shadow-sm ring-1 ring-gray-900/5 sm:rounded-xl overflow-hidden">
          <ul role="list" className="divide-y divide-gray-100">
            {tasks.length === 0 ? (
              <li className="p-12 text-center text-gray-500">
                Nenhuma tarefa encontrada. Clique em "Nova Tarefa" para começar.
              </li>
            ) : (
              tasks.map((task) => (
                <li key={task.id} className="relative flex justify-between gap-x-6 px-4 py-5 hover:bg-gray-50 sm:px-6 transition-colors group">
                  <div className="flex min-w-0 gap-x-4">
                    <div className="min-w-0 flex-auto">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold leading-6 text-gray-900">
                          {task.title}
                        </p>
                        {getPriorityBadge(task.priority)}
                      </div>
                      <p className="mt-1 flex text-xs leading-5 text-gray-500 truncate">
                        {task.description}
                      </p>
                      <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                        <span>Vence em: {task.dueDate || 'Sem data'}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex shrink-0 items-center gap-x-4">
                    <div className={`hidden sm:flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${getStatusColor(task.status)}`}>
                      {getStatusIcon(task.status)}
                      <span className="capitalize">{task.status === 'in_progress' ? 'Em andamento' : (task.status === 'pending' ? 'Pendente' : 'Concluída')}</span>
                    </div>
                    
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleOpenEdit(task)}
                        className="rounded bg-white px-2 py-1 text-xs font-semibold text-indigo-600 shadow-sm ring-1 ring-inset ring-indigo-200 hover:bg-indigo-50"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button 
                        onClick={() => handleDelete(task.id)}
                        className="rounded bg-white px-2 py-1 text-xs font-semibold text-red-600 shadow-sm ring-1 ring-inset ring-red-200 hover:bg-red-50"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>

      {/* Renderizamos o Drawer aqui, ele é fixo na tela */}
      <TaskDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        onSave={handleSaveTask}
        taskInitialData={editingTask}
      />
    </div>
  );
}