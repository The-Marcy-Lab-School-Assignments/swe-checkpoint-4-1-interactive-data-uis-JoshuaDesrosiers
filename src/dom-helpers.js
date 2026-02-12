
const dynamic = document.getElementById('products-list')
const errorMessage = document.querySelector('#error-message');
const details = document.getElementById('product-details')
const cnt = document.getElementById('product-count')
const fallback = [dynamic.innerHTML, details.innerHTML]

export const renderProducts = (products) => {
    try {
        dynamic.innerHTML = products.map((v, i) =>
            `
<li data-product-id=${v.id}>
    <img src="${v.thumbnail}" alt="${v.title}">
    <h3>${v.title}</h3>
    <p>$${v.price}</p>
</li>
`
        ).join('')
    }
    catch {
        dynamic.innerHTML = fallback[0]
    }
    cnt.innerHTML=products.length||0
};


export const renderProductDetails = async (prod) => {
    details.classList.remove('hidden')
    details.innerHTML = fallback[1]
    let product = await prod
    if (product) {
        details.innerHTML = `
<h2 id="product-title">${product.title}</h2>
<img src="${product.thumbnail}" alt="${product.title}" id="product-thumbnail">
<p>Price: $<span id="product-price">${product.price}</span></p>
<p id="product-description">${product.description}</p>
<p>Rating: <span id="product-rating">${product.rating}</span> / 5</p>
`}
    else {

    details.classList.add('hidden')
    renderError('oops something went wrong')
    }
};

export const renderError = (msg) => {
    errorMessage.classList.remove('hidden');
    errorMessage.textContent = msg;
}
export const hideExtra = () => {
    errorMessage.classList.add('hidden');
    details.classList.add('hidden');

}