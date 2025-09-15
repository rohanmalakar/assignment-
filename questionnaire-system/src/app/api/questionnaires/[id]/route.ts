import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Questionnaire from '@/models/Questionnaire';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const questionnaire = await Questionnaire.findById(params.id);
    
    if (!questionnaire) {
      return NextResponse.json({ error: 'Questionnaire not found' }, { status: 404 });
    }

    return NextResponse.json(questionnaire);
  } catch (error) {
    console.error('Error fetching questionnaire:', error);
    return NextResponse.json({ error: 'Failed to fetch questionnaire' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const body = await request.json();
    
    const questionnaire = await Questionnaire.findByIdAndUpdate(
      params.id,
      {
        title: body.title,
        description: body.description,
        isActive: body.isActive
      },
      { new: true }
    );

    if (!questionnaire) {
      return NextResponse.json({ error: 'Questionnaire not found' }, { status: 404 });
    }

    return NextResponse.json(questionnaire);
  } catch (error) {
    console.error('Error updating questionnaire:', error);
    return NextResponse.json({ error: 'Failed to update questionnaire' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const questionnaire = await Questionnaire.findByIdAndUpdate(
      params.id,
      { isActive: false },
      { new: true }
    );

    if (!questionnaire) {
      return NextResponse.json({ error: 'Questionnaire not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Questionnaire deactivated successfully' });
  } catch (error) {
    console.error('Error deleting questionnaire:', error);
    return NextResponse.json({ error: 'Failed to delete questionnaire' }, { status: 500 });
  }
}