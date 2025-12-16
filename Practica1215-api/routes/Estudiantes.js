var express = require('express');
var router = express.Router();

const {getEstudiantes} = require("../controllers/Estudiantes");

router.get("/listaEstudiantes", getEstudiantes);

module.exports = router;