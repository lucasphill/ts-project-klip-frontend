// TasksTable.tsx
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { useReactTable, getCoreRowModel, flexRender, type ColumnDef } from '@tanstack/react-table';

type UpdateFn<T> = (rowIndex: number, columnId: string, value: unknown) => void;

interface TableProps<T extends object> {
  data?: T[];
  columns: ColumnDef<T, unknown>[];
  onUpdate?: UpdateFn<T>;
}

function Table<T extends object>({ data: externalData = [], columns, onUpdate }: TableProps<T>) {
  const [data, setData] = useState<T[]>(externalData);
  const dataMemo = useMemo(() => data, [data]);

  useEffect(() => {
    setData(externalData || []);
  }, [externalData]);

  const internalUpdate: UpdateFn<T> = useCallback((rowIndex, columnId, value) => {
    setData(oldData =>
      oldData.map((row, index) => {
        if (index === rowIndex) {
          return {
            ...row,
            [columnId]: value,
          } as T;
        }
        return row;
      })
    );
    // TODO: enviar atualização para a API (PUT/PATCH)
    console.log(`Dados atualizados para a linha ${rowIndex}, coluna ${columnId}: ${value}`);
  }, []);

  const table = useReactTable<T>({
    data: dataMemo,
    columns,
    getCoreRowModel: getCoreRowModel(),
    meta: {
      updateData: onUpdate ?? internalUpdate,
    },
  });

  return (
    <div className="shadow-lg rounded-lg overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-cyan-50 dark:bg-cyan-700/20">
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th
                  key={header.id}
                  colSpan={header.colSpan}
                  style={{ width: header.getSize() }}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {table.getRowModel().rows.map(row => (
            <tr key={row.id} className="hover:bg-cyan-50 dark:hover:bg-cyan-700/10" onClick={() => console.log('row click', row.id)}>
              {row.getVisibleCells().map(cell => (
                <td key={cell.id} className="px-6 py-2 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;