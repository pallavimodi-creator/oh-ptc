import { Outlet } from 'react-router-dom';
import { BottomNav } from './BottomNav';

/**
 * Public layout — the parent–toddler club calendar and session plans are
 * open to everyone, no sign-in required. (The login/roles backend was
 * retired; session content is bundled in the app, so no auth gate is
 * needed to read it. Admin/scheduler/trainer tools remain in the code but
 * are no longer surfaced in the public nav.)
 */
export function AppLayout() {
  return (
    <div className="min-h-screen pb-20">
      <Outlet />
      <BottomNav />
    </div>
  );
}
