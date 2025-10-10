import { NextRequest, NextResponse } from 'next/server';
import { getProfile, updateProfile } from '../../../../data/portfolioService';
import { Profile } from '../../../../types';

// GET /api/portfolio/profile - Get profile data
export async function GET() {
  try {
    const profile = await getProfile();
    if (!profile) {
      return NextResponse.json(
        { success: false, error: 'Profile not found' },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: profile });
  } catch (error) {
    console.error('Error fetching profile:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch profile' },
      { status: 500 }
    );
  }
}

// PUT /api/portfolio/profile - Update profile data
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json() as Profile;

    // Basic validation
    if (!body || !body.name || !body.email) {
      return NextResponse.json(
        { success: false, error: 'Name and email are required' },
        { status: 400 }
      );
    }

    const success = await updateProfile(body);
    if (!success) {
      return NextResponse.json(
        { success: false, error: 'Failed to update profile' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: body });
  } catch (error) {
    console.error('Error updating profile:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update profile' },
      { status: 500 }
    );
  }
}