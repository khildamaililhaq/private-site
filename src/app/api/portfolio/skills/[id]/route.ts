import { NextRequest, NextResponse } from 'next/server';
import { updateSkill, deleteSkill } from '../../../../../data/portfolioService';
import { Skill } from '../../../../../types';

// PUT /api/portfolio/skills/[id] - Update a skill
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json() as Skill;

    // Basic validation
    if (!body || !body.name || !body.category || !body.level) {
      return NextResponse.json(
        { success: false, error: 'Name, category, and level are required' },
        { status: 400 }
      );
    }

    const updatedSkill: Skill = { ...body, id };
    const success = await updateSkill(id, updatedSkill);

    if (!success) {
      return NextResponse.json(
        { success: false, error: 'Failed to update skill' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: updatedSkill });
  } catch (error) {
    console.error('Error updating skill:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update skill' },
      { status: 500 }
    );
  }
}

// DELETE /api/portfolio/skills/[id] - Delete a skill
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const success = await deleteSkill(id);

    if (!success) {
      return NextResponse.json(
        { success: false, error: 'Failed to delete skill' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: 'Skill deleted successfully' });
  } catch (error) {
    console.error('Error deleting skill:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete skill' },
      { status: 500 }
    );
  }
}