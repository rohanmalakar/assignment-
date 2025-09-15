import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Submission from '@/models/Submission';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const questionnaireId = searchParams.get('questionnaireId');

    if (!questionnaireId) {
      return NextResponse.json({ error: 'questionnaireId is required' }, { status: 400 });
    }

    const submissions = await Submission.find({ questionnaireId }).sort({ submittedAt: -1 });
    return NextResponse.json(submissions);
  } catch (error) {
    console.error('Error fetching submissions:', error);
    return NextResponse.json({ error: 'Failed to fetch submissions' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    
    // Get client information
    const forwarded = request.headers.get('x-forwarded-for');
    const ip = forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip');
    const userAgent = request.headers.get('user-agent');

    const submission = new Submission({
      questionnaireId: body.questionnaireId,
      answers: body.answers,
      ipAddress: ip,
      userAgent: userAgent
    });

    await submission.save();
    return NextResponse.json(submission, { status: 201 });
  } catch (error) {
    console.error('Error creating submission:', error);
    return NextResponse.json({ error: 'Failed to create submission' }, { status: 500 });
  }
}