"use client"
import React, { useState } from 'react';

export default function AddPage() {
//buat state unruk input angka
const [angka,setAngka]=useState("");

//buat fungsi untuk isi harga dan stok hanya angka
const handleinputAngka = (e: React.ChangeEvent<HTMLInputElement>) =>{
  const value = e.target.value;
  // ragex untuk hanya angka
  const ragex = /^[0-9]*$/;
  if (ragex.test(value)){
    setAngka (value);
  }
}



  return (
    <>
      <div className="text-xl font-bold mb-4"> Tambah Data Barang</div>
      {/* {area from tambah data} */}
      <div className="grid sm:grid-cols-2 grid-cols-1 gap-4">
        <div className="grid  grid-rows-2 -gap-2">
          <div> Kode barang</div>
          <div>
            <input
              type="text"
              placeholder="isi kode barang"
              maxLength={10}
              className="input w-full focus:outline-nano
        focus:border-sky-600 focus: ring-4 focus:ring-sky-700 transition-all duration-200"
            />
          </div>
        </div>

        <div>
          <div> Nama barang</div>
          <input
            type="text"
            placeholder="isi Nama barang"
            maxLength={10}
            className="input w-full focus:outline-nano
        focus:border-sky-600 focus: ring-4 focus:ring-sky-700 transition-all duration-200"
          />
          <div>Komponen Text</div>
        </div>

        <div>
          <div> Harga barang</div>
          <input
            type="text"
            placeholder="isi kode barang"
            maxLength={10}
            value={angka}
            onChange={handleinputAngka}
            className="input w-full focus:outline-nano
        focus:border-sky-600 focus: ring-4 focus:ring-sky-700 transition-all duration-200"
          />
          <div>Komponen Text</div>
        </div>
        <div>
          <div> Stok barang</div>
          <input
            type="text"
            placeholder="isi kode barang"
            maxLength={10}
            value={angka}
            onChange={handleinputAngka}
            className="input w-full focus:outline-nano
        focus:border-sky-600 focus: ring-4 focus:ring-sky-700 transition-all duration-200"
          />
          <div>Komponen Text</div>
        </div>
        <div>
          <div> Keterangan barang</div>
          <input
            type="text"
            placeholder="isi kode barang"
            maxLength={10}
            className="input w-full focus:outline-nano
        focus:border-sky-600 focus: ring-4 focus:ring-sky-700 transition-all duration-200"
          />
          <div>Komponen Text</div>
        </div>
      </div>

      {/* area tombol*/}
      <div className="my-5 flex sm:flex-row flex-col sm:gap-5 gep-3">
        <button className="btn btn-active btn-info sm:w-40 w-full">Simpan</button>
        <button className="btn btn-outline w-40 sm:w-40 w-full">Batal</button>
      </div>
    </>
  );
}