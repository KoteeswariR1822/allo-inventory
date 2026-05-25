"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);

  async function fetchProducts() {
    const res = await fetch("/api/products");
    const data = await res.json();

    setProducts(data);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  async function reserveStock(
    productId: string,
    warehouseId: string
  ) {
    const res = await fetch("/api/reserve", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productId,
        warehouseId,
        quantity: 1,
      }),
    });

    const data = await res.json();

    alert(data.message || data.error);

    fetchProducts();
  }

  async function releaseStock(
    inventoryId: string
  ) {
    const res = await fetch("/api/release", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inventoryId,
        quantity: 1,
      }),
    });

    const data = await res.json();

    alert(data.message || data.error);

    fetchProducts();
  }

  return (
    <main style={{ padding: "20px" }}>
      <h1>Inventory Dashboard</h1>

      {products.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid gray",
            padding: "15px",
            marginTop: "15px",
            borderRadius: "10px",
          }}
        >
          <h2>{product.name}</h2>

          {product.inventories.map((inventory: any) => (
            <div key={inventory.id}>
              <p>
                <b>Warehouse:</b>{" "}
                {inventory.warehouse.name}
              </p>

              <p>
                <b>Total Stock:</b>{" "}
                {inventory.totalStock}
              </p>

              <p>
                <b>Reserved Stock:</b>{" "}
                {inventory.reservedStock}
              </p>

              <p>
                <b>Available Stock:</b>{" "}
                {inventory.totalStock -
                  inventory.reservedStock}
              </p>

              <button
                onClick={() =>
                  reserveStock(
                    product.id,
                    inventory.warehouse.id
                  )
                }
                style={{
                  padding: "8px 15px",
                  cursor: "pointer",
                  marginTop: "10px",
                }}
              >
                Reserve 1 Item
              </button>

              <button
                onClick={() =>
                  releaseStock(inventory.id)
                }
                style={{
                  padding: "8px 15px",
                  cursor: "pointer",
                  marginTop: "10px",
                  marginLeft: "10px",
                }}
              >
                Release 1 Item
              </button>

              <hr />
            </div>
          ))}
        </div>
      ))}
    </main>
  );
}