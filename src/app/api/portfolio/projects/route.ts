import { NextRequest, NextResponse } from 'next/server';
import { getProjects, addProject } from '../../../../data/portfolioService';
import { Project } from '../../../../types';

// GET /api/portfolio/projects - Get all projects
export async function GET() {
  try {
    const projects = await getProjects();
    return NextResponse.json({ success: true, data: projects });
  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}

// POST /api/portfolio/projects - Add new project
export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as Omit<Project, 'id'>;

    // Basic validation
    if (!body || !body.title || !body.description || !body.type) {
      return NextResponse.json(
        { success: false, error: 'Title, description, and type are required' },
        { status: 400 }
      );
    }

    const newProject = await addProject(body);
    if (!newProject) {
      return NextResponse.json(
        { success: false, error: 'Failed to add project' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: newProject }, { status: 201 });
  } catch (error) {
    console.error('Error adding project:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add project' },
      { status: 500 }
    );
  }
}