import prisma from "@/lib/prisma"
import { NextResponse } from "next/server";

 export async function GET(_, { params }) {
    const { id } = await params
    const student = await prisma.ppStudent.findUnique({
        where :{
            id:+id,
        },
    });
    return NextResponse.json({
        status:200,
        message: `get user ${id} successfully`,
        payload:student
    })
 }

  export async function DELETE(_, { params }) {
    const { id } = await params
    const rmStudent = await prisma.ppStudent.delete({
        where :{
            id:+id,
        },
    });
    return NextResponse.json({
        status:200,
        message: `delete user id ${id} successfully`,
        payload:null
    })
 }

 export async function PUT(request, {params}){
    const body = await request.json()
    const {id} = await params
    const update = await prisma.ppStudent.update({
        where :{
            id : +id
        },
        data:{
            name : body.name,
            gender: body.gender,
            email:body.email
        }
    })
    return NextResponse.json({
        status: 200,
        message:`UPDATE STUDENT ID ${id} SUCCESSFUL`,
        payload: update
    })

 }