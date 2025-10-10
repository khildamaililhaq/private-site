import { NextRequest, NextResponse } from 'next/server';
import { getAllPortfolioData } from '../../../data/portfolioService';
import { PortfolioData } from '../../../types';

// GET /api/portfolio - Get all portfolio data
export async function GET() {
  try {
    const data = await getAllPortfolioData();
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Error fetching portfolio data:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch portfolio data' },
      { status: 500 }
    );
  }
}