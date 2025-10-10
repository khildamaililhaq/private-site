import { NextRequest, NextResponse } from 'next/server';
import { getExperiences, addExperience } from '../../../../data/portfolioService';
import { Experience } from '../../../../types';

// GET /api/portfolio/experience - Get all experiences
export async function GET() {
  try {
    const experiences = await getExperiences();
    return NextResponse.json({ success: true, data: experiences });
  } catch (error) {
    console.error('Error fetching experiences:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch experiences' },
      { status: 500 }
    );
  }
}

// POST /api/portfolio/experience - Add new experience
export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as Omit<Experience, 'id'>;

    // Basic validation
    if (!body || !body.company || !body.position || !body.startDate || !body.description) {
      return NextResponse.json(
        { success: false, error: 'Company, position, start date, and description are required' },
        { status: 400 }
      );
    }

    const newExperience = await addExperience(body);
    if (!newExperience) {
      return NextResponse.json(
        { success: false, error: 'Failed to add experience' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: newExperience }, { status: 201 });
  } catch (error) {
    console.error('Error adding experience:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add experience' },
      { status: 500 }
    );
  }
}