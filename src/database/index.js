const { MongoClient } = require("mongodb");
const debug = require("debug")("app:module-database");

const { Config } = require("../config");

var connection = null;
module.exports.Database = (collection) =>
  new Promise(async (resolve, reject) => {
    try {
      if (!connection) {
        const client = new MongoClient(Config.mongoUri);
        connection = await client.connect();
        debug("Nueva conexion realizada con MongoDB Atlas");
      }
      debug("Reutilizando conexion");
      const db = connection.db(Config.mongoDbname);
      resolve(db.collection(collection));
    } catch (error) {
      reject(error);
    }
  });

//52. modulo base de datos. comienza la clase indicando que el dia de hoy haremos el archivo que nos permita conectarnos con mongo atlas por eso nos vamos a la carpeta database a trabajar don elindex de ahi, dsp va a package json y nos dice que ahi esta instalado el driver de mongodb, driver oficial de mongodb para trabajarr con nodejs, nos dice que si keremos saber mas de como trabaja el modulo podemos ir a npmjs.com a revisar la documentacion, dsp dice que nos vamos a index y a traer el paquete de mongodb pero que lo va a desestructurar porque no va a traer todo el paquete, entonces pone el const llaves rqr mongodb en las llaves como son varios paquetes solo escribe mongoclient, dsp dice que porque mongoclient, dice que recordemos el patron de cliente servidor sucede lo mismo con las bases de datos, hay servidores de bases de datos y hay clientes que pueden conectarse a esos servidores entonces nosotros vamos a escribir un cliente que nos va a ayudar a conectarnos con el servidor de mondo atlas, tambiend ice que necesitamos el paquete de debug, para poder imprimir cualquier salida por la consola recordando que al traer debug necesita un parametro string con app: database el la deja con esa palabra, dsp dice que este archivo va a exportar una conexion que nos devuelva a la base de datos, y a partir de ahi nosotros poder trabajar en cada uno de los servicios dle modulo con esa conexion, dsp dice que crea un module exports con .Database que va a recibir una funcion y pone la arrow, dsp indica que mongodb es una base de datos NO relacional o no SQL y tambien es una base de datos documental es decir no existe tal vez como haz visto en otros cursos de sql donde hay tablas y estas tablas almacenan los datos y estas estan relacionadas con otras tablas no funciona como sql es no sql no existe una relacion, lo que si existen es una coleccion de datos y estas tienen documentos es donde nosotros almacenamos nuestra informacion esta informacion en mondodb es almacenada como json , ahora porque esto, porque en la funcion dentro pondremos collection a la cual keremos acceder, o a la q keremos que se coecnten nuestros servicios , bien ahora esta funcion de database va a retornar una nueva promesa asi que o sea usare la forma implicita del return de las funciones y lo deja como new promise, recuerda que promise recibe un callback (arrow), que es una funcion y aqui se ingresa resolver y el reject, y ahora va a escribir todo el codigo que necesitaremos para conectarnos a la base de datos, dsp dice que usara un patron single no se que (me explicas) para la conexion a la db, dsp escribe try indicando que escribiremos codigo asincrono o sea vamos a resolver promesas dentro de esta funcion con await y este necesita que en la funcion en la cual se trabajara await vaya antes un async o sea antes del resolve, reject él pone async , dsp dice que porque vamos a resolver promesas? porque mongoclient va a ayudarnos de forma asincrona todas las formas en las cuales trabaja el driver de mongodb es de forma asincrona y retorna promesas, asi que tenlo bien en cuenta, dsp dice que dfebemos trabajar en las conexiones ya que si tenemos muchas el servidor se satura entonces en resumen el escribira un codigo para que solo se use 1 conexion y cada vez que queramos modificar algo solo se use 1 conexion o si es que ya hay 1 conexion entonces no crear otra y ya despues me perdi y ya no se q hizo en env index del database e index del config asi que me los debes explicar para que entienda cuando te copie el codigo de los 3 archivos, mas que nada el index de la carpeta database tienes que explicar linea por linea con lujo de detalles.
