import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

// In-memory store (resets on server restart — fine for demo)
// In production, replace with a real database or SharePoint
const submissions: any[] = [];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validate required fields
    const required = ['full_name', 'dob', 'license_number', 'state_issued', 'policy_number'];
    for (const field of required) {
      if (!body[field] || !String(body[field]).trim()) {
        return NextResponse.json({ error: `Missing required field: ${field}` }, { status: 400 });
      }
    }

    // Generate submission ID — PolicyNumber-FirstName-LastName format (Chetan's naming convention)
    const nameParts = body.full_name.trim().split(' ');
    const firstName = nameParts[0] || 'Unknown';
    const lastName = nameParts[nameParts.length - 1] || 'Unknown';
    const submissionId = `${body.policy_number}-${firstName}-${lastName}`.replace(/\s+/g, '-').toUpperCase();

    const submission = {
      submission_id: submissionId,
      submitted_at: new Date().toISOString(),
      folder_name: submissionId, // This is the SharePoint folder name
      ...body,
    };

    submissions.unshift(submission);
    if (submissions.length > 100) submissions.pop();

    return NextResponse.json({
      success: true,
      submission_id: submissionId,
      folder_name: submissionId,
      message: 'Application submitted successfully',
      submitted_at: submission.submitted_at,
    });

  } catch (e: any) {
    return NextResponse.json({ error: 'Failed to process submission', details: e?.message }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json(submissions);
}
