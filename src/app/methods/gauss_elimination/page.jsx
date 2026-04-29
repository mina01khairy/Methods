
"use client"
import { abs, evaluate, index } from "mathjs";

import { useFormik } from 'formik';
import React, { useState } from 'react';


export default function Gauss_Elimination() {

    const [Data, setData] = useState([]);

    const [X1, setX1] = useState(null);
    const [X2, setX2] = useState(null);
    const [X3, setX3] = useState(null);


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
            <div className='text-5xl ms-0 mt-2 max-sm:ms-[9%] max-lg:ms-0'>
                Gauss Elimination
            </div>
            <form onSubmit={formik.handleSubmit} >

                <div className='grid grid-cols-4 w-[30%] max-sm:w-[80%]  max-md:w-[40%] m-auto mt-19'>

                    <div className='col-span-1'>
                        <input
                            className='border-2 border-white ms-2 rounded w-10 h-10 text-center text-xl'
                            type="text"
                            name='X11'
                            id='X11'
                            value={formik.values.X11}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                    </div>

                    <div className='col-span-1'>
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
                    </div>

                    <div className='col-span-1'>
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
                    </div>

                    <div className='col-span-1'>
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
                    </div>

                    <div className='col-span-1'>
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
                    </div>

                    <div className='col-span-1'>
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
                    </div>

                    <div className='col-span-1'>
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
                    </div>

                    <div className='col-span-1'>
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
                    </div>
                    <div className='col-span-1'>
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
                    </div>

                    <div className='col-span-1'>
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
                    </div>

                    <div className='col-span-1'>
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
                    </div>

                    <div className='col-span-1'>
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
                    </div>

                </div>

                <div className='flex justify-center mt-30 '>
                    <button type="submit" className='px-5 border-2 rounded hover:bg-gray-600'>CalC</button>
                </div>


            </form>

            <div className='mt-20 mx-8 mb-10'>

                <div className='mt-20 grid bg-gray-900 p-2 text-xl w-[80%] mx-auto rounded-xl text-center '>
                    solve
                </div>

                <div className="rounded-2xl mx-auto w-[80%] overflow-x-auto scrollbar-hide h-80 p-2 text-2xl text-center border-x-2 border-b-2 border-b-gray-400">

                    {Data.map((item, i) => (

                        <React.Fragment key={i}>


                            <div className="my-5">step {item.iter}</div>
                            <div className='grid grid-cols-4 m-auto p-2 text-2xl rounded-xl text-center  border-2 w-[90%]'>

                                <div className='col-span-1'>
                                    {item.X11.toFixed(2)}
                                </div>
                                <div className='col-span-1'>
                                    {item.X12.toFixed(2)}
                                </div>
                                <div className='col-span-1'>
                                    {item.X13.toFixed(2)}
                                </div>
                                <div className='col-span-1'>
                                    {item.X14.toFixed(2)}
                                </div>
                                <div className='col-span-1'>
                                    {item.X21.toFixed(2)}
                                </div>
                                <div className='col-span-1'>
                                    {item.X22.toFixed(2)}
                                </div>
                                <div className='col-span-1'>
                                    {item.X23.toFixed(2)}
                                </div>
                                <div className='col-span-1'>
                                    {item.X24.toFixed(2)}
                                </div>
                                <div className='col-span-1'>
                                    {item.X31.toFixed(2)}
                                </div>
                                <div className='col-span-1'>
                                    {item.X32.toFixed(2)}
                                </div>
                                <div className='col-span-1'>
                                    {item.X33.toFixed(2)}
                                </div>
                                <div className='col-span-1'>
                                    {item.X34.toFixed(2)}
                                </div>

                            </div>

                        </React.Fragment>

                    ))}

                    {(X1 == null && X2 == null && X3 == null ? null : <div className="flex justify-center gap-x-7 my-4">
                        <div>X1={X1}</div>
                        <div>X2={X2}</div>
                        <div>X3={X3}</div>
                    </div>)}
                </div>


            </div>



        </>
    );
}


