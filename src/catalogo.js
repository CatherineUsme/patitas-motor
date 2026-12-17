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
console.log("Total servicios: ", contarServicios(catalogo));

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
console.log("\n=== CATÁLOGO DE SERVICIOS ===");
listarCatalogo(catalogo , 0);

function profundidad(categoria){
    let maxSub = 0;
    for (const sub of categoria.subcategorias){
        const p = profundidad(sub);
        if (p>maxSub) maxSub = p;
    }
    return 1 + maxSub;
    
}
console.log("\nProfundidad del catálogo:", profundidad(catalogo));