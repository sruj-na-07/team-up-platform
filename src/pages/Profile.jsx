import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  doc,
  getDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,
  deleteDoc,
  arrayRemove,
} from 'firebase/firestore';
import { useAuth } from '@/context/AuthContext';
import { db } from '@/lib/firebase';
import { Button } from '@/components/ui/Button';
import {
  ChevronDown,
  ChevronUp,
  Trash2,
  PlusCircle,
  LineChart,
  Layout,
  Database,
  Phone,
  Palette,
  Code,
  Briefcase,
} from 'lucide-react';
import toast from 'react-hot-toast';

const skillCategories = [
  { id: 'frontend', label: 'Frontend', icon: <Layout className="h-5 w-5 text-blue-500" /> },
  { id: 'backend', label: 'Backend', icon: <Database className="h-5 w-5 text-green-500" /> },
  { id: 'mobile', label: 'Mobile', icon: <Phone className="h-5 w-5 text-purple-500" /> },
  { id: 'design', label: 'Design', icon: <Palette className="h-5 w-5 text-pink-500" /> },
  { id: 'product', label: 'Product', icon: <Code className="h-5 w-5 text-indigo-500" /> },
  { id: 'business', label: 'Business', icon: <Briefcase className="h-5 w-5 text-yellow-500" /> },
  { id: 'data', label: 'Data', icon: <LineChart className="h-5 w-5 text-red-500" /> },
];

