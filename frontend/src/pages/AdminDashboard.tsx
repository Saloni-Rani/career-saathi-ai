import API_BASE_URL from '../api';

import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  GraduationCap,
  UserCheck,
  ClipboardList,
  BookOpen,
  ShieldCheck,
  ArrowLeft,
  Search,
  Filter,
} from 'lucide-react';

interface AdminStats {
  totalUsers: number;
  students: number;
  parents: number;
  counsellors: number;
  admins: number;
  verifiedUsers: number;
  unverifiedUsers: number;
  totalAssessments: number;
}

interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: string;
  isVerified: boolean;
  registeredAt: string;
  updatedAt: string;
  totalAssessments: number;
  totalRoadmaps: number;
}

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [verificationFilter, setVerificationFilter] = useState('all');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem('token');

        const response = await fetch(
          `${API_BASE_URL}/api/admin/dashboard`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load dashboard');
        }

        setStats(data.statistics);
        setUsers(data.users ?? []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Something went wrong'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        user.name.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search);

      const matchesRole =
        roleFilter === 'all' || user.role === roleFilter;

      const matchesVerification =
        verificationFilter === 'all' ||
        (verificationFilter === 'verified' && user.isVerified) ||
        (verificationFilter === 'unverified' && !user.isVerified);

      return matchesSearch && matchesRole && matchesVerification;
    });
  }, [users, searchTerm, roleFilter, verificationFilter]);

  const cards = stats
    ? [
        { label: 'Total Users', value: stats.totalUsers, icon: Users },
        { label: 'Students', value: stats.students, icon: GraduationCap },
        { label: 'Parents', value: stats.parents, icon: Users },
        { label: 'Counsellors', value: stats.counsellors, icon: UserCheck },
        { label: 'Admins', value: stats.admins, icon: ShieldCheck },
        { label: 'Verified Users', value: stats.verifiedUsers, icon: UserCheck },
        { label: 'Unverified Users', value: stats.unverifiedUsers, icon: Users },
        {
          label: 'Total Assessments',
          value: stats.totalAssessments,
          icon: ClipboardList,
        },
      ]
    : [];

  if (loading) {
    return (
      <div className="p-8 text-center">
        Loading admin dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center text-red-600">
        {error}
        <button
          onClick={() => navigate('/dashboard')}
          className="ml-4 text-teal-700 underline"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl">

        <button
          onClick={() => navigate('/dashboard')}
          className="mb-6 flex items-center gap-2 font-medium text-teal-700 hover:text-teal-900"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-slate-600">
            Monitor CareerSaathi AI users and platform activity.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.label}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">{card.label}</p>
                  <Icon className="h-6 w-6 text-teal-700" />
                </div>

                <p className="mt-3 text-3xl font-bold text-slate-900">
                  {card.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Registered Users */}
        <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <Users className="h-6 w-6 text-teal-700" />
            <div>
              <h2 className="text-xl font-semibold text-slate-900">
                Registered Users
              </h2>
              <p className="text-sm text-slate-500">
                View and filter user accounts and platform activity.
              </p>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="mb-6 grid gap-4 md:grid-cols-3">

            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>

            <div className="relative">
              <Filter
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="w-full appearance-none rounded-lg border border-slate-300 bg-white py-3 pl-10 pr-4 outline-none focus:border-teal-600"
              >
                <option value="all">All Roles</option>
                <option value="student">Students</option>
                <option value="parent">Parents</option>
                <option value="counsellor">Counsellors</option>
                <option value="admin">Admins</option>
              </select>
            </div>

            <select
              value={verificationFilter}
              onChange={(e) => setVerificationFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-teal-600"
            >
              <option value="all">All Verification Status</option>
              <option value="verified">Verified Only</option>
              <option value="unverified">Not Verified Only</option>
            </select>
          </div>

          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-slate-600">
              Showing {filteredUsers.length} of {users.length} users
            </p>

            <button
              onClick={() => {
                setSearchTerm('');
                setRoleFilter('all');
                setVerificationFilter('all');
              }}
              className="text-sm font-medium text-teal-700 hover:text-teal-900"
            >
              Clear Filters
            </button>
          </div>

          {/* Users Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="bg-slate-100 text-slate-600">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Verification</th>
                  <th className="px-4 py-3">Registered</th>
                  <th className="px-4 py-3">Assessments</th>
                  <th className="px-4 py-3">Roadmaps</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50">
                      <td className="px-4 py-4 font-medium text-slate-900">
                        {user.name}
                      </td>

                      <td className="px-4 py-4 text-slate-600">
                        {user.email}
                      </td>

                      <td className="px-4 py-4 capitalize text-slate-600">
                        {user.role}
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            user.isVerified
                              ? 'bg-green-100 text-green-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}
                        >
                          {user.isVerified ? 'Verified' : 'Not Verified'}
                        </span>
                      </td>

                      <td className="px-4 py-4 text-slate-600">
                        {new Date(user.registeredAt).toLocaleDateString()}
                      </td>

                      <td className="px-4 py-4 text-slate-600">
                        {user.totalAssessments}
                      </td>

                      <td className="px-4 py-4 text-slate-600">
                        {user.totalRoadmaps}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-8 text-center text-slate-500"
                    >
                      No users match your search or filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Platform Overview */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <BookOpen className="h-6 w-6 text-teal-700" />
            <h2 className="text-xl font-semibold text-slate-900">
              Platform Overview
            </h2>
          </div>

          <p className="mt-3 text-slate-600">
            User statistics and activity information are loaded from
            your CareerSaathi AI database.
          </p>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
