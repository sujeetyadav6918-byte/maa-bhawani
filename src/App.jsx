import { useEffect, useState } from "react";
import {
  ref,
  onValue,
  off,
  update,
  push,
  remove,
  get,
} from "firebase/database";
import { db } from "./firebase";
import "./App.css"; // optional, ya inline styles

const ADMIN_PIN = "1234";
const WHATSAPP = "918928638767";

function App() {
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

  const orderNow = async () => {
    const productsRef = ref(db, "products");
    const snap = await get(productsRef);
    if (!snap.exists()) {
      alert("No products");
      return;
    }
    let msg = `Shop: ${shopName}%0AOrder:%0A`;
    let ok = false;

    snap.forEach((child) => {
      const p = child.val();
      if (p.qty > 0 && p.stock) {
        msg += `${p.name} - ${p.qty} Box%0A`;
        ok = true;
      }
    });

    if (!ok) {
      alert("Select product");
      return;
    }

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

  const addProduct = async () => {
    if (!newProductName.trim()) return;
    const productsRef = ref(db, "products");
    await push(productsRef, {
      name: newProductName.trim(),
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

  // UI blocks
  return (
    <div style={{ fontFamily: "Arial", background: "#f2f2f2", minHeight: "100vh" }}>
      {/* Entry Screen */}
      {page === "entry" && (
        <div className="box">
          <h3>Enter Shop Name / दुकान का नाम</h3>
          <input
            value={shopName}
            onChange={(e) => setShopName(e.target.value)}
            style={{ width: "100%", padding: 8 }}
          />
          <br />
          <br />
          <button className="main" onClick={enterShop}>
            ENTER
          </button>
        </div>
      )}

      {/* Home / Order Screen */}
      {page === "home" && (
        <div className="box">
          <h3>Order Products</h3>
          <div id="list">
            {products.map((p) => (
              <div
                key={p.id}
                className={`product ${p.stock ? "" : "disabled"}`}
              >
                <div>
                  {p.name}
                  {!p.stock && <div className="out">Out of Stock</div>}
                </div>
                <div>
                  {p.stock ? (
                    <>
                      <button onClick={() => changeQty(p.id, -1)}>-</button>{" "}
                      {p.qty || 0}{" "}
                      <button onClick={() => changeQty(p.id, 1)}>+</button>
                    </>
                  ) : (
                    "--"
                  )}
                </div>
              </div>
            ))}
          </div>
          <br />
          <button className="main" onClick={orderNow}>
            ORDER NOW (WhatsApp)
          </button>
        </div>
      )}

      {/* Admin Login */}
      {page === "adminLogin" && (
        <div className="box">
          <h3>Admin Login</h3>
          <input
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="PIN"
          />
          <br />
          <br />
          <button className="main" onClick={login}>
            LOGIN
          </button>
        </div>
      )}

      {/* Admin Panel */}
      {page === "adminPanel" && (
        <div className="box">
          <h3>Admin Panel</h3>
          <input
            value={newProductName}
            onChange={(e) => setNewProductName(e.target.value)}
            placeholder="Product name + ML"
          />
          <button onClick={addProduct}>ADD</button>
          <hr />
          <div id="plist">
            {products.map((p) => (
              <div key={p.id} style={{ marginBottom: 4 }}>
                {p.name}{" "}
                <button onClick={() => toggleStock(p.id)}>
                  {p.stock ? "In" : "Out"}
                </button>{" "}
                <button onClick={() => deleteProduct(p.id)}>Del</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Admin button (floating) */}
      {page !== "adminPanel" && (
        <div id="adminBtn" onClick={openAdmin}>
          ADMIN
        </div>
      )}
    </div>
  );
}

export default App;
