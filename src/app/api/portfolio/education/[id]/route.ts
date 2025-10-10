import { NextRequest, NextResponse } from 'next/server';
import { updateEducation, deleteEducation } from '../../../../../data/portfolioService';
import { Education } from '../../../../../types';

// PUT /api/portfolio/education/[id] - Update education
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json() as Education;

    // Basic validation
    if (!body || !body.institution || !body.degree || !body.field || !body.startDate) {
      return NextResponse.json(
        { success: false, error: 'Institution, degree, field, and start date are required' },
        { status: 400 }
      );
    }

    const updatedEducation: Education = { ...body, id };
    const success = await updateEducation(id, updatedEducation);

    if (!success) {
      return NextResponse.json(
        { success: false, error: 'Failed to update education' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: updatedEducation });
  } catch (error) {
    console.error('Error updating education:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update education' },
      { status: 500 }
    );
  }
}

// DELETE /api/portfolio/education/[id] - Delete education
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const success = await deleteEducation(id);

    if (!success) {
      return NextResponse.json(
        { success: false, error: 'Failed to delete education' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: 'Education deleted successfully' });
  } catch (error) {
    console.error('Error deleting education:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete education' },
      { status: 500 }
    );
  }
}