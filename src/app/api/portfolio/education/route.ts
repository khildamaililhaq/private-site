import { NextRequest, NextResponse } from 'next/server';
import { getEducation, addEducation } from '../../../../data/portfolioService';
import { Education } from '../../../../types';

// GET /api/portfolio/education - Get all education
export async function GET() {
  try {
    const education = await getEducation();
    return NextResponse.json({ success: true, data: education });
  } catch (error) {
    console.error('Error fetching education:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch education' },
      { status: 500 }
    );
  }
}

// POST /api/portfolio/education - Add new education
export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as Omit<Education, 'id'>;

    // Basic validation
    if (!body || !body.institution || !body.degree || !body.field || !body.startDate) {
      return NextResponse.json(
        { success: false, error: 'Institution, degree, field, and start date are required' },
        { status: 400 }
      );
    }

    const newEducation = await addEducation(body);
    if (!newEducation) {
      return NextResponse.json(
        { success: false, error: 'Failed to add education' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: newEducation }, { status: 201 });
  } catch (error) {
    console.error('Error adding education:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add education' },
      { status: 500 }
    );
  }
}