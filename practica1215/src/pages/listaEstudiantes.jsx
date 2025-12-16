import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { message } from 'antd';

const ListaEstudiantes = () => {

    const [estudiantes, setEstudiantes] = useState([])

    const handleGetEstudiantes = async () => {
        try {
            const response = await axios.get("http://localhost:3000/estudiantes/listaEstudiantes")
            const data = await response.data
            setEstudiantes(data)
            message.success("Estudiantes obtenidos correctamente")
        } catch (error) {
            message.error("Error al obtener los estudiantes")
        }
    }

    useEffect(() => {
        handleGetEstudiantes()
    }, [])

    return (
        <div>
            <h1>Lista de estudiantes</h1>
            {estudiantes.map(estudiante => (
                <div key={estudiante.id}>
                    <h2>{estudiante.nombre}</h2>
                    <p>{estudiante.correo}</p>
                    <p>{estudiante.numeroCuenta}</p>
                </div>
            ))}
        </div>
    )
}

export default ListaEstudiantes;