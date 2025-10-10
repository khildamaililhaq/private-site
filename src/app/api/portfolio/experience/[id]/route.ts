import { NextRequest, NextResponse } from 'next/server';
import { updateExperience, deleteExperience } from '../../../../../data/portfolioService';
import { Experience } from '../../../../../types';

// PUT /api/portfolio/experience/[id] - Update experience
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json() as Experience;

    // Basic validation
    if (!body || !body.company || !body.position || !body.startDate || !body.description) {
      return NextResponse.json(
        { success: false, error: 'Company, position, start date, and description are required' },
        { status: 400 }
      );
    }

    const updatedExperience: Experience = { ...body, id };
    const success = await updateExperience(id, updatedExperience);

    if (!success) {
      return NextResponse.json(
        { success: false, error: 'Failed to update experience' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: updatedExperience });
  } catch (error) {
    console.error('Error updating experience:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update experience' },
      { status: 500 }
    );
  }
}

// DELETE /api/portfolio/experience/[id] - Delete experience
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const success = await deleteExperience(id);

    if (!success) {
      return NextResponse.json(
        { success: false, error: 'Failed to delete experience' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: 'Experience deleted successfully' });
  } catch (error) {
    console.error('Error deleting experience:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete experience' },
      { status: 500 }
    );
  }
}