/*const Hero = () => {
  return (
    <section className="bg-[#f6f9fc]">
      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-between gap-12">

        
        <div className="max-w-xl">
          <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
            Smart Shopping, <br /> Made Easy
          </h1>

          <p className="mt-4 text-lg font-semibold text-gray-600">
            Discover quality products at unbeatable prices.
          </p>

          <button className="mt-6 bg-[#23A6F0] text-white px-7 py-3 rounded-lg font-semibold hover:bg-blue-600 transition">
            Shop Now
          </button>
        </div>

        
        <img
          src="https://images.unsplash.com/photo-1606813902914-4b1a3b8a6d90"
          alt="Shopping"
          className="w-full md:w-1/2 rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
};

export default Hero;

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-[#eef5ff] via-[#f8fbff] to-[#e6f0ff]">
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">

        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
          Smart Shopping, <br /> Made Easy
        </h1>

        <p className="mt-6 text-lg font-semibold text-gray-600 max-w-2xl mx-auto">
          Discover quality products at unbeatable prices.
        </p>

        <button className="mt-8 bg-[#23A6F0] text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition">
          Shop Now
        </button>

      </div>
    </section>
  );
};

export default Hero;


const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-[#fff7ed] via-[#fffaf0] to-[#fef3c7]">

      

        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
          Smart Shopping, <br /> Made Easy
        </h1>

        <p className="mt-6 text-lg font-semibold text-gray-600 max-w-2xl mx-auto">
          Discover quality products at unbeatable prices.
        </p>

        <button className="mt-10 bg-[#23A6F0] text-white px-10 py-3 rounded-xl font-semibold hover:bg-blue-600 transition">
          Shop Now
        </button>

      </div>
    </section>
  );
};

export default Hero;

const Hero = () => {
  return (
    <section
      style={{
        background: "linear-gradient(135deg, #99b6e5, #cad6ef, #a8bbd9)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "120px 24px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "56px",
            fontWeight: "800",
            color: "#1f2937",
            lineHeight: "1.2",
          }}
        >
          Smart Shopping, <br /> Made Easy
        </h1>

        <p
          style={{
            marginTop: "20px",
            fontSize: "18px",
            fontWeight: "500",
            color: "#6b7280",
            maxWidth: "600px",
            marginInline: "auto",
          }}
        >
          Discover quality products at unbeatable prices.
        </p>

        <button
          style={{
            marginTop: "36px",
            backgroundColor: "#23A6F0",
            color: "white",
            padding: "14px 36px",
            borderRadius: "12px",
            fontSize: "16px",
            fontWeight: "600",
            border: "none",
            cursor: "pointer",
          }}
        >
          Shop Now
        </button>
      </div>
    </section>
  );
};

export default Hero;
*/
import HeroBg from "../../assets/Hero-bg.jpg";


const Hero = () => {
  return (
    <section
      style={{
        backgroundImage: `linear-gradient(
          rgba(0,0,0,0.45),
          rgba(0,0,0,0.45)
        ), url(${HeroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "140px 24px",
          textAlign: "center",
          color: "white",
        }}
      >
        <h1 style={{ fontSize: "56px", fontWeight: "800" }}>
          Smart Shopping, <br /> Made Easy
        </h1>

        <p style={{ marginTop: "20px", fontSize: "18px", opacity: 0.9 }}>
          Discover quality products at unbeatable prices.
        </p>

        <button
          style={{
            marginTop: "36px",
            backgroundColor: "#23A6F0",
            color: "white",
            padding: "14px 36px",
            borderRadius: "12px",
            fontSize: "16px",
            fontWeight: "600",
            border: "none",
            cursor: "pointer",
          }}
        >
          Shop Now
        </button>
      </div>
    </section>
  );
};

export default Hero;
