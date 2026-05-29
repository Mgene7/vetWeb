const express = require('express');
const router = express.Router();

const ideaController = require('../controllers/ideaController');
const validarIdea = require('../middlewares/validarIdea');

router.post('/registrar-idea', validarIdea, ideaController.registrarIdea);

module.exports = router;