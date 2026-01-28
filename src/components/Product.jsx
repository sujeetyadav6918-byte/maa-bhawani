import { useEffect, useState } from "react";
import { ref, onValue, update, get } from "firebase/database";
import { db } from "../firebase";

const WHATSAPP = "918928638767";

export default function Products() {
  const [products, setProducts] = useState([]);
  const shopName = localStorage.getItem("shopName");

  useEffect(() => {
    const productsRef = ref(db, "products");
    onValue(productsRef, (snap) => {
      const list = [];
      snap.forEach((c) => list.push({ id: c.key, ...c.val() }));
      setProducts(list);
    });
  }, []);

  const changeQty = async (id, d) => {
    const r = ref(db, `products/${id}`);
    const s = await get(r);
    let q = (s.val().qty || 0) + d;
    if (q < 0) q = 0;
    update(r, { qty: q });
  };

  const orderNow = () => {
    let msg = `Shop: ${shopName}%0AOrder:%0A`;
    let ok = false;

    products.forEach((p) => {
      if (p.qty > 0 && p.stock) {
        msg += `${p.name} - ${p.qty} Box%0A`;
        ok = true;
      }
    });

    if (!ok) return alert("Select product");

    window.open(`https://wa.me/${WHATSAPP}?text=${msg}`);
  };

  return (
    <div className="box">
      <h3>Order Products</h3>

      {products.map((p) => (
        <div key={p.id} className={`product ${!p.stock && "disabled"}`}>
          <div>
            {p.name}
            {!p.stock && <div className="out">Out of Stock</div>}
          </div>
          <div>
            {p.stock ? (
              <>
                <button onClick={() => changeQty(p.id, -1)}>-</button>
                {p.qty || 0}
                <button onClick={() => changeQty(p.id, 1)}>+</button>
              </>
            ) : "--"}
          </div>
        </div>
      ))}

      <br />
      <button className="main" onClick={orderNow}>
        ORDER NOW (WhatsApp)
      </button>
    </div>
  );
}
