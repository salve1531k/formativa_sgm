import { NextRequest, NextResponse } from "next/server";
import { getLoans, createLoan, returnLoan } from '@/controllers/LoanController';

export async function GET(req: NextRequest){
    try {
        const url = new URL(req.url);
        const overdue = url.searchParams.get('overdue') === 'true';
        const data = await getLoans(overdue);
        return NextResponse.json({ success: true, data });
    } catch (error) {
        return NextResponse.json({ success: false, error: String(error) });
    }
}

export async function POST(req: NextRequest){
    try {
        const body = await req.json();
        const { bookId, memberId, dataPrevistaDevolucao } = body;
        if(!bookId || !memberId || !dataPrevistaDevolucao) {
            return NextResponse.json({ success: false, error: 'Missing fields' });
        }
        const loan = await createLoan(bookId, memberId, new Date(dataPrevistaDevolucao));
        return NextResponse.json({ success: true, data: loan });
    } catch (error) {
        return NextResponse.json({ success: false, error: String(error) });
    }
}

export async function PUT(req: NextRequest){
    try {
        const body = await req.json();
        const { loanId } = body;
        if(!loanId) return NextResponse.json({ success:false, error:'loanId required' });
        const loan = await returnLoan(loanId);
        return NextResponse.json({ success:true, data: loan });
    } catch (error) {
        return NextResponse.json({ success:false, error: String(error) });
    }
}
