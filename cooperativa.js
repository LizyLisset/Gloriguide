const categories = [
[" BEBIDAS Y LICUADOS",[
["Agua de Sabor 1L",30,2,"Agua fresca de sabor, ideal para acompañar tus alimentos."],
["Agua de Sabor Medio Litro",20,2,"Agua fresca preparada para disfrutar durante el día."],
["Agua Natural 1L",20,1,"Agua natural para mantenerte hidratado."],
["Licuado",30,3,"Delicioso licuado preparado al momento."],
["Cafe americano",15,2,"Café americano caliente, perfecto para comenzar el día."],
["Capuccino",25,3,"Café capuccino con una deliciosa espuma de leche."]
]],

[" CHILAQUILES Y TORTAS DE CHILAQUILES",[
["Chilaquiles Sencillos",35,6,"Crujientes totopos bañados en salsa, preparados al momento."],
["Chilaquiles con Pollo",45,7,"Chilaquiles con salsa y pollo, ideales para desayunar."],
["Chilaquiles con Extra",50,7,"Chilaquiles con ingredientes extra para disfrutar más.(más pollo, queso, crema, etc)"],
["Tortas de chilaquiles POLLO",40,6,"Torta rellena de chilaquiles y pollo."],
["Torta chilaquiles con Extra",50,7,"Torta de chilaquiles con ingredientes adicionales(más pollo, queso, crema, etc)."]
]],

[" SNACKS Y FRUTA",[
["Coctel de fruta",35,4,"Mezcla de frutas frescas, perfecta para un antojo saludable."],
["Yoghurt",15,2,"Yoghurt cremoso para disfrutar como snack."]
]],

[" POSTRES Y HELADOS",[
["Paletas de Hielo",17,1,"Paletas refrescantes de diferentes sabores."],
["Chamoyadas",22,3,"Bebida fría preparada con chamoy y un toque de sabor."],
["Sandwich helado",17,1,"Delicioso sándwich de galleta con helado."]
]],

[" ANTOJITOS Y TORTAS",[
["Sandwich de Jamon",25,4,"Sándwich preparado con jamón y pan."],
["Hot dog",25,4,"Pan suave con salchicha, ideal para cualquier momento."],
["Torta de Jamon",30,5,"Torta rellena de jamón, preparada al momento."],
["Torta de Pierna",35,6,"Torta con carne de pierna y sus complementos."],
["Torta de Suadero",40,7,"Torta preparada con suadero."],
["Torta al Pastor",40,7,"Torta rellena de carne al pastor."],
["Sincronizada",25,5,"Tortilla de harina con queso y jamón."],
["Molletes Sencillos",40,5,"Pan con frijoles y queso gratinado."],
["Molletes con Jamon",45,6,"Molletes preparados con frijoles, queso y jamón."],
["Molletes con Chorizo",50,6,"Molletes con frijoles, queso y chorizo."],
["Burrito",50,6,"Tortilla de harina rellena de ingredientes deliciosos."],
["Tacos",20,4,"Tacos preparados al momento."]
]],

[" ANTOJOS FRITOS",[
["Papas fritas",35,5,"Papas fritas doraditas y crujientes."],
["Salchipapa",45,6,"Combinación de papas fritas y salchichas."],
["Banderillas",25,4,"Salchicha cubierta con una deliciosa masa."]
]],

[" DULCES Y CHICLES",[
["TutsiPop",6,1,"Paleta dulce para disfrutar en cualquier momento."],
["Halls",15,1,"Caramelo refrescante."],
["Chicles canels",5,1,"Chicles pequeños para refrescar tu aliento."],
["Chicles Blister",15,1,"Chicles en presentación blister."]
]],

[" HAMBURGUESAS",[
["Hamburguesa de Res",45,7,"Hamburguesa preparada con carne de res."],
["Hamburguesa de Pollo",45,7,"Hamburguesa con pollo y pan suave."],
["Hamburguesa con Tocino",55,8,"Hamburguesa de carne con delicioso tocino."]
]],

[" PANADERÍA Y REPOSTERÍA",[
["Muffin chocolate",30,2,"Panecillo de chocolate suave y delicioso."],
["Cheesecake",35,2,"Postre cremoso de queso."],
["Galletas costco",20,1,"Galletas dulces para acompañar tu bebida."],
["Donitas 4 piezas",20,2,"Cuatro pequeñas donitas dulces."]
]]
];

// Crear lista de productos
const products = categories.flatMap(([cat,items]) =>
    items.map(([name,price,mins,description]) => ({
        name,
        price,
        mins,
        description,
        cat
    }))
);

// Cantidades iniciales
const quantities = Object.fromEntries(
    products.map(p => [p.name,0])
);

