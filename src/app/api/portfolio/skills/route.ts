import { NextRequest, NextResponse } from 'next/server';
import { getSkills, addSkill } from '../../../../data/portfolioService';
import { Skill } from '../../../../types';

// GET /api/portfolio/skills - Get all skills
export async function GET() {
  try {
    const skills = await getSkills();
    return NextResponse.json({ success: true, data: skills });
  } catch (error) {
    console.error('Error fetching skills:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch skills' },
      { status: 500 }
    );
  }
}

// POST /api/portfolio/skills - Add a new skill
export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as Omit<Skill, 'id'>;

    // Basic validation
    if (!body || !body.name || !body.category || !body.level) {
      return NextResponse.json(
        { success: false, error: 'Name, category, and level are required' },
        { status: 400 }
      );
    }

    const newSkill = await addSkill(body);
    if (!newSkill) {
      return NextResponse.json(
        { success: false, error: 'Failed to add skill' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: newSkill }, { status: 201 });
  } catch (error) {
    console.error('Error adding skill:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add skill' },
      { status: 500 }
    );
  }
}