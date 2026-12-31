import { v4 as uuidv4 } from "uuid";

const books = [
    {
        id: "1",
        title: "Node.js cơ bản"
    },
    {
        id: "2",
        title: "Express thực hành"
    }
];

function list(q = "") {
    const keyword = q.trim().toLowerCase();

    return books.filter(book =>
        book.title.toLowerCase().includes(keyword)
    );
}

function find(id) {
    return books.find(book => book.id === String(id));
}

function create(title) {
    const book = {
        id: uuidv4(),
        title
    };

    books.push(book);
    return book;
}

function update(id, title) {
    const book = find(id);

    if (!book) {
        return null;
    }

    book.title = title;
    return book;
}

function remove(id) {
    const index = books.findIndex(
        book => book.id === String(id)
    );

    if (index === -1) {
        return false;
    }

    books.splice(index, 1);
    return true;
}

export { list, find, create, update, remove };