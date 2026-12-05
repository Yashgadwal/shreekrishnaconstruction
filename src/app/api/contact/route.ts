import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

interface InquiryData {
  id: string;
  fullName: string;
  phone: string;
  propertyName?: string;
  propertySlug?: string;
  message?: string;
  receivedAt: string;
  userAgent?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, phone, propertyName, propertySlug, message } = body;

    // Server-side validation
    if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid full name (minimum 2 characters).' },
        { status: 400 }
      );
    }

    const cleanPhone = (phone || '').replace(/[\s-]/g, '');
    if (!/^\d{10}$/.test(cleanPhone)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid 10-digit Indian phone number.' },
        { status: 400 }
      );
    }

    const inquiryId = `inq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const newInquiry: InquiryData = {
      id: inquiryId,
      fullName: fullName.trim(),
      phone: cleanPhone,
      propertyName: propertyName?.trim() || 'General Inquiry',
      propertySlug: propertySlug || '',
      message: message?.trim() || '',
      receivedAt: new Date().toISOString(),
      userAgent: req.headers.get('user-agent') || 'Unknown',
    };

    // Save to persistent JSON storage file
    const dataDir = path.join(process.cwd(), 'src', 'data');
    const filePath = path.join(dataDir, 'inquiries.json');

    let inquiries: InquiryData[] = [];
    try {
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        if (fileContent.trim()) {
          inquiries = JSON.parse(fileContent);
        }
      }
    } catch {
      inquiries = [];
    }

    inquiries.push(newInquiry);

    // Write back atomically
    fs.writeFileSync(filePath, JSON.stringify(inquiries, null, 2), 'utf8');

    return NextResponse.json({
      success: true,
      message: 'Your inquiry has been successfully recorded.',
      inquiryId,
      timestamp: newInquiry.receivedAt,
    });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : 'Unknown server error';
    return NextResponse.json(
      { success: false, error: 'Internal server error while recording inquiry.', details: errorMessage },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), 'src', 'data', 'inquiries.json');
    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ success: true, count: 0, inquiries: [] });
    }
    const content = fs.readFileSync(filePath, 'utf8');
    const inquiries = JSON.parse(content || '[]');
    return NextResponse.json({
      success: true,
      count: inquiries.length,
      inquiries,
    });
  } catch {
    return NextResponse.json({ success: true, count: 0, inquiries: [] });
  }
}
