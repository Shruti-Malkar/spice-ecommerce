import { Link } from "react-router-dom";

function Products() {
  const categories = [
    {
      name: "Spices",
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d"
    },
    {
      name: "Herbal Powders",
      image: "https://avedaayur.com/wp-content/uploads/2024/08/herbal-powder-thumb.webp"
    },
    {
      name: "Hair Care",
      image: "https://www.med7online.com/cdn/shop/articles/577149-6178196.jpg?v=1754042871"
    },
    {
      name: "Skincare",
      image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273"
    },
    {
      name: "Herbal Tea",
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93"
    }
  ];

  return (
    <div
      style={{
        padding: "60px 20px",
        textAlign: "center",
        minHeight: "90vh",
        background: "linear-gradient(to bottom, #f0fdf4, #ffffff)",
        backgroundImage : "url('https://media.istockphoto.com/id/1324693136/photo/beautiful-sakura-flower-petals-flying-on-white-background-banner-design.jpg?s=612x612&w=0&k=20&c=oLJ8cvPUkYAKnBw5HtDaab12fo8BbBlgM77t_XojMzE=')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <h1 style={{ fontSize: "42px", marginBottom: "40px" }}>
        Our Categories
      </h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "35px",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        {categories.map((cat, index) => (
          <Link
            key={index}
            to={`/products/${cat.name.toLowerCase().replace(" ", "")}`}
            style={{ textDecoration: "none", color: "black" }}
          >
            <div
              style={{
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
                cursor: "pointer",
                background: "white",
                width: "260px", // fixed width for consistent layout
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
            >
              <img
                src={cat.image}
                alt={cat.name}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                }}
              />
              <h3 style={{ padding: "15px", fontSize: "20px" }}>{cat.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Products;