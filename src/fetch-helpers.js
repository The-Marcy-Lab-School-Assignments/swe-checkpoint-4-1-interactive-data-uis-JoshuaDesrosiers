
export const getProducts = () => {
    return fetch('https://dummyjson.com/products')
        .then(res => {
            if (res.ok) { return res.json() }
            throw new Error(`Oh no... fetch has failed :(  => ${res.status} ${res.statusText}`)
        }
        )
        .then(res => res.products)
        .catch(e => { console.log(e); return null; });
};

export const getProductById = (id) => {
    console.log(id)
    return fetch(`https://dummyjson.com/products/${id}`)
        .then((res) => {
            if (res.ok) {
                return res.json();
            }
            throw Error(`Oh no... fetch has failed :(  => ${res.status} ${res.statusText}`);

        })
        .catch(e => { console.log(e); return null; });
};

export const searchProducts = async (query) => {
    try {
        const res = await fetch(`https://dummyjson.com/products/search?q=${query}`)
        if (!res.ok) {
            throw Error(`Fetch failed. ${res.status} ${res.statusText}`);
        }
        const data = await res.json();
        return { data: data.products, error: null };
    }
    catch (error) {
        console.error(error.message);
        return { data: null, error };
    }
};
