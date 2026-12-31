import { v4 as uuidv4 } from "uuid";

const products = [
    {
        id: "1",
        code: "SP01",
        name: "Chuột",
        price: 150000,
        stock: 10
    },
    {
        id: "2",
        code: "SP02",
        name: "Bàn phím",
        price: 350000,
        stock: 0
    }
];

function list(q = "", inStock) {
    const keyword = q.trim().toLowerCase();

    return products.filter(product =>
        product.name.toLowerCase().includes(keyword) &&
        (inStock !== "true" || product.stock > 0)
    );
}

function find(id) {
    return products.find(
        product => product.id === String(id)
    );
}

function existsCode(code, id) {
    return products.some(product =>
        product.code === code &&
        product.id !== String(id)
    );
}

function create(data) {
    const id = uuidv4();

    const product = {
        ...data,
        id,
        code: data.code ?? `SP-${id}`,
        stock: data.stock ?? 0
    };

    products.push(product);
    return product;
}

function update(id, data) {
    const product = find(id);

    if (!product) {
        return null;
    }

    const { id: ignoredId, ...updatedData } = data;

    Object.assign(product, updatedData);
    return product;
}

function remove(id) {
    const index = products.findIndex(
        product => product.id === String(id)
    );

    if (index === -1) {
        return false;
    }

    products.splice(index, 1);
    return true;
}

export {
    list,
    find,
    existsCode,
    create,
    update,
    remove
};