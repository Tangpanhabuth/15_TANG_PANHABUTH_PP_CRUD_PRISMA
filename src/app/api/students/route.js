import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

// const prisma = await prisma;

export async function GET(request) {
const {searchParams} = new URL(request.url)
const getName = searchParams.get("name")
const res = await prisma.ppStudent.findMany({
    where:{
        name :{
            contains:getName,
            mode:"insensitive"
        }
    }
}
)
return NextResponse.json({
        status:200,
        message:"search success",
        payload: res
    })
}

export async function POST(request) {

    const { name,gender,email} = await request.json()
    const student = await prisma.ppStudent.create({
        data:{
            name,gender,email
        }
    })

    return NextResponse.json({
        status:200,
        message:"create success",
        payload:student
    })
}