const money = n => "$" + n.toFixed(2);
const $ = id => document.getElementById(id);

// Crear nombre de imagen automáticamente
function slug(s){
    return s.normalize("NFD")
        .replace(/[\u0300-\u036f]/g,"")
        .replace(/[^a-zA-Z0-9]/g,"-")
        .toLowerCase();
}

function escapeName(s){
    return s.replace(/\\/g,"\\\\").replace(/'/g,"\\'");
}

// Tiempo de preparación
function estimate(){
    return 8 + products.reduce(
        (s,p) => s + quantities[p.name] * p.mins,0
    );
}

// Mostrar menú y fotografías
function renderMenu(){

    $("menu").innerHTML = categories.map(([cat,items]) => `
        <section class="category">

            <h3>${cat}</h3>

            <div class="products">

                ${items.map(([name,price,mins,description]) => `

                    <article class="product">

                        <div class="photo">
                            <img
                                src="cafeteria-${slug(name)}.jpg"
                                alt="${name}"
                            >
                        </div>

                        <h4>${name}</h4>

                        <p class="desc">${description}</p>

                        <div class="price-row">
                            <span class="price">${money(price)}</span>
                            <span class="hint">MXN</span>
                        </div>

                        <div class="qty">

                            <button type="button"
                                onclick="changeQty('${escapeName(name)}',-1)">
                                −
                            </button>

                            <span id="qty-${slug(name)}">0</span>

                            <button type="button"
                                onclick="changeQty('${escapeName(name)}',1)">
                                +
                            </button>

                        </div>

                    </article>

                `).join("")}

            </div>

        </section>
    `).join("");
}

// Modificar cantidades
function changeQty(name,delta){

    const p = products.find(x => x.name === name);

    if(!p) return;

    const next = quantities[name] + delta;

    if(next < 0) return;

    quantities[name] = next;

    update();
}

// Actualizar carrito
function update(){

    let count = 0;
    let total = 0;

    const selected = products.filter(
        p => quantities[p.name] > 0
    );

    selected.forEach(p => {

        count += quantities[p.name];

        total += quantities[p.name] * p.price;

        $("qty-" + slug(p.name)).textContent =
            quantities[p.name];

    });

    $("cartCount").textContent = count;

    $("topCount").textContent = count + " productos";

    $("total").textContent = money(total);

    $("cartItems").innerHTML = selected.length
        ? selected.map(p => `
            <div class="cart-line">

                <div>
                    <b>${p.name}</b>
                    <small>
                        ${quantities[p.name]} x ${money(p.price)}
                    </small>
                </div>

                <div class="line-controls">

                    <button type="button"
                        onclick="changeQty('${escapeName(p.name)}',-1)">
                        -
                    </button>

                    <b>${money(p.price * quantities[p.name])}</b>

                    <button type="button"
                        onclick="changeQty('${escapeName(p.name)}',1)">
                        +
                    </button>

                </div>

            </div>
        `).join("")
        : '<div class="empty">Aún no agregas productos.</div>';

    // Calcular tiempo
    const mins = estimate();

    const over = mins > 90;

    $("estimate").textContent = count === 0
        ? "Agrega productos para calcular el tiempo estimado de preparación."
        : over
        ? "Este pedido requiere aproximadamente " + mins +
        " minutos. Supera el máximo de 90 minutos; reduce cantidades."
        : "Tiempo estimado de preparación: " + mins +
        " minutos. Tu pedido se prepara al momento.";

    $("estimate").style.background =
        over ? "#f2e6e6" : "#e6e6e6";

    $("estimate").style.color = "#4E0707";

    $("submitBtn").disabled = count === 0 || over;
}

// Registrar pedido
$("orderForm").addEventListener("submit",e => {

    e.preventDefault();

    const count = products.reduce(
        (s,p) => s + quantities[p.name],0
    );

    const mins = estimate();

    if(
        !count ||
        mins > 90 ||
        !$("customer").value.trim() ||
        !$("payment").value
    ){
        return;
    }

    const code = "COOP-" +
        Math.random().toString(36).slice(2,6).toUpperCase() +
        "-" + Date.now().toString().slice(-4);

    const name = $("customer").value.trim();

    $("result").style.display = "block";

    $("result").innerHTML = `
        <p>¡Pedido registrado, ${name}!</p>
        <p>Tu código único es:</p>
        <strong>${code}</strong>
        <p>Tiempo estimado: <b>${mins} minutos</b>.</p>
        <p>Presenta este código en cocina al recoger tu pedido.</p>
    `;

    $("result").scrollIntoView({
        behavior:"smooth",
        block:"nearest"
    });

    $("submitBtn").disabled = true;

});

// Iniciar página
renderMenu();
update();
