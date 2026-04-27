"use client"
import { abs, evaluate, index } from "mathjs";

import { useFormik } from 'formik';
import React, { useState } from 'react';


export default function LU_decomposition() {

    const [Data, setData] = useState([]);

    const [X1, setX1] = useState(null);
    const [X2, setX2] = useState(null);
    const [X3, setX3] = useState(null);


    const [A11, setA11] = useState(null);
    const [A12, setA12] = useState(null);
    const [A13, setA13] = useState(null);
    const [A21, setA21] = useState(null);
    const [A22, setA22] = useState(null);
    const [A23, setA23] = useState(null);
    const [A31, setA31] = useState(null);
    const [A32, setA32] = useState(null);
    const [A33, setA33] = useState(null);


    const [B1, setB1] = useState(null);
    const [B2, setB2] = useState(null);
    const [B3, setB3] = useState(null);


    const [U11, setU11] = useState(null);
    const [U12, setU12] = useState(null);
    const [U13, setU13] = useState(null);
    const [U21, setU21] = useState(null);
    const [U22, setU22] = useState(null);
    const [U23, setU23] = useState(null);
    const [U31, setU31] = useState(null);
    const [U32, setU32] = useState(null);
    const [U33, setU33] = useState(null);


    const [L11, setL11] = useState(null);
    const [L12, setL12] = useState(null);
    const [L13, setL13] = useState(null);
    const [L21, setL21] = useState(null);
    const [L22, setL22] = useState(null);
    const [L23, setL23] = useState(null);
    const [L31, setL31] = useState(null);
    const [L32, setL32] = useState(null);
    const [L33, setL33] = useState(null);


    const [LC1, setLC1] = useState([]);
    const [LC2, setLC2] = useState([]);
    const [LC3, setLC3] = useState([]);

    const [UX1, setUX1] = useState([]);
    const [UX2, setUX2] = useState([]);
    const [UX3, setUX3] = useState([]);




    function sub(lolo) {
        console.log(lolo);

        clalc(lolo)

    }




    function clalc(lolo) {
        let iter = 1


        let X11 = parseFloat(lolo.X11)
        let X12 = parseFloat(lolo.X12)
        let X13 = parseFloat(lolo.X13)
        let X14 = parseFloat(lolo.X14)
        let X21 = parseFloat(lolo.X21)
        let X22 = parseFloat(lolo.X22)
        let X23 = parseFloat(lolo.X23)
        let X24 = parseFloat(lolo.X24)
        let X31 = parseFloat(lolo.X31)
        let X32 = parseFloat(lolo.X32)
        let X33 = parseFloat(lolo.X33)
        let X34 = parseFloat(lolo.X34)


        let steps = [];
        setA11(X11)
        setA12(X12)
        setA13(X13)
        setA21(X21)
        setA22(X22)
        setA23(X23)
        setA31(X31)
        setA32(X32)
        setA33(X33)

        setB1(X14)
        setB2(X24)
        setB3(X34)

        let b1=X14
        let b2=X24
        let b3=X34

        steps.push({
            iter,
            X11,
            X12,
            X13,
            X14,
            X21,
            X22,
            X23,
            X24,
            X31,
            X32,
            X33,
            X34,
        });

        let M21 = X21 / X11
        let M31 = X31 / X11

        X21 = X21 - M21 * X11
        X22 = X22 - M21 * X12
        X23 = X23 - M21 * X13
        X24 = X24 - M21 * X14

        X31 = X31 - M31 * X11
        X32 = X32 - M31 * X12
        X33 = X33 - M31 * X13
        X34 = X34 - M31 * X14

        iter++
        steps.push({
            iter,
            X11,
            X12,
            X13,
            X14,
            X21,
            X22,
            X23,
            X24,
            X31,
            X32,
            X33,
            X34,
        });

        let M32 = X32 / X22
        X31 = X31 - M32 * X21
        X32 = X32 - M32 * X22
        X33 = X33 - M32 * X23
        X34 = X34 - M32 * X24


        setL11(1)
        setL12(0)
        setL13(0)
        setL21(M21)
        setL22(1)
        setL23(0)
        setL31(M31)
        setL32(M32)
        setL33(1)



        let lc1 = b1;
        let lc2 = b2 - (M21 * lc1);
        let lc3 = b3 - M31 * lc1 - M32 * lc2;

        setLC1(lc1);
        setLC2(lc2);
        setLC3(lc3);

        let x3 = X34 / X33
        let x2 = (X24 - X23 * x3) / X22
        let x1 = (X14 - X13 * x3 - X12 * x2) / X11

        setX1(x1)
        setX2(x2)
        setX3(x3)

        iter++
        steps.push({
            iter,
            X11,
            X12,
            X13,
            X14,
            X21,
            X22,
            X23,
            X24,
            X31,
            X32,
            X33,
            X34,
        });


        setU11(X11)
        setU12(X12)
        setU13(X13)
        setU21(X21)
        setU22(X22)
        setU23(X23)
        setU31(X31)
        setU32(X32)
        setU33(X33)


        let ux3 = lc3 / X33;
        let ux2 = (lc2 - X23 * ux3) / X22;
        let ux1 = (lc1 - X12 * ux2 - X13 * ux3) / X11;

        setUX1(ux1)
        setUX2(ux2)
        setUX3(ux3)


        setData(steps);
    }


    const formik = useFormik({
        initialValues: {
            X11: "",
            X12: "",
            X13: "",
            X14: "",

            X21: "",
            X22: "",
            X23: "",
            X24: "",

            X31: "",
            X32: "",
            X33: "",
            X34: "",

        },

        onSubmit: sub

    })
    return (
        <>
            <div className='text-4xl ms-2'>
                LU Decomposition
            </div>
            <form onSubmit={formik.handleSubmit} >

                <div className='grid grid-cols-12 w-[40%] m-auto mt-19'>

                    <div className='col-span-2'>
                        <input
                            className='border-2 border-white ms-2 rounded w-10 h-10 text-center text-xl '
                            type="text"
                            name='X11'
                            id='X11'
                            value={formik.values.X11}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                        <label className='text-3xl mt-10' htmlFor="X11">X1</label>
                    </div>

                    <div className="col-span-1 text-2xl flex items-center justify-center"><div className="w-5">+</div></div>

                    <div className='col-span-2'>
                        <input
                            className='border-2 border-white ms-2 rounded w-10 h-10 text-center text-xl '
                            type="text"
                            name='X12'
                            id='X12'
                            value={formik.values.X12}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                        <label className='text-3xl mt-10' htmlFor="X12">X2</label>
                    </div>
                    <div className="col-span-1 text-2xl flex items-center justify-center"><div className="w-5">+</div></div>
                    <div className='col-span-2'>
                        <input
                            className='border-2 border-white ms-2 rounded w-10 h-10 text-center text-xl '
                            type="text"
                            name='X13'
                            id='X13'
                            value={formik.values.X13}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                        <label className='text-3xl mt-10' htmlFor="X13">X3</label>
                    </div>
                    <div className="col-span-1 text-2xl flex items-center justify-center"><div className="w-5">=</div></div>
                    <div className='col-span-2'>
                        <input
                            className='border-2 border-white ms-2 rounded w-10 h-10 text-center text-xl '
                            type="text"
                            name='X14'
                            id='X14'
                            value={formik.values.X14}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                        <label className='text-3xl mt-10' htmlFor="X14"></label>
                    </div>

                    <div className='col-span-2'>
                        <input
                            className='border-2 border-white ms-2 rounded w-10 h-10 text-center text-xl '
                            type="text"
                            name='X21'
                            id='X21'
                            value={formik.values.X21}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                        <label className='text-3xl mt-10' htmlFor="X21">X1</label>
                    </div>
                    <div className="col-span-1 text-2xl flex items-center justify-center"><div className="w-5">+</div></div>
                    <div className='col-span-2'>
                        <input
                            className='border-2 border-white ms-2 rounded w-10 h-10 text-center text-xl '
                            type="text"
                            name='X22'
                            id='X22'
                            value={formik.values.X22}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                        <label className='text-3xl mt-10' htmlFor="X22">X2</label>
                    </div>
                    <div className="col-span-1 text-2xl flex items-center justify-center"><div className="w-5">+</div></div>
                    <div className='col-span-2'>
                        <input
                            className='border-2 border-white ms-2 rounded w-10 h-10 text-center text-xl '
                            type="text"
                            name='X23'
                            id='X23'
                            value={formik.values.X23}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                        <label className='text-3xl mt-10' htmlFor="X23">X3</label>
                    </div>
                    <div className="col-span-1 text-2xl flex items-center justify-center"><div className="w-5">=</div></div>
                    <div className='col-span-2'>
                        <input
                            className='border-2 border-white ms-2 rounded w-10 h-10 text-center text-xl '
                            type="text"
                            name='X24'
                            id='X24'
                            value={formik.values.X24}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                        <label className='text-3xl mt-10' htmlFor="X24"></label>
                    </div>
                    <div className='col-span-2'>
                        <input
                            className='border-2 border-white ms-2 rounded w-10 h-10 text-center text-xl '
                            type="text"
                            name='X31'
                            id='X31'
                            value={formik.values.X31}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                        <label className='text-3xl mt-10' htmlFor="X31">X1</label>
                    </div>
                    <div className="col-span-1 text-2xl flex items-center justify-center"><div className="w-5">+</div></div>
                    <div className='col-span-2'>
                        <input
                            className='border-2 border-white ms-2 rounded w-10 h-10 text-center text-xl '
                            type="text"
                            name='X32'
                            id='X32'
                            value={formik.values.X32}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                        <label className='text-3xl mt-10' htmlFor="X32">X2</label>
                    </div>
                    <div className="col-span-1 text-2xl flex items-center justify-center"><div className="w-5">+</div></div>
                    <div className='col-span-2'>
                        <input
                            className='border-2 border-white ms-2 rounded w-10 h-10 text-center text-xl '
                            type="text"
                            name='X33'
                            id='X33'
                            value={formik.values.X33}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                        <label className='text-3xl mt-10' htmlFor="X33">X3</label>
                    </div>
                    <div className="col-span-1 text-2xl flex items-center justify-center"><div className="w-5">=</div></div>
                    <div className='col-span-2'>
                        <input
                            className='border-2 border-white ms-2 rounded w-10 h-10 text-center text-xl '
                            type="text"
                            name='X34'
                            id='X34'
                            value={formik.values.X34}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                        <label className='text-3xl mt-10' htmlFor="X34"></label>
                    </div>

                </div>

                <div className='flex justify-center mt-30 '>
                    <button type="submit" className='px-5 border-2 rounded hover:bg-gray-600'>CalC</button>
                </div>


            </form>


            <div className='mt-20 mx-8'>

                <div className='grid bg-gray-900 p-2 text-xl rounded-xl text-center  '>
                    solve
                </div>

                <div className=" p-2 text-2xl rounded-xl text-center border-x-2 border-b-2">

                    {Data.map((item, i) => (

                        <React.Fragment key={i}>


                            <div className="my-5">step {item.iter}</div>
                            <div className='grid grid-cols-11 m-auto p-2 text-2xl rounded-xl text-center  border-2 w-[40%]'>

                                <div className='col-span-2'>
                                    {item.X11.toFixed(2)}
                                </div>
                                <div className="col-span-1 text-2xl flex items-center justify-center"><div className="w-5">+</div></div>
                                <div className='col-span-2'>
                                    {item.X12.toFixed(2)}
                                </div>
                                <div className="col-span-1 text-2xl flex items-center justify-center"><div className="w-5">+</div></div>
                                <div className='col-span-2'>
                                    {item.X13.toFixed(2)}
                                </div>
                                <div className="col-span-1 text-2xl flex items-center justify-center"><div className="w-5">=</div></div>
                                <div className='col-span-2'>
                                    {item.X14.toFixed(2)}
                                </div>
                                <div className='col-span-2'>
                                    {item.X21.toFixed(2)}
                                </div>
                                <div className="col-span-1 text-2xl flex items-center justify-center"><div className="w-5">+</div></div>
                                <div className='col-span-2'>
                                    {item.X22.toFixed(2)}
                                </div>
                                <div className="col-span-1 text-2xl flex items-center justify-center"><div className="w-5">+</div></div>
                                <div className='col-span-2'>
                                    {item.X23.toFixed(2)}
                                </div>
                                <div className="col-span-1 text-2xl flex items-center justify-center"><div className="w-5">=</div></div>
                                <div className='col-span-2'>
                                    {item.X24.toFixed(2)}
                                </div>
                                <div className='col-span-2'>
                                    {item.X31.toFixed(2)}
                                </div>
                                <div className="col-span-1 text-2xl flex items-center justify-center"><div className="w-5">+</div></div>
                                <div className='col-span-2'>
                                    {item.X32.toFixed(2)}
                                </div>
                                <div className="col-span-1 text-2xl flex items-center justify-center"><div className="w-5">+</div></div>
                                <div className='col-span-2'>
                                    {item.X33.toFixed(2)}
                                </div>
                                <div className="col-span-1 text-2xl flex items-center justify-center"><div className="w-5">=</div></div>
                                <div className='col-span-2'>
                                    {item.X34.toFixed(2)}
                                </div>

                            </div>

                        </React.Fragment>

                    ))}

                    {(X1 == null && X2 == null && X3 == null ? null :
                        <div>

                            <div className="flex justify-center gap-x-7 my-4">
                                <div>X1={X1}</div>
                                <div>X2={X2}</div>
                                <div>X3={X3}</div>
                            </div>
                            <div className="flex">

                                <div className="w-[50%]">
                                    <div className=" grid grid-cols-6">
                                        <div className="col-span-6 my-7 justify-center">LC=B</div>
                                    </div>
                                    <div className="grid grid-cols-8  ">
                                        <div className="col-span-5 grid grid-cols-3 border-2 ms-20 me-5 rounded-xl">
                                            <div className="col-span-1">{L11}</div>
                                            <div className="col-span-1">{L12}</div>
                                            <div className="col-span-1">{L13}</div>
                                            <div className="col-span-1">{L21}</div>
                                            <div className="col-span-1">{L22}</div>
                                            <div className="col-span-1">{L23}</div>
                                            <div className="col-span-1">{L31}</div>
                                            <div className="col-span-1">{L32}</div>
                                            <div className="col-span-1">{L33}</div>
                                        </div>
                                        <div className="col-span-1 grid grid-cols-1 border-2 rounded-xl">
                                            <div className="col-span-1">C1</div>
                                            <div className="col-span-1">C2</div>
                                            <div className="col-span-1">C3</div>
                                        </div>

                                        <div className="col-span-1 grid grid-cols-1 items-center ">
                                            <div className="col-span-1">=</div>
                                        </div>
                                        <div className="col-span-1 grid grid-cols-1 border-2 rounded-xl">
                                            <div className="col-span-1">{B1}</div>
                                            <div className="col-span-1">{B2}</div>
                                            <div className="col-span-1">{B3}</div>
                                        </div>
                                    </div>
                                    <div className="flex justify-center gap-x-7 my-4">
                                        <div>LC1={LC1}</div>
                                        <div>LC2={LC2}</div>
                                        <div>LC3={LC3}</div>
                                    </div>
                                </div>



                                <div className="w-[50%]">
                                    <div className=" grid grid-cols-6">
                                        <div className="col-span-6 my-7 justify-center">UX=C</div>
                                    </div>
                                    <div className="grid grid-cols-8  ">
                                        <div className="col-span-5 grid grid-cols-3 border-2 ms-20 me-5 rounded-xl">
                                            <div className="col-span-1">{U11}</div>
                                            <div className="col-span-1">{U12}</div>
                                            <div className="col-span-1">{U13}</div>
                                            <div className="col-span-1">{U21}</div>
                                            <div className="col-span-1">{U22}</div>
                                            <div className="col-span-1">{U23}</div>
                                            <div className="col-span-1">{U31}</div>
                                            <div className="col-span-1">{U32}</div>
                                            <div className="col-span-1">{U33}</div>
                                        </div>
                                        <div className="col-span-1 grid grid-cols-1 border-2 rounded-xl">
                                            <div className="col-span-1">X1</div>
                                            <div className="col-span-1">X2</div>
                                            <div className="col-span-1">X3</div>
                                        </div>

                                        <div className="col-span-1 grid grid-cols-1 items-center ">
                                            <div className="col-span-1">=</div>
                                        </div>
                                        <div className="col-span-1 grid grid-cols-1 border-2 rounded-xl">
                                            <div className="col-span-1">{LC1}</div>
                                            <div className="col-span-1">{LC2}</div>
                                            <div className="col-span-1">{LC3}</div>
                                        </div>
                                    </div>
                                        <div className="flex justify-center gap-x-7 my-4">
                                            <div>UX1={UX1}</div>
                                            <div>UX2={UX2}</div>
                                            <div>UX3={UX3}</div>
                                        </div>
                                </div>
                            </div>
                        </div>

                    )}

                </div>



            </div>



        </>

    );
}


