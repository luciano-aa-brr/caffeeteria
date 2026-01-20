const productos = [
    // --- DESTACADOS ---
    { id: 1, cat: "all", nombre: "Onces Kaffehaus", desc: "2 Cafés + 2 trozos de Kuchen.", precio: "$12.500" },
    { id: 2, cat: "all", nombre: "Combo Alemán", desc: "Paila de huevo + pan artesanal.", precio: "$8.900" },
    { id: 3, cat: "all", nombre: "2x1 Café Helado", desc: "Válido solo Viernes.", precio: "$3.990" },
    { id: 4, cat: "all", nombre: "Pack Familiar", desc: "4 trozos de torta para llevar.", precio: "$16.000" },
    { id: 5, cat: "all", nombre: "Mix de Galletas", desc: "Caja 12u surtidas.", precio: "$6.500" },
    { id: 6, cat: "all", nombre: "Suscripción Café", desc: "15 cafés mensuales.", precio: "$35.000" },
    { id: 7, cat: "all", nombre: "Regalo Gourmet", desc: "Mermelada + té + tazas.", precio: "$18.900" },
    { id: 8, cat: "all", nombre: "Merienda Escolar", desc: "Jugo + sandwich pequeño.", precio: "$4.500" },
    // --- CAFETERÍA ---
    { id: 9, cat: "cafeteria", nombre: "Ice Coffee Pistacho", desc: "Crema de pistacho artesanal.", precio: "$3.990" },
    { id: 10, cat: "cafeteria", nombre: "Capuccino", desc: "Espuma cremosa y cacao.", precio: "$3.100" },
    { id: 11, cat: "cafeteria", nombre: "Latte Vainilla", desc: "Sirope artesanal suave.", precio: "$3.400" },
    { id: 12, cat: "cafeteria", nombre: "Espresso Doble", desc: "Extracción intensa.", precio: "$2.200" },
    { id: 13, cat: "cafeteria", nombre: "Chocolate Caliente", desc: "Espeso con malvaviscos.", precio: "$3.500" },
    { id: 14, cat: "cafeteria", nombre: "Té en Hebras", desc: "Variedades orgánicas.", precio: "$2.800" },
    { id: 15, cat: "cafeteria", nombre: "Flat White", desc: "Doble shot microespuma.", precio: "$3.200" },
    { id: 16, cat: "cafeteria", nombre: "Chai Latte", desc: "Té especiado con leche.", precio: "$3.600" },
    // --- PASTELERÍA ---
    { id: 17, cat: "pasteleria", nombre: "Strudel Manzana", desc: "Masa fina y nueces.", precio: "$4.500" },
    { id: 18, cat: "pasteleria", nombre: "Selva Negra", desc: "Bizcocho chocolate y cerezas.", precio: "$4.800" },
    { id: 19, cat: "pasteleria", nombre: "Kuchen Arándanos", desc: "Frutos frescos locales.", precio: "$3.800" },
    { id: 20, cat: "pasteleria", nombre: "Torta Pompadour", desc: "Hojarasca y manjar.", precio: "$4.900" },
    { id: 21, cat: "pasteleria", nombre: "Cheesecake Maracuyá", desc: "Salsa ácida refrescante.", precio: "$4.200" },
    { id: 22, cat: "pasteleria", nombre: "Brownie Nueces", desc: "Chocolate amargo 70%.", precio: "$2.500" },
    { id: 23, cat: "pasteleria", nombre: "Pack Galletas", desc: "6 unidades de mantequilla.", precio: "$3.900" },
    { id: 24, cat: "pasteleria", nombre: "Muffin Temporada", desc: "Frambuesa o chocolate.", precio: "$2.200" },
    // --- SALADOS ---
    { id: 25, cat: "salados", nombre: "Sándwich Crudo", desc: "Carne magra y ají verde.", precio: "$7.900" },
    { id: 26, cat: "salados", nombre: "Lomito Alemán", desc: "Chucrut y mayo casera.", precio: "$8.200" },
    { id: 27, cat: "salados", nombre: "Pizza Muzzarella", desc: "Masa madre natural.", precio: "$9.500" },
    { id: 28, cat: "salados", nombre: "Empanada Pino", desc: "Carne picada al horno.", precio: "$2.800" },
    { id: 29, cat: "salados", nombre: "Baguette Serrano", desc: "Rúcula y aceite oliva.", precio: "$6.500" },
    { id: 30, cat: "salados", nombre: "Quiche Lorraine", desc: "Tocino y queso fundido.", precio: "$4.200" },
    { id: 31, cat: "salados", nombre: "Tabla Kaffe", desc: "Quesos y embutidos.", precio: "$14.900" },
    { id: 32, cat: "salados", nombre: "Croissant Relleno", desc: "Jamón y queso artesanal.", precio: "$3.500" },
    // --- EMPORIO ---
    { id: 33, cat: "emporio", nombre: "Café en Grano", desc: "Tueste medio (250g).", precio: "$8.900" },
    { id: 34, cat: "emporio", nombre: "Mermelada Casera", desc: "Frambuesa o Murta.", precio: "$4.500" },
    { id: 35, cat: "emporio", nombre: "Té Premium", desc: "Envase metálico.", precio: "$6.800" },
    { id: 36, cat: "emporio", nombre: "Sirope Vainilla", desc: "Botella 500ml.", precio: "$7.500" },
    { id: 37, cat: "emporio", nombre: "Chocolate 70%", desc: "Cacao artesanal puro.", precio: "$3.200" },
    { id: 38, cat: "emporio", nombre: "Set Tazas", desc: "2u cerámica Kaffe.", precio: "$10.500" },
    { id: 39, cat: "emporio", nombre: "Caja Regalo Té", desc: "4 variedades.", precio: "$12.000" },
    { id: 40, cat: "emporio", nombre: "Infusiones Bio", desc: "20u compostables.", precio: "$5.400" }
];

