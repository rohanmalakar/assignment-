import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Question from '@/models/Question';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const questionnaireId = searchParams.get('questionnaireId');

    if (!questionnaireId) {
      return NextResponse.json({ error: 'questionnaireId is required' }, { status: 400 });
    }

    const questions = await Question.find({ questionnaireId }).sort({ order: 1 });
    return NextResponse.json(questions);
  } catch (error) {
    console.error('Error fetching questions:', error);
    return NextResponse.json({ error: 'Failed to fetch questions' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    
    // Get the next order number for this questionnaire
    const lastQuestion = await Question.findOne({ 
      questionnaireId: body.questionnaireId 
    }).sort({ order: -1 });
    
    const nextOrder = lastQuestion ? lastQuestion.order + 1 : 1;

    const question = new Question({
      questionText: body.questionText,
      questionType: body.questionType,
      options: body.options || [],
      required: body.required || false,
      order: nextOrder,
      questionnaireId: body.questionnaireId
    });

    await question.save();
    return NextResponse.json(question, { status: 201 });
  } catch (error) {
    console.error('Error creating question:', error);
    return NextResponse.json({ error: 'Failed to create question' }, { status: 500 });
  }
}