import { NextRequest, NextResponse } from "next/server";
import { getMembers, createMember } from '@/controllers/MemberController';

export async function GET(){
    try{
        const data = await getMembers();
        return NextResponse.json({ success:true, data });
    }catch(error){
        return NextResponse.json({ success:false, error: String(error) });
    }
}

export async function POST(req: NextRequest){
    try{
        const body = await req.json();
        const member = await createMember(body);
        return NextResponse.json({ success:true, data: member });
    }catch(error){
        return NextResponse.json({ success:false, error: String(error) });
    }
}