let carrito = [];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('productGrid');
    const searchInput = document.getElementById('searchInput');
    const categoryItems = document.querySelectorAll('.category-item');

    function render(data) {
        if(data.length === 0) {
            grid.innerHTML = '<div class="col-12 text-center py-5 text-muted small">No hay resultados.</div>';
            return;
        }
        grid.innerHTML = data.map(p => `
            <div class="col-md-6 col-lg-4">
                <div class="product-card shadow-sm p-3 h-100 d-flex align-items-center">
                    <div class="flex-grow-1 pe-2">
                        <h6 class="mb-1 fw-bold" style="font-size: 0.95rem;">${p.nombre}</h6>
                        <p class="small text-muted mb-2" style="font-size: 0.8rem;">${p.desc}</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="price-tag">${p.precio}</span>
                            <button class="btn btn-sm rounded-pill px-3 py-1" 
                                    style="border: 1px solid var(--sage-green); color: var(--sage-green); font-size: 0.75rem;"
                                    onclick="agregarAlCarrito(${p.id})">
                                + Agregar
                            </button>
                        </div>
                    </div>
                    <img src="https://via.placeholder.com/150/f8f6f2/88a297?text=☕" class="product-img" loading="lazy">
                </div>
            </div>
        `).join('');
    }

    // AGREGAR
    window.agregarAlCarrito = (id) => {
        const prod = productos.find(x => x.id === id);
        const existe = carrito.find(x => x.id === id);
        if(existe) existe.cantidad++;
        else carrito.push({...prod, cantidad: 1});
        actualizarCarritoUI();
        triggerAnimacion();
    };

    // RESTAR UNO A UNO
    window.restarUno = (id) => {
        const item = carrito.find(x => x.id === id);
        if(item) {
            item.cantidad--;
            if(item.cantidad <= 0) {
                carrito = carrito.filter(x => x.id !== id);
            }
        }
        actualizarCarritoUI();
    };

    // ELIMINAR ITEM COMPLETO
    window.eliminarDelCarrito = (id) => {
        carrito = carrito.filter(item => item.id !== id);
        actualizarCarritoUI();
    };

    // VACIAR TODO
    window.vaciarCarrito = () => {
        if(confirm("¿Quieres vaciar todo tu pedido?")) {
            carrito = [];
            actualizarCarritoUI();
            // Cerrar modal si está vacío
            const modalElement = document.getElementById('cartModal');
            const modal = bootstrap.Modal.getInstance(modalElement);
            if(modal) modal.hide();
        }
    };

    function triggerAnimacion() {
        const btn = document.getElementById('cart-btn');
        btn.classList.remove('cart-pop');
        void btn.offsetWidth;
        btn.classList.add('cart-pop');
    }

    function actualizarCarritoUI() {
        const count = carrito.reduce((acc, item) => acc + item.cantidad, 0);
        const totalNum = carrito.reduce((acc, item) => {
            const v = parseInt(item.precio.replace('$', '').replace('.', ''));
            return acc + (v * item.cantidad);
        }, 0);

        document.getElementById('cart-btn').style.display = count > 0 ? 'block' : 'none';
        document.getElementById('cart-count').innerText = count;
        document.getElementById('cart-total').innerText = `$${totalNum.toLocaleString('de-DE')}`;
        
        const list = document.getElementById('cart-items-list');
        list.innerHTML = carrito.map(item => `
            <div class="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2">
                <div class="flex-grow-1">
                    <div class="fw-bold small">${item.nombre}</div>
                    <div class="text-muted small">${item.precio} c/u</div>
                </div>
                <div class="d-flex align-items-center">
                    <button class="btn btn-sm btn-outline-secondary rounded-circle px-2 py-0" onclick="restarUno(${item.id})">-</button>
                    <span class="mx-2 fw-bold">${item.cantidad}</span>
                    <button class="btn btn-sm btn-outline-secondary rounded-circle px-2 py-0" onclick="agregarAlCarrito(${item.id})">+</button>
                    <button class="btn btn-sm text-danger ms-3" onclick="eliminarDelCarrito(${item.id})" title="Eliminar ítem">🗑️</button>
                </div>
            </div>
        `).join('');
    }

    window.enviarPedido = () => {
        const numeroWhatsApp = "56966888378"; 
        const opcion = document.querySelector('input[name="opcionServicio"]:checked').value;
        let mensaje = `☕ *NUEVO PEDIDO - KAFFEHAUS*\n\n`;
        mensaje += `🔹 *Opcional:* ${opcion}\n`;
        mensaje += `--------------------------\n`;
        carrito.forEach(i => mensaje += `✅ *${i.cantidad}x* ${i.nombre}\n`);
        mensaje += `--------------------------\n`;
        mensaje += `💰 *TOTAL: ${document.getElementById('cart-total').innerText}*`;
        window.open(`https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`, '_blank');
    };

    function aplicarFiltros() {
        const busqueda = searchInput.value.toLowerCase();
        const cat = document.querySelector('.active-filter').dataset.filter;
        render(productos.filter(p => p.nombre.toLowerCase().includes(busqueda) && (cat === 'all' || p.cat === cat)));
    }

    searchInput.addEventListener('input', aplicarFiltros);
    categoryItems.forEach(item => item.addEventListener('click', () => {
        categoryItems.forEach(i => i.classList.remove('active-filter'));
        item.classList.add('active-filter');
        aplicarFiltros();
    }));

    render(productos);
});