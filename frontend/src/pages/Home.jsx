import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import { useState } from "react";
import RateLimitedUI from "../components/RateLimitedUI";

// import axios from "axios";
import api from "../lib/axios";
import toast from "react-hot-toast";
import NoteCard from "../components/NoteCard";
import NotesNotFound from "../components/NotesNotFound";
const Home = () => {
  const [rateLimited, setrateLimited] = useState(false);
  const [notes, setnotes] = useState([]);
  const [loading, setloading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/notes");

        console.log(res.data);
        setnotes(res.data);
        setrateLimited(false);
      } catch (error) {
        console.log("Error finding data");
        if (error.response.status === 429) {
          setrateLimited(true);
        } else {
          toast.error("Failed to load notes");
        }
      } finally {
        setloading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      {rateLimited && <RateLimitedUI />}
      <div className="mx-auto max-w-7xl p-4 mt-6">
        {loading && (
          <div className=" text-center text-primary py-10">
            Loading Notes...
          </div>
        )}
        {notes.length === 0 && !rateLimited && <NotesNotFound />}
        {notes.length > 0 && !rateLimited && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} setnotes={setnotes} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
