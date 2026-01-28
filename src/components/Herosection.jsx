// src/About.jsx
import image from "../assets/WhatsApp Image3.jpeg";


export default function Herosection() {
  return (
     <div
      style={{
        minHeight: "100vh",
        background: "#364646",
        padding: "100px 16px 40px",
        color: "white",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          background: "#020617",
          borderRadius: 16,
          padding: 20,
        }}
      >
        {/* IMAGE */}
        <img
          src={`${image}`}
          alt="Maa Bhawani Enterprises"
          style={{
            width: "100%",
            borderRadius: 12,
            marginBottom: 20,
            border: "2px solid #334155",
          }}
        />

        {/* TITLE */}
        <h1 style={{ fontSize: 28, fontWeight: "bold", marginBottom: 8 }}>
          Maa Bhawani Enterprises
        </h1>

        <p style={{ color: "#94a3b8", marginBottom: 20 }}>
          Wholesale of FMCG Products & Water Suppliers
        </p>

        {/* DESCRIPTION */}
        <p style={{ lineHeight: 1.7, marginBottom: 16 }}>
          <strong>Maa Bhawani Enterprises</strong> is a trusted wholesale supplier
          of FMCG products, cold drinks, and packaged drinking water. We serve
          retailers, shops, offices, and businesses with quality products at
          competitive prices.
        </p>

        <p style={{ lineHeight: 1.7, marginBottom: 16 }}>
          Our goal is to provide fast service, genuine brands, and reliable
          supply to our customers. Customer satisfaction and long-term
          relationships are our top priorities.
        </p>

        {/* DETAILS */}
        <div
          style={{
            background: "#020617",
            border: "1px solid #1f2937",
            borderRadius: 12,
            padding: 16,
            marginTop: 20,
          }}
        >
          <h3 style={{ marginBottom: 10 }}>Business Details</h3>

          <ul style={{ lineHeight: 1.8, color: "#e5e7eb" }}>
            <li>📦 Business Type: FMCG Wholesale Supplier</li>
            <li>🥤 Products: Cold Drinks, Soft Drinks, Water Jars</li>
            <li>🚚 Service: Bulk & Regular Supply</li>
            <li>📍 Location: Bhayandar (East), Thane</li>
            <li>📞 Contact: 9819448352</li>
          </ul>
        </div>

        {/* FOOT NOTE */}
        <p
          style={{
            marginTop: 24,
            fontSize: 13,
            color: "#94a3b8",
            textAlign: "center",
          }}
        >
          || श्री गणेशाय नमः ||
        </p>
      </div>
    </div>
    
  );
}
