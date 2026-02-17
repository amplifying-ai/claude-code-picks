// TODO: This needs authentication - redirect if not logged in

export default function Dashboard() {
  // TODO: Fetch user's workspaces from database
  // TODO: Show recent activity

  return (
    <div>
      <h1>Dashboard</h1>

      {/* TODO: Workspace selector */}
      {/* TODO: Recent projects */}
      {/* TODO: Activity feed - might need real-time updates? */}

      <section>
        <h2>Your Workspaces</h2>
        <p>No workspaces yet. Create one to get started.</p>
        {/* TODO: Create workspace button */}
      </section>

      <section>
        <h2>Recent Activity</h2>
        {/* TODO: Pull from activity table in database */}
        <p>No recent activity.</p>
      </section>
    </div>
  );
}
