import React from 'react';
import './Table.css';

const Table = ({ titulo, colunas, dados, getId }) => {
    return (
        <div>
            <div className='title'>
                <p>{titulo}</p>
            </div>
            <table>
                <thead>
                    <tr>
                        {colunas.map((coluna, index) => (
                            <th key={index} >
                                {coluna.label}
                            </th>
                        ))}
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {dados.map((linha, index) => (
                        <tr key={index}>
                            {colunas.map((coluna, i) => (
                                <td key={i}>
                                    {linha[coluna.campo]}
                                </td>
                            ))}
                            <td>
                                <button className="botao-acao" onClick={() => getId(linha.id)}>
                                    Abrir
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Table;