import { Link } from "react-router-dom";
function Home() {
  return (
    <div
      style={{
        backgroundImage: "url('https://images.apollo247.in/momandbaby/Adobe_Stock_869105712_442d38dc74/Adobe_Stock_869105712_442d38dc74.jpeg?tr=q-80,f-webp,w-400,dpr-3,c-at_max%201200w')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "90vh",
        width: "100%",
        textAlign: "center",
        color : "black",
        minHeight: "90vh",
        flexDirection: "column"
      }}
    >
      <div>
        <h1>🌿 Spice & Herbal Store</h1><br></br>
        <p>Pure • Natural • Organic Products</p><br></br>
        <Link to="/products">
            <button>Shop Now</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;