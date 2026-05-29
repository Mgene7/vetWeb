const express = require('express');
const cookieParser = require('cookie-parser');
const ideaRoutes = require('./routes/ideaRoutes');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static('public'));

app.use('/', ideaRoutes);

app.post('/enviar', (req, res) => {
    const { nombre, apellido, email, comentario } = req.body;

    console.log("Datos recibidos:");
    console.log(nombre, apellido, email, comentario);

    res.send(`
        <h1>¡Gracias ${nombre}!</h1>
        <p>Tu mensaje fue recibido correctamente.</p>
        <a href="/">Volver</a>
    `);
});

app.post('/login', (req, res) => {
    const { usuario, clave } = req.body;

    if (usuario === 'admin' && clave === '1234') {
        res.cookie('usuarioLogueado', 'admin', {
            maxAge: 300000,
            httpOnly: true
        });

        res.send(`
            <h1>¡Login Exitoso!</h1>
            <p>Se ha guardado una cookie de seguridad.</p>
            <a href="/perfil">Ir a mi perfil</a>
        `);
    } else {
        res.status(401).send(`
            <h1>Error</h1>
            <p>Usuario o contraseña incorrectos.</p>
            <a href="/">Volver</a>
        `);
    }
});

app.get('/perfil', (req, res) => {
    const usuario = req.cookies.usuarioLogueado;

    if (usuario) {
        res.send(`
            <h1>Bienvenido a tu panel de control, ${usuario}</h1>
            <a href="/logout">Cerrar sesión</a>
        `);
    } else {
        res.status(403).send(`
            <h1>Acceso Denegado</h1>
            <p>Debes iniciar sesión primero.</p>
            <a href="/">Volver</a>
        `);
    }
});

app.get('/logout', (req, res) => {
    res.clearCookie('usuarioLogueado');

    res.send(`
        <h1>Sesión cerrada correctamente</h1>
        <a href="/">Volver al inicio</a>
    `);
});


const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en: http://localhost:${PORT}`);
    console.log("Presiona Ctrl+C para detener el servidor.");
});