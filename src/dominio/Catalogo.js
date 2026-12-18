const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 }
            ],
            subcategorias: [
                {
                nombre: "Especializada",
                servicios: [
                    { nombre: "Dermatología", precio: 110000 },
                    { nombre: "Cardiología", precio: 130000 }
                ],
                subcategorias: [
                    {
                    nombre: "Oftalmología",
                    servicios: [
                        { nombre: "Revisión de retina", precio: 140000 }
                    ],
                    subcategorias: []
                    }
                ]
                }
            ]
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 }
                    ],
                    subcategorias: []
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [
                        { nombre: "Con anestesia", precio: 150000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 }
            ],
            subcategorias: []
        }
    ]
};

function contarServicios(categoria){
    let total = categoria.servicios.length;
    for (const sub of categoria.subcategorias) {
        total += contarServicios(sub);
    }
    return total;
} 

//Prueba
//console.log("Total servicios: ", contarServicios(catalogo));

function listarCatalogo(categoria, nivel){
    const sangria = "  ".repeat(nivel);
    console.log(`${sangria}- ${categoria.nombre}`);
    for (const s of categoria.servicios) {
        console.log(`${"  ".repeat(nivel + 1)}* ${s.nombre} ($${s.precio.toLocaleString("es-CO")})`);
    }
    for (const sub of categoria.subcategorias) {
        listarCatalogo(sub, nivel + 1);
    }
}

//Prueba
//console.log("\n=== CATÁLOGO DE SERVICIOS ===");
//listarCatalogo(catalogo , 0);

function profundidad(categoria){
    let maxSub = 0;
    for (const sub of categoria.subcategorias){
        const p = profundidad(sub);
        if (p>maxSub) maxSub = p;
    }
    return 1 + maxSub;
    
}
//console.log("\nProfundidad del catálogo:", profundidad(catalogo));

function buscarServicio(categoria, nombre){
    for (const s of categoria.servicios){
        if (s.nombre === nombre){
            return s;
        }
    }
    for (const sub of categoria.subcategorias){
        const encontrado = buscarServicio(sub, nombre);
        if (encontrado !== null) return encontrado;
    }
    return null; 
}

//console.log(buscarServicio(catalogo, "Gata"));

function rutaDeServicio(categoria, nombre){
    for (const s of categoria.servicios){
        if (s.nombre === nombre){
            return [categoria.nombre , s.nombre];
        }
    }
    for (const sub of categoria.subcategorias){
        const rutaSub = rutaDeServicio(sub, nombre);
        if (rutaSub !== null) return [categoria.nombre, ...rutaSub];
    }
    return null; 
}
//console.log("\nla ruta del servicio es", rutaDeServicio(catalogo, "Gata"));

//funcion auxiliar Suma recursiva
function sumarPrecios(categoria){
    let total = 0;
    for (const s of categoria.servicios){
        total += s.precio
    }
    for (const sub of categoria.subcategorias){
        total += sumarPrecios(sub);
    }
    return total 
}

function precioPaquete(categoria){
    const total = sumarPrecios (categoria);
    return total*0.9  //descuento

}
//console.log("\nEl paquete de citugias queda en ", precioPaquete(catalogo.subcategorias[1]));

function serviciosEnRango(categoria, min, max){
    const resultado =[];
    for (const s of categoria.servicios){
        if (s.precio >= min &&  s.precio<=max ){
            resultado.push(s);
        }
    }
    for (const sub of categoria.subcategorias){
        const enSub = serviciosEnRango(sub, min, max);
        resultado.push(... enSub) //desempaca los elementos por si se encontraron mas de dos para que no quede un arreglo dentro de otro arreglo
    }
    return resultado;

}

//console.log(serviciosEnRango(catalogo, 80000, 150000));

module.exports = {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
};