import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { clearAuth, selectUser } from '../../store/authSlice';

const navItems = [
  { to: '/dashboard', label: 'Overview', roles: ['ADMIN'] },
  { to: '/dashboard/sales', label: 'Sales', roles: ['ADMIN', 'SALES'] },
  { to: '/dashboard/sanction', label: 'Sanction', roles: ['ADMIN', 'SANCTION'] },
  { to: '/dashboard/disbursement', label: 'Disbursement', roles: ['ADMIN', 'DISBURSEMENT'] },
  { to: '/dashboard/collection', label: 'Collection', roles: ['ADMIN', 'COLLECTION'] },
];

/**
 * Shared shell layout for all dashboard pages.
 * @param {{ title: string, children: React.ReactNode }} props
 */
export function DashboardShell({ title, children }) {
  const user = useSelector(selectUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const visibleItems = user
    ? navItems.filter((item) => item.roles.includes(user.role))
    : [];

  function logout() {
    dispatch(clearAuth());
    navigate('/auth/login', { replace: true });
  }

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-8">
      <header className="flex flex-col gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase text-teal-700">Operations Dashboard</p>
          <h1 className="mt-1 text-3xl font-semibold text-slate-950">{title}</h1>
          <p className="mt-1 text-sm text-slate-600">
            {user?.email} · {user?.role}
          </p>
        </div>
        <button
          className="w-fit rounded-md border border-slate-300 px-3 py-2 text-sm font-medium"
          onClick={logout}
        >
          Logout
        </button>
      </header>
      <nav className="mt-5 flex flex-wrap gap-2">
        {visibleItems.map((item) => (
          <Link
            className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium"
            to={item.to}
            key={item.to}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="mt-6">{children}</div>
    </main>
  );
}
