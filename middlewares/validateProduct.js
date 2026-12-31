function validateProduct(req, res, next) {
    const { code, name, price, stock } = req.body || {};

    if (code !== undefined &&
        (typeof code !== "string" || !code.trim())) {
        return res.status(400).json({
            error: "Mã sản phẩm không được để trống"
        });
    }

    if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            error: "Tên sản phẩm không được để trống"
        });
    }

    if (!Number.isFinite(price) || price <= 0) {
        return res.status(400).json({
            error: "Giá sản phẩm phải là số lớn hơn 0"
        });
    }

    if (stock !== undefined &&
        (!Number.isInteger(stock) || stock < 0)) {
        return res.status(400).json({
            error: "Tồn kho phải là số nguyên không âm"
        });
    }

    req.body = {
        name: name.trim(),
        price
    };

    if (code !== undefined) {
        req.body.code = code.trim().toUpperCase();
    }

    if (stock !== undefined) {
        req.body.stock = stock;
    }

    next();
}

export default validateProduct;