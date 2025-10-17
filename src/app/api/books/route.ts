import { NextRequest, NextResponse } from "next/server";
import { getBooks, createBook } from '@/controllers/BookController';

export async function GET(req: NextRequest){
    try {
        const url = new URL(req.url);
        const search = url.searchParams.get('search') || undefined;
        const data = await getBooks(search);
        return NextResponse.json({ success: true, data });
    } catch (error) {
        return NextResponse.json({ success: false, error: String(error) });
    }
}

export async function POST(req: NextRequest){
    try {
        const body = await req.json();
        const newBook = await createBook(body);
        return NextResponse.json({ success: true, data: newBook });
    } catch (error) {
        return NextResponse.json({ success: false, error: String(error) });
    }
}
