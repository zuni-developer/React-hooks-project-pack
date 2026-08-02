import { useState } from "react";
import SearchBar from "./components/SearchBar";
import ProfileCard from "./components/ProfileCard";
import Loader from "./components/Loader";
import "./App.css";

export default function App() {
  const [query, setQuery] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUser = async () => {
    if (query.trim() === "") return;

    setLoading(true);
    setError("");
    setUser(null);

    try {
      const res = await fetch(`https://api.github.com/users/${query}`);
      if (!res.ok) {
        throw new Error(res.status === 404 ? "User not found" : "Something went wrong");
      }
      const data = await res.json();
      setUser(data);
    } 
    catch (err) {
      setError(err.message);
    } 
    finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <div className="container">

        <SearchBar
          value={query}
          onChange={setQuery}
          onSubmit={fetchUser}
          placeholder="Enter a GitHub username"
        />

        {loading && <Loader />}
        {error && <p className="error">{error}</p>}
        {!loading && !error && <ProfileCard user={user} />}
      </div>
    </div>
  );
}