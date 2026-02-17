import { NextResponse } from "next/server";

// TODO: Connect to database
// TODO: Add authentication check

export async function GET() {
  // TODO: Fetch projects from database
  // For now, return mock data
  return NextResponse.json({
    projects: [
      { id: "1", name: "Website Redesign", tasks: 12 },
      { id: "2", name: "Mobile App", tasks: 8 },
    ],
  });
}

export async function POST(request: Request) {
  const body = await request.json();

  // TODO: Validate input
  // TODO: Check user has permission to create in this workspace
  // TODO: Save to database

  return NextResponse.json({
    id: "new-project-id",
    name: body.name,
    created: true,
  });
}
