const apiURL = "https://fakestoreapi.com";

const [method, endpoint, ...params] = process.argv.slice(2);

async function main() {
  try {
    switch (method) {
      case "GET":
        await handleGET(endpoint);
        break;
      case "POST":
        await handlePOST(endpoint, params);
        break;
      case "DELETE":
        await handleDELETE(endpoint);
        break;
      default:
        console.log("Método no reconocido.");
    }
  } catch (err) {
    console.error("Error:", err.message);
  }
}

async function handleGET(endpoint) {
  const response = await fetch(`${apiURL}/${endpoint}`);
  const data = await response.json();
  console.log("Informacion producto:", data);
}

async function handlePOST(endpoint, params) {
  const [title, price, category] = params;

  if (!title || !price || !category) {
    console.log("Necesitas darme todos los parámetros (titulo,precio y categoría).");
    return;
  }

  //Nota para el/los profesor/es: El producto que se agrega con el post no se refleja en el GET ya que la API es falsa y no guarda los cambios.
  const response = await fetch(`${apiURL}/${endpoint}`, {
    method: "POST",
    body: JSON.stringify({
      title,
      price,
      category,
      description: "Producto agregado desde CLI"
    }),
    headers: { "Content-Type": "application/json" }
  });

  const data = await response.json();
  console.log("Producto agregado :", data);
}

async function handleDELETE(endpoint) {
  const response = await fetch(`${apiURL}/${endpoint}`, { method: "DELETE" });
  const data = await response.json();
  console.log("Producto eliminado:", data);
}

main();