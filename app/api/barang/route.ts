//crud tb_barang
// create = post
// read = get
// update = put/patc
// delet = delete

// Buat fungsi read (get) data


import { prisma } from "@/lib/prisma";
import next from "next/dist/types";
import { NextRequest, NextResponse } from "next/server";

//buat fungsi (arrow fungsion) read (get) data
export const GET = async () => {
    // ambil data tb_barang
    const barang = await prisma.tb_barang.findMany();
    //jika barang tidak ditemukan
    if (barang.length === 0)
    {
        return NextResponse.json({
            success: false, 
            messege: "Data barang tidak di temukan",
            data: null,
            meta:{
            code : 404,
            total : barang.length 
        }
    });
    }


    //jika barang di temukan


    //tampilkan hasil respon
    return NextResponse.json({
        success: true, 
        messege: "Data barang berhasil di ambil",
        data: barang,
        meta:{
            code : 200,
            total : barang.length 
        },
    });
};

// buat fungsi untuk simpan data barang (post)

export const POST = async(request:NextRequest) => {
    //Inisialsisasi data (request)
    const body = await request.json();


    //cek kode barang ada atau tidak
    const check = await prisma.tb_barang.findUnique({
        where:{
            kode: body.kode,
        
        }
    })

    //jika kode barang sudah ada
    if (check)
    {
        //tampilkan hasil respon
        return NextResponse.json({
        succses: false,
        message:"data barang gagal disimpan ! (kode barang sudah ada)",
        meta: {
            code: 409,
        }
    }, { status: 409});
} 
    
    //jika kode barang belum ada
    //simpan data
    const save = await prisma.tb_barang.create({
        data : {
            kode:body.kode ,
            nama:body.nama ,
            harga:body.harga ,
            Stok:body.stok ,
            Keterangan:body.Keterangan , 
        },
    });

    //tampilkan hasil respon
    return NextResponse.json({
    succses: true,
    message:"data barang berhasil disimpan",
    data: save,
    meta: {
        code: 201,
    },
    },{status: 201});
};
