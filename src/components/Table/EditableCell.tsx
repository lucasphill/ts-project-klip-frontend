// EditableCell.jsx
import React, { useState, useEffect } from 'react';

const EditableCell = ({ getValue, row, column, table }) => {
  // O valor inicial da célula
  const initialValue = getValue();
  const [value, setValue] = useState(initialValue);
  const [isEditing, setIsEditing] = useState(false);

  // Função passada do componente TasksTable para atualizar o estado global dos dados
  const updateData = table.options.meta?.updateData;
  const rowIndex = row.index;
  const columnId = column.id;

  // Atualiza o estado local 'value' se o valor externo mudar (ex: re-fetch de dados)
  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  // Função para salvar a alteração
  const onBlur = () => {
    setIsEditing(false);
    // Só chama a função de atualização se o valor realmente mudou
    if (value !== initialValue) {
      updateData(rowIndex, columnId, value);
    }
  };

  const handleCellClick = (event) => {
    // ESSENCIAL: Impede que o evento suba para o <tr>
    event.stopPropagation();
    // O doubleClick para entrar em edição ainda funcionará
  };

  // Lógica de renderização condicional
  return (
    <div 
      className="p-1 min-h-[30px] w-full cursor-pointer hover:bg-gray-100/50 dark:hover:bg-gray-700/50"
      onDoubleClick={() => setIsEditing(true)}
      onClick={handleCellClick}
    >
      {isEditing ? (
        <input
          value={value}
          onChange={e => setValue(e.target.value)}
          onBlur={onBlur} // Salva e sai do modo de edição ao perder o foco
          autoFocus
          // Classes Tailwind para o input
          className="w-full border-b border-blue-500 bg-transparent focus:outline-none text-center"
          // Opcional: permite usar a tecla Enter para salvar
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.target.blur(); // Perde o foco e dispara o onBlur
            }
          }}
        />
      ) : (
        <span className="truncate">
          {value}
        </span>
      )}
    </div>
  );
};

export default EditableCell;