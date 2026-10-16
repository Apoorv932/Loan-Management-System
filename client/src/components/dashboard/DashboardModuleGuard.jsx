import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { selectUser } from '../../store/authSlice';
import { dashboardModuleByRole } from '../../lib/auth';

/**
 * Wraps dashboard pages. Redirects if the user doesn't have an allowed role.
 * @param {{ allowedRoles: string[], children: React.ReactNode }} props
 */
export function DashboardModuleGuard({ allowedRoles, children }) {
  const user = useSelector(selectUser);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/auth/login', { replace: true });
      return;
    }
    if (user.role === 'BORROWER') {
      navigate('/borrower', { replace: true });
      return;
    }
    if (!allowedRoles.includes(user.role)) {
      navigate(dashboardModuleByRole[user.role], { replace: true });
    }
  }, [user, allowedRoles, navigate]);

  if (!user || !allowedRoles.includes(user.role)) {
    return (
      <main className="mx-auto min-h-screen max-w-5xl px-6 py-10">
        <p className="text-slate-600">Checking access...</p>
      </main>
    );
  }

  return children;
}
