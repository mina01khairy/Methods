"use client"
import { abs, evaluate, index } from "mathjs";

import { useFormik } from 'formik';
import React, { useState } from 'react';

export default function golden_section() {

    const [bu, setbu] = useState(1);
    const [Data, setData] = useState([]);

    function sub(lolo) {
        console.log(lolo);

        clalc(lolo)

    }


    function f(fun, x) {
        return evaluate(fun, { x });
    }

    function bu1() {
        setbu(1)
        clalc(formik.values)
    }

    function bu2() {
        setbu(2)
        clalc(formik.values)
    }


    function clalc(lolo) {
        let iter = 0
        let D = 0
        let X1 = 0
        let X2 = 0
        let No = ""


        let XL = parseFloat(lolo.XL)
        let XU = parseFloat(lolo.XU)
        let numOfI = parseFloat(lolo.numOfI)
        let F = lolo.F
        let steps = [];


        while (iter < 1000) {

            D = 0.618 * (XU - XL)
            X1 = XL + D
            X2 = XU - D

            steps.push({
                iter,
                XL,
                XU,
                X1,
                X2,
                fxl: f(F, XL),
                fxu: f(F, XU),
                fx1: f(F, X1),
                fx2: f(F, X2),
                D,
                bu,
            });

            function minn() {
                if (f(F, X1) > f(F, X2)) {
                    XU = X1
                }
                else {
                    XL = X2
                }
            }
            function maxx() {
                if (f(F, X1) > f(F, X2)) {
                    XL = X2
                } else {
                    XU = X1
                }
            }

            if (bu === 1) {
                minn()
            }

            if (bu === 2) {
                maxx()
            }

            if (numOfI === iter) { break }
            iter++
        }
        setData(steps);
    }


    const formik = useFormik({
        initialValues: {
            F: "",
            XL: "",
            XU: "",
            numOfI: "",

        },

        onSubmit: sub

    })
    return (
        <>
            <div className='text-4xl ms-2'>
                Golden section
            </div>
            <form onSubmit={formik.handleSubmit}>

                <div className='grid grid-cols-12 gap-10 text-2xl mt-7 ms-25'>

                    <div className='col-span-6'>
                        <label className='text-3xl mt-10' htmlFor="F">F(x)</label>
                        <input
                            className='border-2 border-white ms-2 rounded '
                            type="text"
                            name='F'
                            id='F'
                            value={formik.values.F}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                    </div>

                    <div className='col-span-6'>
                        <label htmlFor="XL">XL</label>
                        <input
                            className='border-2 border-white ms-4 rounded '
                            type="text"
                            name='XL'
                            id='XL'
                            value={formik.values.XL}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                    </div>

                    <div className='col-span-6'>
                        <label htmlFor="XU">XU</label>
                        <input
                            className='border-2 border-white ms-6 rounded'
                            type="text"
                            name='XU'
                            id='XU'
                            value={formik.values.XU}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                    </div>
                    <div className='col-span-6'>
                        <label htmlFor="numOfI">Iter</label>
                        <input
                            className='border-2 border-white ms-2 rounded'
                            type="text"
                            name='numOfI'
                            id='numOfI'
                            value={formik.values.numOfI}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                    </div>


                </div>

                <div className='flex justify-center mt-30 me-40'>
                    <button type="button" onClick={bu1} className='px-5 border-2 rounded hover:bg-gray-600'>Min</button>
                    <button type="button" onClick={bu2} className='px-5 border-2 rounded hover:bg-gray-600 ms-5'>Max</button>
                </div>


                <div className='flex justify-center mt-30 me-40'>
                    <button type="submit" className='px-5 border-2 rounded hover:bg-gray-600'>CalC</button>
                </div>


            </form>


            <div className='mt-20 mx-8'>

                <div className='grid grid-cols-10 bg-gray-900 p-2 text-xl rounded-xl text-center '>
                    <div className='col-span-1'>i</div>
                    <div className='col-span-1'>XL</div>
                    <div className='col-span-1'>F(XL)</div>
                    <div className='col-span-1'>X2</div>
                    <div className='col-span-1'>F(X2)</div>
                    <div className='col-span-1'>X1</div>
                    <div className='col-span-1'>F(X1)</div>
                    <div className='col-span-1'>XU</div>
                    <div className='col-span-1'>F(XU)</div>
                    <div className='col-span-1'>D</div>
                </div>






                {Data.map((item, i) => (

                    <React.Fragment key={i}>
                        <div className='grid grid-cols-10 p-2 text-xl rounded-xl text-center border-x-2 border-b-2'>

                            <div>{item.iter}</div>
                            <div>{item.XL.toFixed(3)}</div>
                            <div>{item.fxl.toFixed(3)}</div>
                            <div>{item.X2.toFixed(3)}</div>
                            <div>{item.fx2.toFixed(3)}</div>
                            <div>{item.X1.toFixed(3)}</div>
                            <div>{item.fx1.toFixed(3)}</div>
                            <div>{item.XU.toFixed(3)}</div>
                            <div>{item.fxu.toFixed(3)}</div>
                            <div>{item.D.toFixed(3)}</div>
                        </div>
                    </React.Fragment>

                ))}

            </div>
        </>

    );
}

