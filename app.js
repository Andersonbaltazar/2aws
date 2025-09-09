const express = require('express');
const path = require('path');
const app = express();
const port = 9000;

// Middleware para servir archivos estáticos (el frontend)
app.use(express.static(path.join(__dirname, 'public')));

// Middleware para parsear JSON
app.use(express.json());

// Array para almacenar los alumnos (base de datos temporal)
let alumnos = [];
let nextId = 1;

// Endpoint para registrar un nuevo alumno (POST)
app.post('/alumnos', (req, res) => {
  const { nombre, apellido, dni, carrera } = req.body;
  if (!nombre || !apellido || !dni || !carrera) {
    return res.status(400).send('Faltan datos del alumno.');
  }
  const nuevoAlumno = {
    id: nextId++,
    nombre,
    apellido,
    dni,
    carrera
  };
  alumnos.push(nuevoAlumno);
  res.status(201).json(nuevoAlumno);
});

// Endpoint para listar todos los alumnos (GET)
app.get('/alumnos', (req, res) => {
  res.status(200).json(alumnos);
});

// Iniciar el servidor
app.listen(port, () => {
  console.log(`Aplicación de alumnos corriendo en http://localhost:${port}`);
});