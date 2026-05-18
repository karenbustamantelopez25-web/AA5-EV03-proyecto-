// IMPORTAR LIBRERÍAS
const express = require("express");
const cors = require("cors");

// CREAR SERVIDOR
const app = express();

// CONFIGURACIÓN
app.use(cors());
app.use(express.json());

// BASE DE DATOS TEMPORAL
let usuarios = [
  {
    usuario: "daniela",
    password: "12345"
  }
];
 
// BASE DE DATOS LIBROS

let libros = [

  {
    id: 1,
    nombre: "Don Quijote",
    precio: 18500
  },

  {
    id: 2,
    nombre: "Mi Psicóloga Me Dijo",
    precio: 28000
  },

  {
    id: 3,
    nombre: "Amor fati",
    precio: 32000
  },

  {
    id: 4,
    nombre: "El principito",
    precio: 28000

  },

  {
    id: 5,
    nombre: "Habitos Atomicos",
    precio: 35000

  },

  {
    id: 6,
    nombre: "El poder del ahora",
    precio: 25000
  },

  {
    id: 7,
    nombre: "carpe Diem",
    precio: 35000
  },
 
  {
    id: 8,
    nombre: "momento mori",
    precio: 35000
  },

  {
    id: 9,
    nombre: "cien años de soledad",
    precio: 28000
  }
]; 

// BASE DE DATOS COMPRAS


let compras = [];

// REGISTRAR COMPRA

app.post("/compras", (req, res) => {

  const compra = req.body;

  compras.push(compra);

  res.json({
    mensaje: "✅ Compra registrada correctamente"
  });

});

// REGISTRO


app.post("/registro", (req, res) => {

  // OBTENER DATOS
  const { usuario, password } = req.body;

  // VALIDAR CAMPOS
  if (!usuario || !password) {

    return res.status(400).json({
      mensaje: "Todos los campos son obligatorios"
    });
  }

  // VALIDAR SI EXISTE
  const existe = usuarios.find(
    (u) => u.usuario === usuario
  );

  if (existe) {

    return res.status(400).json({
      mensaje: "El usuario ya existe"
    });
  }

  // GUARDAR USUARIO
  usuarios.push({
    usuario,
    password
  });

  // RESPUESTA
  res.json({
    mensaje: "✅ Usuario registrado correctamente"
  });
});

// ==============================
// LOGIN
// ==============================

app.post("/login", (req, res) => {

  // OBTENER DATOS
  const { usuario, password } = req.body;

  // VALIDAR USUARIO
  const usuarioValido = usuarios.find(
    (u) =>
      u.usuario === usuario &&
      u.password === password
  );

  // RESPUESTA CORRECTA
  if (usuarioValido) {

    res.json({
      mensaje: "✅ Autenticación satisfactoria"
    });

  } else {

    // RESPUESTA ERROR
    res.status(401).json({
      mensaje: "❌ Error en la autenticación"
    });
  }
});


// OBTENER LIBROS

app.get("/libros", (req, res) => {

  res.json(libros);

});

// PUERTO
app.listen(3001, () => {

  console.log(
    "Servidor ejecutándose en puerto 3001"
  );
});