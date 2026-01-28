import { useEffect, useState } from "react";
import { ref, onValue, off, update, push, remove, get } from "firebase/database";
import { db } from "../firebase";
import "./Home.css";

const ADMIN_PIN = "6969";
const WHATSAPP = "919619045537";

function Home() {
  const [shopName, setShopName] = useState("");
  const [page, setPage] = useState("entry"); // "entry" | "home" | "adminLogin" | "adminPanel"
  const [products, setProducts] = useState([]);
  const [newProductName, setNewProductName] = useState("");
  const [pin, setPin] = useState("");

  // Realtime listener
  useEffect(() => {
    const productsRef = ref(db, "products");
    const unsub = onValue(productsRef, (snap) => {
      const list = [];
      snap.forEach((child) => {
        list.push({ id: child.key, ...child.val() });
      });
      setProducts(list);
    });

    return () => off(productsRef, "value", unsub);
  }, []);

  const enterShop = () => {
    if (!shopName.trim()) {
      alert("Enter shop name");
      return;
    }
    setPage("home");
  };

  const changeQty = async (id, delta) => {
    const productRef = ref(db, `products/${id}`);
    const snap = await get(productRef);
    if (!snap.exists()) return;
    const p = snap.val();
    let q = (p.qty || 0) + delta;
    if (q < 0) q = 0;
    await update(productRef, { qty: q });
  };


  // 
  const orderNow = async () => {
    const productsRef = ref(db, "products");
    const snap = await get(productsRef);
    if (!snap.exists()) {
      alert("No products");
      return;
    }
    let msg = `Shop: ${shopName}%0AOrder:%0A`;
    let updates = {};
    let ok = false;

    snap.forEach((child) => {
      const p = child.val();
      if (p.qty > 0 && p.stock) {
        msg += `${p.name} - ${p.qty} Box%0A`;
        updates[`products/${child.key}/qty`] = 0;
        ok = true;
      }
    });

    if (!ok) {
      alert("Select product");
      return;
    }
    await update(ref(db), updates);

    window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank");
  };

  const openAdmin = () => {
    setPage("adminLogin");
  };

  const login = () => {
    if (pin === ADMIN_PIN) {
      setPage("adminPanel");
    } else {
      alert("Wrong PIN");
    }
  };

  // yahan image URL bhi save ho raha hai
  const addProduct = async () => {
    if (!newProductName.trim()) return;

    const imgUrl = prompt("Product image URL (optional):") || "";

    const productsRef = ref(db, "products");
    await push(productsRef, {
      name: newProductName.trim(),
      img: imgUrl,
      qty: 0,
      stock: true,
    });
    setNewProductName("");
  };

  const toggleStock = async (id) => {
    const productRef = ref(db, `products/${id}`);
    const snap = await get(productRef);
    if (!snap.exists()) return;
    const p = snap.val();
    await update(productRef, { stock: !p.stock });
  };

  const deleteProduct = async (id) => {
    const productRef = ref(db, `products/${id}`);
    await remove(productRef);
  };

 
  return (
  <div
    style={{
      fontFamily: "arial",
      minHeight: "60vh",
      background: "#364646",
      padding: "16px",
      boxSizing: "border-box",
      border:"4px solid black"
    }}
  >
    {/* Entry Screen */}
    {page === "entry" && (
      <div
        className="box"
        style={{
          maxWidth: 480,
          margin: "40px auto",
          background: "#e5edf0",
          borderRadius: 16,
          padding: 20,
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
        }}
      >
        <h3
          style={{
            color: "black",
            fontSize: 20,
            fontWeight: 800,
            textAlign: "center",
          }}
        >
          Enter Shop Name / दुकान का नाम
        </h3>
        <input
          placeholder="Enter Name"
          value={shopName}
          onChange={(e) => setShopName(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            border: "2px solid #444040",
            borderRadius: 12,
            marginTop: 0,
            fontSize: 14,
          }}
        />
        <button
          className="main"
          onClick={enterShop}
          style={{
            marginTop: 20,
            width: "100%",
            padding: "12px",
            borderRadius: 999,
            border: "none",
            background: "#22c55e",
            color: "#022c22",
            fontWeight: 700,
            fontSize: 14,
            cursor:"pointer"
          }}
        >
          ENTER
        </button>
      </div>
    )}

    {/* Home / Order Screen */}
    {page === "home" && (

      <div
        className="box"
        style={{
          maxWidth: 700,
          margin: "0 auto",
          background: "#0b1220",
          borderRadius: 16,
          padding: 16,
          color: "white",
        }}
      >
        <button
  onClick={() => setPage("entry")}
  style={{
    marginBottom: 12,
    padding: "6px 14px",
    borderRadius: 999,
    border: "1px solid #64748b",
    background: "transparent",
    color: "white",
    fontSize: 12,
    cursor: "pointer",
  }}
>
  ⬅ Back
</button>

        <h3
          style={{
            fontWeight: "bold",
            marginBottom: 12,
            padding: "10px 16px",
            fontSize: 22,
            border: "2px solid #38bdf8",
            borderRadius: 999,
            alignSelf: "center",
            textAlign: "center",
          }}
        >
          Products
        </h3>

        <div
          id="list"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {products.map((p) => (
            <div
              key={p.id}
              className={`product ${p.stock ? "" : "disabled"}`}
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
                padding: 10,
                border: "1px solid #1f2937",
                borderRadius: 12,
                background: "#020617",
              }}
            >
              {/* IMAGE */}
              <div
                style={{
                  width: 90,
                  height: 80,
                  borderRadius: 10,
                  overflow: "hidden",
                  background: "#0369a1",
                  flexShrink: 0,
                }}
              >
                {p.img ? (
                  <img
                    src={p.img}
                    alt={p.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 10,
                      color: "#cbd5f5",
                    }}
                  >
                    No Image
                  </div>
                )}
              </div>

              {/* NAME + QTY */}
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 14,
                    color: "white",
                  }}
                >
                  {p.name}
                  {!p.stock && (
                    <div
                      className="out"
                      style={{
                        marginTop: 4,
                        fontSize: 11,
                        color: "#f97373",
                      }}
                    >
                      Out of Stock
                    </div>
                  )}
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                  }}
                >
                  <div style={{ fontSize: 13, color: "#9ca3af" }}>
                    Qty (Box)
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    {p.stock ? (
                      <>
                        <button
                          onClick={() => changeQty(p.id, -1)}
                          style={{
                            borderRadius: 999,
                            border: "2px solid #e5e7eb",
                            width: 30,
                            height: 30,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            background: "transparent",
                            color: "white",
                          }}
                        >
                          −
                        </button>

                        <span
                          style={{
                            fontSize: 18,
                            minWidth: 24,
                            textAlign: "center",
                          }}
                        >
                          {p.qty || 0}
                        </span>

                        <button
                          onClick={() => changeQty(p.id, 1)}
                          style={{
                            borderRadius: 999,
                            border: "2px solid #e5e7eb",
                            width: 30,
                            height: 30,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            background: "transparent",
                            color: "white",
                          }}
                        >
                          +
                        </button>
                      </>
                    ) : (
                      <span style={{ fontSize: 12, color: "#9ca3af" }}>
                        --
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        

        <button
          className="main"
          onClick={orderNow}
          style={{
            marginTop: 16,
            width: "100%",
            padding: "12px",
            borderRadius: 999,
            border: "none",
            background:
              "linear-gradient(to right, #22c55e, #4ade80, #22c55e)",
            color: "#022c22",
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          ORDER NOW (WhatsApp)
        </button>
      </div>
    )}

    {/* Admin Login */}
    {page === "adminLogin" && (
      <div
        className="box"
        style={{
          maxWidth: 480,
          margin: "40px auto",
          background: "#020617",
          borderRadius: 16,
          padding: 20,
          color: "white",
        }}
      >
        <h3>Admin Login</h3>
        <input
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          placeholder="PIN"
          style={{
            width: "100%",
            padding: "10px",
            marginTop: 12,
            borderRadius: 10,
            border: "1px solid #4b5563",
            background: "#020617",
            color: "white",
          }}
        />
        <button
          className="main"
          onClick={login}
          style={{
            marginTop: 16,
            width: "100%",
            padding: "10px",
            borderRadius: 999,
            border: "none",
            background: "#38bdf8",
            color: "#0b1120",
            fontWeight: 700,
          }}
        >
          LOGIN
        </button>
      </div>
    )}

    {/* Admin Panel */}
    {page === "adminPanel" && (
      <div
        className="box"
        style={{
          maxWidth: 600,
          margin: "40px auto",
          background: "#020617",
          borderRadius: 16,
          padding: 20,
          color: "white",
        }}
      >
        <button
  onClick={() => setPage("home")}
  style={{
    marginBottom: 10,
    padding: "6px 12px",
    borderRadius: 999,
    background: "#334155",
    color: "white",
    fontSize: 12,
    cursor:"pointer"
  }}
>
  ⬅ Back to Products
</button>

        <h3>Admin Panel</h3>
        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <input
            value={newProductName}
            onChange={(e) => setNewProductName(e.target.value)}
            placeholder="Product name + ML"
            style={{
              flex: 1,
              padding: "10px",
              borderRadius: 10,
              border: "1px solid #4b5563",
              background: "#020617",
              color: "white",
            }}
          />
          <button
            onClick={addProduct}
            style={{
              padding: "10px 16px",
              borderRadius: 10,
              border: "none",
              background: "#22c55e",
              color: "#022c22",
              fontWeight: 700,
            }}
          >
            ADD
          </button>
        </div>
        <hr style={{ margin: "16px 0", borderColor: "#1f2937" }} />
        <div id="plist">
          {products.map((p) => (
            <div
              key={p.id}
              style={{
                marginBottom: 6,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: 14,
              }}
            >
              <span>{p.name}</span>
              <div style={{ display: "flex", gap: 6 }}>
                <button
                  onClick={() => toggleStock(p.id)}
                  style={{
                    padding: "4px 8px",
                    borderRadius: 999,
                    border: "none",
                    background: p.stock ? "#22c55e" : "#f97316",
                    color: "#0b1120",
                    fontWeight: 600,
                    fontSize: 12,
                  }}
                >
                  {p.stock ? "In" : "Out"}
                </button>
                <button
                  onClick={() => deleteProduct(p.id)}
                  style={{
                    padding: "4px 8px",
                    borderRadius: 999,
                    border: "none",
                    background: "#ef4444",
                    color: "white",
                    fontWeight: 600,
                    fontSize: 12,
                  }}
                >
                  Del
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    )}

    {/* Admin button (floating) */}
    {page !== "adminPanel" && (
      <div
        id="adminBtn"
        onClick={openAdmin}
        style={{
          position: "fixed",
          bottom: 16,
          right: 16,
          padding: "8px 14px",
          borderRadius: 999,
          background: "#111827",
          color: "white",
          fontSize: 12,
          fontWeight: 600,
          border: "1px solid #4b5563",
          cursor: "pointer",
        }}
      >
        ADMIN
      </div>
    )}
  </div>
);

}



export default Home;
