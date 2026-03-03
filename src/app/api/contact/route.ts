import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    // Log the submission (replace with actual email service if needed)
    console.log('📬 Nouveau message ATIKA:', body)

    // Optional: send to email via nodemailer, resend, etc.
    // For now, mock success
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Erreur serveur' }, { status: 500 })
  }
}
