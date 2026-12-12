const productList = document.querySelector("#product-list");
const dialog = document.querySelector("#gallery-dialog");
const galleryImage = document.querySelector("#gallery-image");
const galleryTitle = document.querySelector("#gallery-title");
const galleryCounter = document.querySelector("#gallery-counter");
const thumbnails = document.querySelector("#gallery-thumbnails");
let activeProduct;
let activeImageIndex = 0;

const peso = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0
});

function renderProducts() {
  const rows = window.CATALOGO.map((product) => {
    const row = document.createElement("article");
    row.className = "product-row";

    const photoButton = document.createElement("button");
    photoButton.className = "photo-button";
    photoButton.type = "button";
    photoButton.setAttribute("aria-label", `Ver fotos de ${product.nombre}`);

    const image = document.createElement("img");
    image.src = product.portada;
    image.alt = product.nombre;
    image.loading = "lazy";
    image.decoding = "async";
    photoButton.append(image);
    photoButton.addEventListener("click", () => openGallery(product, 0));

    const name = document.createElement("h2");
    name.className = "product-name";
    name.textContent = product.nombre;

    const details = document.createElement("div");
    details.className = "product-details";
    details.append(name);

    if (product.descripcion) {
      const description = document.createElement("p");
      description.className = "product-description";
      description.textContent = product.descripcion;
      details.append(description);
    }

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = peso.format(product.precio);

    row.append(photoButton, details, price);
    return row;
  });

  productList.replaceChildren(...rows);
}

function renderGallery() {
  const photo = activeProduct.fotos[activeImageIndex];
  galleryImage.src = photo;
  galleryImage.alt = `${activeProduct.nombre}, foto ${activeImageIndex + 1}`;
  galleryTitle.textContent = activeProduct.nombre;
  galleryCounter.textContent = `${activeImageIndex + 1} / ${activeProduct.fotos.length}`;
  thumbnails.replaceChildren();

  activeProduct.fotos.forEach((path, index) => {
    const button = document.createElement("button");
    button.className = `thumbnail-button${index === activeImageIndex ? " is-active" : ""}`;
    button.type = "button";
    button.setAttribute("aria-label", `Ver foto ${index + 1}`);

    const image = document.createElement("img");
    image.src = path;
    image.alt = "";
    image.loading = "lazy";
    button.append(image);
    button.addEventListener("click", () => {
      activeImageIndex = index;
      renderGallery();
    });
    thumbnails.append(button);
  });
}

function openGallery(product, index) {
  activeProduct = product;
  activeImageIndex = index;
  renderGallery();
  dialog.showModal();
}

function moveGallery(step) {
  activeImageIndex = (activeImageIndex + step + activeProduct.fotos.length) % activeProduct.fotos.length;
  renderGallery();
}

document.querySelector("#close-gallery").addEventListener("click", () => dialog.close());
document.querySelector("#previous-image").addEventListener("click", () => moveGallery(-1));
document.querySelector("#next-image").addEventListener("click", () => moveGallery(1));
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
document.addEventListener("keydown", (event) => {
  if (!dialog.open) return;
  if (event.key === "ArrowLeft") moveGallery(-1);
  if (event.key === "ArrowRight") moveGallery(1);
});

renderProducts();
