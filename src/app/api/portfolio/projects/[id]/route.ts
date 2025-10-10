import { NextRequest, NextResponse } from 'next/server';
import { updateProject, deleteProject } from '../../../../../data/portfolioService';
import { Project } from '../../../../../types';

// PUT /api/portfolio/projects/[id] - Update a project
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json() as Project;

    // Basic validation
    if (!body || !body.title || !body.description || !body.type) {
      return NextResponse.json(
        { success: false, error: 'Title, description, and type are required' },
        { status: 400 }
      );
    }

    const updatedProject: Project = { ...body, id };
    const success = await updateProject(id, updatedProject);

    if (!success) {
      return NextResponse.json(
        { success: false, error: 'Failed to update project' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: updatedProject });
  } catch (error) {
    console.error('Error updating project:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update project' },
      { status: 500 }
    );
  }
}

// DELETE /api/portfolio/projects/[id] - Delete a project
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const success = await deleteProject(id);

    if (!success) {
      return NextResponse.json(
        { success: false, error: 'Failed to delete project' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Error deleting project:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete project' },
      { status: 500 }
    );
  }
}