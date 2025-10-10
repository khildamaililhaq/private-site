import { NextRequest, NextResponse } from 'next/server';
import { getContact, updateContact } from '../../../../data/portfolioService';
import { Contact } from '../../../../types';

// GET /api/portfolio/contact - Get contact data
export async function GET() {
  try {
    const contact = await getContact();
    if (!contact) {
      return NextResponse.json(
        { success: false, error: 'Contact not found' },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: contact });
  } catch (error) {
    console.error('Error fetching contact:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch contact' },
      { status: 500 }
    );
  }
}

// PUT /api/portfolio/contact - Update contact data
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json() as Contact;

    // Basic validation
    if (!body || !body.email) {
      return NextResponse.json(
        { success: false, error: 'Email is required' },
        { status: 400 }
      );
    }

    const success = await updateContact(body);
    if (!success) {
      return NextResponse.json(
        { success: false, error: 'Failed to update contact' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: body });
  } catch (error) {
    console.error('Error updating contact:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update contact' },
      { status: 500 }
    );
  }
}