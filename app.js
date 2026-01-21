function addProduct() {
    const url = document.getElementById("urlInput").value;

    if (!url) {
        alert("Pega un link de Amazon");
        return;
    }

    const product = mockScrape(url);
    saveProduct(product);
    renderProducts();
}

// 🔹 SIMULA AMAZON (porque Amazon real está bloqueado)
function mockScrape(url) {
    return {
        id: crypto.randomUUID(),
        url: url,
        name: "Producto Amazon (Demo)",
        currentPrice: randomPrice(),
        history: [
            {
                date: new Date().toLocaleString(),
                price: randomPrice()
            }
        ]
    };
}

function randomPrice() {
    return Number((Math.random() * 100 + 50).toFixed(2));
}

// 🔹 GUARDA EN EL NAVEGADOR
function saveProduct(product) {
    const products = JSON.parse(localStorage.getItem("products")) || [];
    products.push(product);
    localStorage.setItem("products", JSON.stringify(products));
}

// 🔹 MUESTRA EN PANTALLA
function renderProducts() {
    const container = document.getElementById("products");
    const products = JSON.parse(localStorage.getItem("products")) || [];

    container.innerHTML = "";

    products.forEach(p => {
        const div = document.createElement("div");
        div.className = "bg-gray-800 p-4 rounded";
        div.innerHTML = `
      <h2 class="font-bold">${p.name}</h2>
      <p>💲 Precio: $${p.currentPrice}</p>
      <p class="text-sm text-gray-400">Historial: ${p.history.length} registros</p>
    `;
        container.appendChild(div);
    });
}
