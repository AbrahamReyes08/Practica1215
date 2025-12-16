const {Estudiantes} = require("../models")

const getEstudiantes = async (req, res) => {
    try {
        const estudiantes = await Estudiantes.findAll()
        res.json(estudiantes)
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

module.exports = {
    getEstudiantes
}