import { getProducts, getProductById, searchProducts } from "./fetch-helpers.js";
import { renderProducts, renderProductDetails, hideExtra, renderError } from "./dom-helpers.js";


getProducts().then(r => r != null ? renderProducts(r) : renderError('could not fetch from client server'))
document.getElementById('products-list').addEventListener('click', (e) => {
    const _ = e.target.closest('li')
    if (_) {
        renderProductDetails(getProductById(_.dataset.productId));
    }
})

document.getElementById('search-form').addEventListener('submit', async (e) => {
    hideExtra()
    e.preventDefault()
    const { data, error } = await searchProducts(e.target.elements.query.value)
    if (error) {
        renderError('error')
    }
    else if (data.length == 0) {
        renderError('erm try another query')
    }
    console.log(e.target.elements.query.value)
    renderProducts(data)
    e.target.reset()
})