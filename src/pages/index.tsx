import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';
import { nanoid } from 'nanoid';

export const Route = createFileRoute('/')({
  component: IndexPage,
});

/**
 * Index page — immediately redirects to the editor with a new project ID.
 * In the desktop app there's no landing page; the editor IS the app.
 */
function IndexPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const projectId = nanoid(10);
    navigate({ to: '/editor/$projectId', params: { projectId } });
  }, [navigate]);

  return (
    <div className="bg-background flex h-screen w-screen items-center justify-center">
      <p className="text-muted-foreground text-sm animate-pulse">Loading editor…</p>
    </div>
  );
}
