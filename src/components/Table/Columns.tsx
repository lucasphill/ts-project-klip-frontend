// columns.js
import EditableCell from './EditableCell';
import { type ColumnDef } from '@tanstack/react-table';

export const makeColumns = (onDelete: (id: string) => Promise<void>) => {
  const columns: ColumnDef<any, any>[] = [
    // {
    //   accessorKey: 'id',
    //   header: 'ID',
    //   cell: info => info.getValue(), // Não editável, apenas exibe o valor
    //   enableSorting: false,
    //   size: 50,
    // },
    {
      accessorKey: 'name',
      header: 'Nome da Task',
      // Usa o nosso componente de edição
      cell: EditableCell,
      enableSorting: true,
      size: 300,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: info => info.getValue(), // Podemos criar um SelectCell aqui para edição de status
      size: 100,
    },
    {
      accessorKey: 'project',
      header: 'Projeto',
      cell: info => {
        const name = info.row.original.project_name;
        const value = info.getValue();
        const pid = info.row.original.project_id;
        return name ?? value ?? (pid != null ? String(pid) : '-');
      },
      size: 200,
    },
    {
      accessorKey: 'dueDate',
      header: 'Prazo',
      cell: info => {
        const value = info.getValue();
        if (!value) return '-';
        const d = new Date(value);
        try {
          return d.toLocaleDateString('pt-BR');
        } catch (e) {
          return String(value);
        }
      },
      size: 150,
    },
    {
      accessorKey: 'delete',
      header: 'Excluir',
      cell: ({ row }) => {
        const id = row.original.id;
        return (
          <button
            onClick={async (e) => {
              e.stopPropagation();
              if (!id) return;
              const confirmed = window.confirm('Confirma exclusão desta task?');
              if (!confirmed) return;
              try {
                await onDelete(id);
              } catch (err) {
                // eslint-disable-next-line no-console
                console.error('Erro ao excluir task', err);
                window.alert('Erro ao excluir task');
              }
            }}
            className="text-red-500 hover:text-red-700 text-sm"
          >
            Excluir
          </button>
        );
      },
      size: 80,
    },
  ];

  return columns;
};
