import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [queryData, setQueryData] = useState("");
  const navigate = useNavigate(); //Navaigate to /search?query=Arrabiata

  const handleSubmit = (e) => {
    e.preventDefault();
    if (queryData.trim()) {
      navigate(`/search?query=${queryData}`);
      setQueryData(""); // clear the input
    }
  };
  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 20px",
        backgroundColor: "red", 
        color: "#fff",
       
        gap: "20px",
      }}
    >
       {/* Logo / Home Link */}
       <div>
      <Link to="/" style={{ color: "#fff", textDecoration: "none"}}>Home</Link>
      <Link to="/favorites" style={{color: "#fff", textDecoration: "none" }}>Favorite Recipes</Link>
       </div>
     

        {/* Search Form */}
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "5px" }}>
        <input
        
          type="text"
          placeholder="Search recipes..."
          value={queryData}
          onChange={(e) => setQueryData(e.target.value)}
          style={{  flexGrow: 1, padding: "5px", width: "200px" }}
        />
        <button type="submit" style={{ padding: "5px 10px" }}>
          Search
        </button>
      </form>
    </nav>
  );
}