const skillLevels = ['beginner', 'intermediate', 'advanced'];

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [userTeams, setUserTeams] = useState([]);
  const [profile, setProfile] = useState({});
  const [newSkill, setNewSkill] = useState({ name: '', level: 'beginner', category: 'frontend' });
  const [expandedSections, setExpandedSections] = useState({
    basicInfo: true,
    skills: true,
    socialLinks: true,
    teams: true,
  });
  const [previewProfile, setPreviewProfile] = useState(false);

  useEffect(() => {
    const fetchUserTeams = async () => {
      if (!user) return;
      try {
        const teamsRef = collection(db, 'teams');
        const teamsQuery = query(teamsRef, where('members', 'array-contains', user.uid));
        const snapshot = await getDocs(teamsQuery);
        const teamsData = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setUserTeams(teamsData);
      } catch (error) {
        console.error('Error fetching teams:', error);
      }
    };

    const fetchProfile = async () => {
      if (!user) return;
      try {
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const userData = docSnap.data();
          setProfile({
            ...userData,
            photoURL: user.photoURL || userData.photoURL,
            displayName: userData.displayName || user.displayName || '',
          });
        } else {
          setProfile({ photoURL: user.photoURL, displayName: user.displayName });
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserTeams();
    fetchProfile();
  }, [user]);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      const docRef = doc(db, 'users', user.uid);
      await updateDoc(docRef, profile);
      toast.success('Profile updated successfully');
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleAddSkill = () => {
    if (!newSkill.name) return;
    setProfile((prev) => ({
      ...prev,
      skills: [...(prev.skills || []), newSkill],
    }));
    setNewSkill({ name: '', level: 'beginner', category: 'frontend' });
  };

  const handleRemoveSkill = (index) => {
    setProfile((prev) => ({
      ...prev,
      skills: prev.skills?.filter((_, i) => i !== index),
    }));
  };

  const handleLeaveTeam = async (teamId) => {
    if (!user) return;
    try {
      const teamRef = doc(db, 'teams', teamId);
      await updateDoc(teamRef, { members: arrayRemove(user.uid) });
      setUserTeams((prev) => prev.filter((team) => team.id !== teamId));
      toast.success('Successfully left the team');
    } catch (error) {
      console.error('Error leaving team:', error);
      toast.error('Failed to leave team');
    }
  };

  const handleDeleteTeam = async (teamId) => {
    if (!user) return;
    try {
      const teamRef = doc(db, 'teams', teamId);
      const teamDoc = await getDoc(teamRef);
      if (teamDoc.exists() && teamDoc.data().createdBy === user.uid) {
        await deleteDoc(teamRef);
        setUserTeams((prev) => prev.filter((team) => team.id !== teamId));
        toast.success('Team deleted successfully');
      } else {
        toast.error('You do not have permission to delete this team');
      }
    } catch (error) {
      console.error('Error deleting team:', error);
      toast.error('Failed to delete team');
    }
  };

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const levelColors = {
    beginner: 'bg-green-100 text-green-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    advanced: 'bg-red-100 text-red-800',
  };

  const renderSkillLevelIndicator = (level) => (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${levelColors[level]}`}>
      {level.charAt(0).toUpperCase() + level.slice(1)}
    </span>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-pulse">
          <div className="h-10 bg-gray-300 w-64 mb-4 rounded"></div>
          <div className="h-6 bg-gray-200 w-48 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-16 sm:mt-20">
      <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8 p-4 sm:p-6 bg-purple- min-h-screen">
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-purple-800">Profile Settings</h1>
            <Button variant="outline" onClick={() => setPreviewProfile(!previewProfile)}>
              {previewProfile ? 'Edit Mode' : 'Preview Profile'}
            </Button>
          </div>

          {/* Basic Info Section */}
          <div
            onClick={() => toggleSection('basicInfo')}
            className="flex justify-between items-center cursor-pointer mb-4"
          >
            <h2 className="text-xl font-semibold text-gray-800">Basic Information</h2>
            {expandedSections.basicInfo ? <ChevronUp /> : <ChevronDown />}
          </div>
          {expandedSections.basicInfo && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Display Name</label>
                <input
                  type="text"
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
                  value={profile.displayName || ''}
                  onChange={(e) =>
                    setProfile((prev) => ({ ...prev, displayName: e.target.value }))
                  }
                  disabled={previewProfile}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Bio</label>
                <textarea
                  className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
                  value={profile.bio || ''}
                  onChange={(e) => setProfile((prev) => ({ ...prev, bio: e.target.value }))}
                  disabled={previewProfile}
                  placeholder="Write a short bio about yourself"
                />
              </div>
            </div>
          )}

          {/* Skills Section */}
          <div className="mt-8">
            <div
              onClick={() => toggleSection('skills')}
              className="flex justify-between items-center cursor-pointer mb-4"
            >
              <h2 className="text-xl font-semibold text-gray-800">Skills</h2>
              {expandedSections.skills ? <ChevronUp /> : <ChevronDown />}
            </div>
            {expandedSections.skills && (
              <>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                  {profile.skills?.map((skill, index) => (
                    <div
                      key={index}
                      className="p-3 bg-gray-100 rounded-lg flex items-center justify-between"
                    >
                      <div>
                        <p className="font-medium text-gray-700">{skill.name}</p>
                        {renderSkillLevelIndicator(skill.level)}
                      </div>
                      {!previewProfile && (
                        <button onClick={() => handleRemoveSkill(index)}>
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                {!previewProfile && (
                  <div className="flex flex-col sm:flex-row gap-4">
                    <input
                      type="text"
                      placeholder="Skill name"
                      className="flex-1 border rounded-lg p-2"
                      value={newSkill.name}
                      onChange={(e) =>
                        setNewSkill({ ...newSkill, name: e.target.value })
                      }
                    />
                    <select
                      className="border rounded-lg p-2"
                      value={newSkill.level}
                      onChange={(e) =>
                        setNewSkill({ ...newSkill, level: e.target.value })
                      }
                    >
                      {skillLevels.map((level) => (
                        <option key={level}>{level}</option>
                      ))}
                    </select>
                    <Button onClick={handleAddSkill}>
                      <PlusCircle className="mr-1 h-4 w-4" /> Add
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Teams Section */}
          <div className="mt-8">
            <div
              onClick={() => toggleSection('teams')}
              className="flex justify-between items-center cursor-pointer mb-4"
            >
              <h2 className="text-xl font-semibold text-gray-800">Your Teams</h2>
              {expandedSections.teams ? <ChevronUp /> : <ChevronDown />}
            </div>
            {expandedSections.teams && (
              <div className="space-y-4">
                {userTeams.length === 0 ? (
                  <p className="text-gray-500">You're not part of any teams yet.</p>
                ) : (
                  userTeams.map((team) => (
                    <div
                      key={team.id}
                      className="p-4 bg-gray-100 rounded-lg flex justify-between items-center"
                    >
                      <div>
                        <h3 className="font-medium text-gray-800">{team.name}</h3>
                        <p className="text-sm text-gray-500">{team.description}</p>
                      </div>
                      {!previewProfile && (
                        <div className="flex gap-2">
                          <Button variant="outline" onClick={() => handleLeaveTeam(team.id)}>
                            Leave
                          </Button>
                          <Button variant="destructive" onClick={() => handleDeleteTeam(team.id)}>
                            Delete
                          </Button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          {!previewProfile && (
            <div className="mt-8">
              <Button onClick={handleSave} disabled={saving}>
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
