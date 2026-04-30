// src/components/Teams.jsx
import React, { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, query, where, serverTimestamp, onSnapshot } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import { db } from '../lib/firebase'; // adjust path if needed
import { useAuth } from '../context/AuthContext'; // adjust path
import { Users, Search, Filter } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export default function Teams() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]); // all requests related to current user (sent or received)
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [sendingTo, setSendingTo] = useState(null);

  useEffect(() => {
    if (!user) return;

    // fetch all other users (simple snapshot once)
    const fetchUsers = async () => {
      try {
        const usersRef = collection(db, 'users');
        const snapshot = await getDocs(usersRef);
        const usersData = snapshot.docs
          .filter(doc => doc.id !== user.uid)
          .map(doc => ({ uid: doc.id, ...doc.data() }));
        setUsers(usersData);
      } catch (err) {
        console.error('fetchUsers error', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();

    // realtime listener for teamRequests where current user is sender or receiver
    const requestsRef = collection(db, 'teamRequests');
    const q = query(
      requestsRef,
      // we can't use OR in getDocs easily — use two listeners, or fetch all and filter client-side
    );

    // simpler: listen to all requests and filter locally (for small scale)
    const unsub = onSnapshot(requestsRef, snap => {
      const all = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      const mine = all.filter(r => r.senderId === user.uid || r.receiverId === user.uid);
      setRequests(mine);
    }, err => console.error('requests snapshot err', err));

    return () => unsub();
  }, [user]);

  // helper to check request status between current user and target
  const getRequestBetween = (targetUid) => {
    return requests.find(r =>
      (r.senderId === user.uid && r.receiverId === targetUid) ||
      (r.senderId === targetUid && r.receiverId === user.uid)
    );
  };

  const handleConnect = async (targetUser) => {
    if (!user) return;
    const existing = getRequestBetween(targetUser.uid);
    if (existing) {
      toast(`Request already ${existing.status}`, { icon: 'ℹ️' });
      return;
    }

    setSendingTo(targetUser.uid);
    try {
      const requestsRef = collection(db, 'teamRequests');
      const payload = {
        senderId: user.uid,
        senderName: user.displayName || null,
        senderPhoto: user.photoURL || null,
        receiverId: targetUser.uid,
        receiverName: targetUser.displayName || null,
        receiverPhoto: targetUser.photoURL || null,
        status: 'pending',
        message: `Hi ${targetUser.displayName || 'there'}, let's team up!`,
        createdAt: serverTimestamp()
      };

      await addDoc(requestsRef, payload);
      toast.success('Request sent');
      // onSnapshot will update `requests` so UI changes to Pending automatically
    } catch (err) {
      console.error('send request err', err);
      toast.error('Failed to send request');
    } finally {
      setSendingTo(null);
    }
  };

  const filteredUsers = users.filter(u =>
    !searchTerm || u.displayName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.skills?.some(s => s.name?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (loading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>;

  return (
    <div className="mt-20 min-h-screen p-6  bg-purple-300/20 ">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-purple-800">Find Teammates</h1>
        <Link to="/create-team" className="bg-purple-800 hover:bg-purple-400 text-white px-4 py-2 rounded-lg flex items-center">
          <Users className="mr-2 w-5 h-5" /> Create Team
        </Link>
      </motion.div>

      <div className="bg-white p-4 rounded-lg shadow mb-8 flex items-center gap-2">
        <Search className="text-gray-400 w-5 h-5" />
        <input className="flex-1 outline-none" placeholder="Search by name or skill..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
        <Filter className="text-gray-400 w-5 h-5" />
      </div>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {filteredUsers.map(targetUser => {
          const request = getRequestBetween(targetUser.uid);
          const status = request?.status || null;
          return (
            <div key={targetUser.uid} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  {targetUser.photoURL ? <img src={targetUser.photoURL} alt="" className="w-12 h-12 rounded-full" /> :
                    <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center"> <Users className="w-6 h-6 text-gray-400" /> </div>}
                  <div className="ml-3">
                    <h3 className="font-semibold">{targetUser.displayName}</h3>
                    <p className="text-sm text-gray-500 capitalize">{targetUser.experience || 'beginner'} Developer</p>
                  </div>
                </div>

                <button
                  onClick={() => handleConnect(targetUser)}
                  disabled={sendingTo === targetUser.uid || status === 'pending' || status === 'accepted'}
                  className={`px-3 py-1 rounded ${status === 'accepted' ? 'bg-green-500 text-white' : 'bg-purple-600 text-white' }`}
                >
                  {sendingTo === targetUser.uid ? 'Sending...' : status === 'pending' ? 'Pending' : status === 'accepted' ? 'Connected' : 'Connect'}
                </button>
              </div>

              {targetUser.bio && <p className="text-sm text-gray-600 mb-4 line-clamp-3">{targetUser.bio}</p>}

              <div className="flex flex-wrap gap-2">
                {targetUser.skills?.map((skill, i) => (
                  <span key={i} className="px-2 py-1 rounded bg-gray-100 text-xs">{skill.name}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

