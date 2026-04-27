"use client"
import { abs, evaluate, index } from "mathjs";

import { useFormik } from 'formik';
import React, { useState } from 'react';


export default function Cramer_Rule() {

    const [Data, setData] = useState([]);

    const [Z1, setZ1] = useState(null);
    const [Z2, setZ2] = useState(null);
    const [Z3, setZ3] = useState(null);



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


        let A = X11 * ((X22 * X33) - (X23 * X32)) - X12 * ((X21 * X33) - (X23 * X31)) + X13 * ((X21 * X32) - (X22 * X31))



        let steps = [];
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
            A
        });

        let C1 = X11
        let C2 = X21
        let C3 = X31

        X11 = X14
        X21 = X24
        X31 = X34

        let A1 = X11 * ((X22 * X33) - (X23 * X32)) - X12 * ((X21 * X33) - (X23 * X31)) + X13 * ((X21 * X32) - (X22 * X31))
        let z1 = A1 / A
        setZ1(z1)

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
            A: A1
        });

        X11 = C1
        X21 = C2
        X31 = C3

        C1 = X12
        C2 = X22
        C3 = X32

        X12 = X14
        X22 = X24
        X32 = X34

        let A2 = X11 * ((X22 * X33) - (X23 * X32)) - X12 * ((X21 * X33) - (X23 * X31)) + X13 * ((X21 * X32) - (X22 * X31))
        let z2 = A2 / A
        setZ2(z2)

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
            A: A2
        });

        X12 = C1
        X22 = C2
        X32 = C3

        C1 = X13
        C2 = X23
        C3 = X33

        X13 = X14
        X23 = X24
        X33 = X34

        let A3 = X11 * ((X22 * X33) - (X23 * X32)) - X12 * ((X21 * X33) - (X23 * X31)) + X13 * ((X21 * X32) - (X22 * X31))
        let z3 = A3 / A
        setZ3(z3)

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
            A: A3
        });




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
                Cramer Rule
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

                            <div className="grid grid-cols-3 items-center my-10">
                                <div className="col-span-1 ms-[80%] text-4xl">A{(i == 0 ? null : i)} =</div>

                                <div className='col-span-1 grid grid-cols-8 m-auto p-2 text-2xl rounded-xl text-center  border-2 '>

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


                                </div>
                                <div className="col-span-1 me-[77%] text-3xl">= {item.A}</div>
                            </div>


                        </React.Fragment>

                    ))}
                    {(Z1 == null || Z2 == null || Z3 == null ? null : <div className="flex justify-center gap-10 my-5">
                        <div >Z1={Z1.toFixed(2)}</div>
                        <div >Z2={Z2.toFixed(2)}</div>
                        <div >Z3={Z3.toFixed(2)}</div>
                    </div>)}


                </div>

            </div>


        </>
    );
}

;
