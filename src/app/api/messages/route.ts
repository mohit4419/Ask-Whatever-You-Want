import { NextRequest, NextResponse } from 'next/server';
import { getDB, saveDB, Message } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const recipientId = searchParams.get('recipientId');

    if (!recipientId) {
        return NextResponse.json({ error: 'recipientId is required' }, { status: 400 });
    }

    const db = getDB();
    const messages = db.messages.filter((m) => m.recipientId === recipientId.toLowerCase());

    // Return messages sorted by newest first
    return NextResponse.json({
        messages: messages.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    });
}

export async function POST(req: NextRequest) {
    const body = await req.json();
    const { recipientId, content } = body;

    if (!recipientId || !content) {
        return NextResponse.json({ error: 'recipientId and content are required' }, { status: 400 });
    }

    const db = getDB();
    const newMessage: Message = {
        id: uuidv4(),
        recipientId: recipientId.toLowerCase(),
        content,
        createdAt: new Date().toISOString(),
    };

    db.messages.push(newMessage);
    saveDB(db);

    return NextResponse.json({ success: true, message: newMessage });
}

export async function DELETE(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
        return NextResponse.json({ error: 'id is required' }, { status: 400 });
    }

    const db = getDB();
    db.messages = db.messages.filter((m) => m.id !== id);
    saveDB(db);

    return NextResponse.json({ success: true });
}
