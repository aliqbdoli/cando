import { NextResponse } from "next/server";


export async function GET(request) {

    try
    {
        return NextResponse.json({message:'hello'},{status:200});
    }
    catch(err)
    {
        return NextResponse.json({message:'error'},{status:400});

    }
    
}