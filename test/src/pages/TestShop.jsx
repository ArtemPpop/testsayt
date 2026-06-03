import { useEffect, useState } from "react";

export default function TestShop() {

    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);

    async function loadProducts() {

        const response = await fetch(
            "https://melekhovgallery.ru/api/products/"
        );

        const data = await response.json();

        setProducts(data);
    }

    async function loadCart() {

        const response = await fetch(
            "https://melekhovgallery.ru/api/cart/",
            {
                credentials: "include"
            }
        );

        const data = await response.json();

        setCart(data);
    }

    async function addToCart(variantId) {

        await fetch(
            "https://melekhovgallery.ru/api/cart/add/",
            {
                method: "POST",

                credentials: "include",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    variant_id: variantId,
                    quantity: 1
                })
            }
        );

        loadCart();
    }

    async function createOrder() {

        const response = await fetch(
            "https://melekhovgallery.ru/api/orders/create/",
            {
                method: "POST",

                credentials: "include",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email: "test@test.com",
                    phone: "+79999999999",
                    address: "Test address"
                })
            }
        );

        const data = await response.json();

        alert(JSON.stringify(data));

        loadCart();
    }

    useEffect(() => {

        loadProducts();
        loadCart();

    }, []);

    return (
        <div
            style={{
                background: "#111",
                minHeight: "100vh",
                color: "white",
                padding: "20px"
            }}
        >

            <h1>Тестирование магазина</h1>

            <h2>Товары</h2>

            <div
                style={{
                    display: "flex",
                    gap: "20px",
                    flexWrap: "wrap"
                }}
            >

                {products.map(product => (

                    <div
                        key={product.id}
                        style={{
                            width: "250px",
                            background: "#1e1e1e",
                            padding: "15px",
                            borderRadius: "10px"
                        }}
                    >

                        <img
                            src={product.image_url}
                            alt=""
                            style={{
                                width: "100%",
                                height: "250px",
                                objectFit: "cover",
                                borderRadius: "10px"
                            }}
                        />

                        <h3>{product.name}</h3>

                        <p>{product.price} ₽</p>

                        {product.variants.map(variant => (

                            <div key={variant.id}>

                                <p>
                                    Размер: {variant.size}
                                </p>

                                <p>
                                    Цвет: {variant.color}
                                </p>

                                <p>
                                    Остаток: {variant.stock}
                                </p>

                                <button
                                    onClick={() => addToCart(variant.id)}
                                >
                                    Добавить в корзину
                                </button>

                            </div>

                        ))}

                    </div>

                ))}

            </div>

            <h2 style={{ marginTop: "40px" }}>
                Корзина
            </h2>

            {cart.map(item => (

                <div key={item.id}>

                    {item.product_variant.product_name}
                    {" "}
                    ({item.product_variant.size})
                    {" "}
                    x {item.quantity}

                </div>

            ))}

            <button
                onClick={createOrder}
                style={{
                    marginTop: "20px"
                }}
            >
                Оформить заказ
            </button>

        </div>
    );
}