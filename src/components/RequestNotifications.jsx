// src/components/RequestNotifications.jsx
import React, { useEffect, useState } from 'react';
import { collection, query, where, onSnapshot, updateDoc, doc, serverTimestamp, increment } from 'firebase/firestore';
import { Bell } from 'lucide-react';
import { db } from '../lib/firebase'; // adjust path
import { useAuth } from '../context/AuthContext';
import { Button } from './ui/Button';
import toast from 'react-hot-toast';

export default function RequestNotifications() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!user) return;
    const requestsRef = collection(db, 'teamRequests');
    const q = query(requestsRef, where('receiverId', '==', user.uid));

    const unsub = onSnapshot(q, snap => {
      const arr = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setRequests(arr);
    }, err => console.error('requests snapshot err', err));

    return () => unsub();
  }, [user]);

  const acceptRequest = async (req) => {
    try {
      const reqRef = doc(db, 'teamRequests', req.id);
      await updateDoc(reqRef, { status: 'accepted', acceptedAt: serverTimestamp() });

      // OPTIONAL: increment connections counter on both users
      const senderRef = doc(db, 'users', req.senderId);
      const receiverRef = doc(db, 'users', req.receiverId);
      await updateDoc(senderRef, { connections: increment(1) });
      await updateDoc(receiverRef, { connections: increment(1) });

      toast.success('Request accepted');
    } catch (err) {
      console.error('accept err', err);
      toast.error('Failed to accept');
    }
  };

  const rejectRequest = async (req) => {
    try {
      const reqRef = doc(db, 'teamRequests', req.id);
      await updateDoc(reqRef, { status: 'rejected', rejectedAt: serverTimestamp() });
      toast('Request rejected');
    } catch (err) {
      console.error('reject err', err);
      toast.error('Failed to reject');
    }
  };

  return (
    <div className="relative">
      <Button variant="ghost" onClick={() => setOpen(o => !o)}>
        <Bell className="h-5 w-5" />
        {requests.length > 0 && <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-xs text-white flex items-center justify-center">{requests.length}</span>}
      </Button>

      {open && (
        <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-lg py-2 z-50">
          {requests.length === 0 && <div className="p-4 text-sm text-gray-500">No requests</div>}
          {requests.map(req => (
            <div key={req.id} className="px-4 py-3 hover:bg-gray-50 border-b last:border-b-0">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  {req.senderPhoto ? <img src={req.senderPhoto} className="w-8 h-8 rounded-full" /> : <div className="w-8 h-8 rounded-full bg-gray-200" />}
                  <div>
                    <div className="font-medium">{req.senderName}</div>
                    <div className="text-xs text-gray-500">wants to connect</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => acceptRequest(req)}>Accept</Button>
                  <Button size="sm" variant="outline" onClick={() => rejectRequest(req)}>Reject</Button>
                </div>
              </div>
              <div className="text-sm text-gray-600">{req.message}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
