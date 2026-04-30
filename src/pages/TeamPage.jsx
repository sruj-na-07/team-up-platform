import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Button } from "@/components/ui/Button";

function TeamPage() {
  const { teamId } = useParams();
  const navigate = useNavigate();

  const [team, setTeam] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const teamRef = doc(db, "teams", teamId);
        const snapshot = await getDoc(teamRef);

        if (snapshot.exists()) {
          setTeam({ id: snapshot.id, ...snapshot.data() });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
  }, [teamId]);

  if (loading) return <p className="text-center mt-20">Loading team...</p>;
  if (!team) return <p className="text-center mt-20">Team not found</p>;

  return (
    <div className="mt-10 p-6 bg-white rounded-xl shadow-md">
      <h1 className="text-3xl font-bold">{team.name}</h1>
      <p className="text-gray-600 mt-2">{team.description || "No description"}</p>

      <Button 
        className="mt-5 bg-blue-600 text-white"
        onClick={() => navigate(`/team/${teamId}/chat`)}
      >
        Open Team Chat
      </Button>
    </div>
  );
}

export default TeamPage;
