import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Questionnaire from '@/models/Questionnaire';

export async function GET() {
  try {
    await connectDB();
    const questionnaires = await Questionnaire.find({ isActive: true }).sort({ createdAt: -1 });
    return NextResponse.json(questionnaires);
  } catch (error) {
    console.error('Error fetching questionnaires:', error);
    return NextResponse.json({ error: 'Failed to fetch questionnaires' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    
    const questionnaire = new Questionnaire({
      title: body.title,
      description: body.description,
      isActive: true
    });

    await questionnaire.save();
    return NextResponse.json(questionnaire, { status: 201 });
  } catch (error) {
    console.error('Error creating questionnaire:', error);
    return NextResponse.json({ error: 'Failed to create questionnaire' }, { status: 500 });
  }
}