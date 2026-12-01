// BOTONES PARA MOSTRAR Y OCULTAR DETALLES DE LOS SERVICIOS

const botones = document.querySelectorAll('.btn-detalles');

botones.forEach(boton => {
    boton.addEventListener('click', function() {
        const detalles = boton.nextElementSibling;

        if (detalles.style.display === 'none' || detalles.style.display === '') {
            detalles.style.display = 'block';
            boton.textContent = 'Ver menos';

        } else {
            detalles.style.display = 'none';
            boton.textContent = 'Ver mas';
        }
    });
});

// VINCULACION CON API DE FAKESTORE. Me va a traer toda la info alli subida

const API_URL = 'https://fakestoreapi.com/products';

// CREACION DE ARRAY VACIO PARA QUE SE GUARDEN LOS PRODUCTOS DE LA API.
let productosGlobales = [];


// INCORPORACION DE LOS PRODUCTOS EN EL ARRAY. Con fetch le pido a la api los datos
fetch(API_URL)
    // Con esta linea cambio el formato de la informacion para que JS pueda leerlo.
    .then(response => response.json())
    // Aca le digo que los datos que traiga de la api los voy a llamar "data" y los meta en el array que se cree previamente llamado productosGlobales
    .then(data => {
        productosGlobales = data;
        //Aca le pido con la funcion dibujarProductos que muestre los productos con la informacion que esta el la API
        dibujarProductos(productosGlobales);
    })
    // Aca separo el flujo, si es correcto, que siga todo ok y si hay un error
    .catch(error => {
        // que se muestre en consola ese mensaje (esto no se muestra de cara al usuario. Solamente en consola)
        console.error('Error al cargar los productos:', error);
        // con innerHTML le digo que me agregue en el HTML el mensaje "No se pudieron cargar los productos" en el lugar donde esta la section "productos"
        document.getElementById('productos').innerHTML =
            '<p>No se pudieron cargar los productos.</p>';
    });


// GENERACION DE LAS TARJETAS
// Con esto creo creo una funcion "crearCardProducto" y se lo vinculo a la informacion que contiene "producto" (esto se sabe leyendo la documentacion de lsa API)
function crearCardProducto(producto) {
    // Se crea la constante "titulo" la cual Acorta el titulo a 20 caracteres maximo. En el caso de llegar a 21 lo reemplaza por "..."
    const titulo = producto.title.substring(0, 20) + '...';


    // Armado de la tarjeta y asignacion de la caalse. Toma imagen y titulo de la API. y muestra categoria del producto. Despues se muestra el precio y con toFixed hace que solamente se muestren 2 decimales. Por ultimo se agregar 2 botones "ver" y "agregar al carrito". En ambos se guarda el id del producto en el boton.
    return  `
     
        <article class="producto-card">

            <img src="${producto.image}" alt="${producto.title}">

            <span>${producto.category}</span>

            <h3>${titulo}</h3>

            <p class="precio">$${producto.price.toFixed(2)}</p>

            <button class="btn-ver" data-id="${producto.id}">
                Ver descripción
            </button>

            <button class="btn-agregar" data-id="${producto.id}">
                Agregar al carrito
            </button>

        </article>
    `;
}


// MOSTRAR LOS PRODUCTOS EN EL HTML
// Se crea la funcion dibujar productos
function dibujarProductos(productos) {
    // Se guarda dentro de la constante "contenedor" la bsuqueda del ID productod 
    const contenedor = document.getElementById('productos');

    contenedor.innerHTML = productos
    // con esto se transforma la lista de productos en una lista de tarjetas
        .map(producto => crearCardProducto(producto))
        // con esto unimos cada una de las tarjetas para mostrarlas todas juntas
        .join('');
    // JS detecta el click en el boton. Esta funcion se detalla en el proximo punto
    adjuntarEventos();
}


// ASIGNACION DE EVENTOS A LOS BOTOTNES
// Se crea la funcion adjuntareventos
function adjuntarEventos() {
    // Recorre todos los elementos del array productosGlobales que se creo al principio
    productosGlobales.forEach(producto => {
        //Crea la constante btn-agregar que tenga data-id igual al elemento que se esta recorriendi   
        const botonAgregar = document.querySelector(
            `.btn-agregar[data-id="${producto.id}"]`
        );
        // Hace lo mismo pero con el botonVer,
        const botonVer = document.querySelector(
            `.btn-ver[data-id="${producto.id}"]`
        );
         // Cuando alguien hace click en este botón, ejecuta la función agregarAlCarrito y le pasa el producto que se esta recorriendo   
        botonAgregar.addEventListener('click', () => {
            agregarAlCarrito(producto);
        });
        // Igual que la accion anterior, pero en vez de agregarse al carrtio se muestra por medio de un alert la decrpicion del producto
        botonVer.addEventListener('click', () => {
            alert(producto.description);
        });

    });
}


// AGREGAR PRODUCROS EN EL CARRITO
// Se crea la funcion agregarAlCarrito (como producto individual)
function agregarAlCarrito(producto) {
    // Convierte la informacion en JSON para que JS lo pueda leer
    let carrito = JSON.parse(
        // Permite guaradar la informacion del carrito en el navegador (localStorage). Si se cierra la pagina no se pierde la info ya que esta guardada internamente
        localStorage.getItem('carritoDeCompras')
    ) || [];
    // Con esto se busca la posicion de un producto dentro del array
    const indiceExistente = carrito.findIndex(
        // y se compara con un producto que ya se encuentra dentro del carrito
        item => item.id === producto.id
    );
    // En el caso que lo encuentre., arroja en consola -1. 
    if (indiceExistente !== -1) {
        // Si se recibe el dato -1 (es decir que se encontro), en vez de 1 te va a agegar 2
        carrito[indiceExistente].cantidad++;
    //Si no lo encuentra    
    } else {
        //Agrega el objeto hacia el final del array con los datos del produto: id, title, price e image    
        carrito.push({
            id: producto.id,
            title: producto.title,
            price: producto.price,
            image: producto.image,
            cantidad: 1
        });

    }

// GUARDADO DE CARRITO ACTUALIZADO
    localStorage.setItem(
        'carritoDeCompras',
        JSON.stringify(carrito)
    );

    alert('Producto agregado al carrito');
}



