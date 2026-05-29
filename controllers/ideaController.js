const ideaService = require('../services/ideaService');

exports.registrarIdea = (req, res) => {
    const { nombre, departamento, idea } = req.body;

    ideaService.guardarIdea(nombre, departamento, idea);

    res.cookie('tokenSesion', 'ST-777', {
        maxAge: 600000,
        httpOnly: true
    });

    res.send(`
        <h1>¡Excelente trabajo, ${nombre}!</h1>
        <p>Tu idea para ${departamento} ha sido capturada.</p>
        <a href="/">Volver</a>
    `);
};