import { useEffect, useState } from 'react';
import './NewCustomList.css';
import useCustomList from '../../hooks/useCustomList';

interface NewCustomListProps {
    isOpen: boolean;
    onClose: () => void;
    onCreated?: (customList: any) => void;
}

const NewCustomList = ({ isOpen, onClose, onCreated }: NewCustomListProps) => {
    // Estado simples para gerenciar os dados do formulário
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [isRendered, setIsRendered] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { add: addCustomList } = useCustomList();

    const [items, setItems] = useState<Array<{ id?: number | null; label: string; color?: string }>>([]);

    const addItem = () => setItems(prev => [...prev, { id: null, label: '', color: '' }]);
    const removeItem = (index: number) => setItems(prev => prev.filter((_, i) => i !== index));
    const updateItem = (index: number, field: 'id' | 'label' | 'color', value: string) => {
        setItems(prev => prev.map((it, i) => i === index ? { ...it, [field]: field === 'id' ? (value === '' ? null : Number(value)) : value } : it));
    };

    useEffect(() => {
        if (isOpen) {
            // ABRINDO: 
            setIsRendered(true); // 1. Coloca no DOM imediatamente
            // Pequeno timeout para garantir que o CSS registre o estado inicial (opacity-0, scale-95)
            // antes de aplicar o estado final (opacity-100, scale-100).
            setTimeout(() => {
                setShowModal(true); // 2. Aplica as classes de "aberto" para iniciar a transição
            }, 10);
        } else if (!isOpen && showModal) {
            // FECHANDO:
            setShowModal(false); // 1. Aplica as classes de "fechado" (inicia a transição CSS)
            
            // 2. Espera a transição CSS terminar antes de remover do DOM
            const timer = setTimeout(() => {
                setIsRendered(false);
                // Reseta os campos ao fechar
                setTitle('');
                setDescription('');
            }, TRANSITION_DURATION);

            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!isRendered) return null;

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const itens = items
                .filter(it => it.label && String(it.label).trim() !== '')
                .map(it => ({ ...(it.id != null ? { id: Number(it.id) } : {}), label: it.label, color: it.color }));

            const created = await addCustomList({ title, options_json: { itens } });
            console.log('Campo personalizado criado:', created);
            if (onCreated) onCreated(created);
            onClose();
        } catch (error) {
            console.error('Erro ao criar campo personalizado:', error);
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
                    <h2 className="text-xl font-bold text-gray-800 leading-tight">Novo Campo Personalizado</h2>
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
                                Nome do Campo
                            </label>
                            <input
                                type="text"
                                id="title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                                className="w-full px-3 py-2 border border-white/30 rounded-lg bg-white/80 text-gray-900 placeholder-gray-500 \
                               focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-all duration-200"
                                placeholder="Nome do campo (ex: prioridade)"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-xs font-semibold uppercase text-gray-600 mb-2 tracking-wider">Opções (itens)</label>

                            {items.length === 0 && (
                                <div className="text-sm text-gray-500 mb-2">Nenhuma opção adicionada</div>
                            )}

                            {items.map((it, idx) => (
                                <div key={idx} className="flex gap-2 items-center mb-2">
                                    <input
                                        type="number"
                                        value={it.id ?? ''}
                                        onChange={(e) => updateItem(idx, 'id', e.target.value)}
                                        placeholder="id"
                                        className="w-20 px-2 py-1 border border-white/30 rounded-lg bg-white/80 text-gray-900"
                                    />
                                    <input
                                        type="text"
                                        value={it.label}
                                        onChange={(e) => updateItem(idx, 'label', e.target.value)}
                                        placeholder="label"
                                        className="flex-1 px-3 py-1 border border-white/30 rounded-lg bg-white/80 text-gray-900"
                                    />
                                    <input
                                        type="color"
                                        value={it.color || '#000000'}
                                        onChange={(e) => updateItem(idx, 'color', e.target.value)}
                                        aria-label="cor da opção"
                                    />
                                    <button type="button" onClick={() => removeItem(idx)} className="text-red-500 hover:text-red-700">Remover</button>
                                </div>
                            ))}

                            <div className="mt-2">
                                <button type="button" onClick={addItem} className="px-3 py-2 bg-blue-500 text-white rounded-lg">Adicionar Opção</button>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end pt-3">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`px-5 py-2.5 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/30 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-100 ${isSubmitting ? 'bg-gray-400 cursor-wait' : 'bg-cyan-600 hover:bg-blue-700'}`}
                        >
                            {isSubmitting ? 'Adicionando...' : 'Adicionar Campo'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default NewCustomList;
