"use client"
import { abs, evaluate, index } from "mathjs";

import { useFormik } from 'formik';
import React, { useState } from 'react';

export default function Secant() {

    const [Data, setData] = useState([]);

    function sub(lolo) {
        console.log(lolo);

        clalc(lolo)

    }

    function f(fun, x) {

        return evaluate(fun, { x });
    }



    function clalc(lolo) {
        let iter = 0
        let error = 100
        let FofX0 = 0
        let FofX1 = 0

        let F = lolo.F
        let X0 = parseFloat(lolo.X0)
        let X1 = parseFloat(lolo.X1)
        let T = parseFloat(lolo.T)

        let steps = [];

        while (iter < 1000) {

    FofX0 = f(F, X0)
    FofX1 = f(F, X1)

    if (FofX1 - FofX0 === 0) break;

    let Xnew = X1 - ((FofX1 * (X1 - X0)) / (FofX1 - FofX0));

    if (iter != 0) {
        error = abs((Xnew - X1) / Xnew) * 100
    }

    steps.push({
        iter,
        X0,
        FofX0,
        X1,
        FofX1,
        error
    });

    if (error <= T && iter != 0) break;

    X0 = X1;
    X1 = Xnew;

    iter++
}
        setData(steps);
    }

    const formik = useFormik({
        initialValues: {
            F: "",
            X0: "",
            X1: "",
            T: "",

        },

        onSubmit: sub

    })
    return (
        <>
            <div className='text-5xl ms-2 mt-2'>
                Secant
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
                        <label htmlFor="X0">Xi-1</label>
                        <input
                            className='border-2 border-white ms-2 rounded '
                            type="text"
                            name='X0'
                            id='X0'
                            value={formik.values.X0}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                    </div>

                    <div className='col-span-6'>
                        <label htmlFor="X1">Xi</label>
                        <input
                            className='border-2 border-white ms-8 rounded'
                            type="text"
                            name='X1'
                            id='X1'
                            value={formik.values.X1}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                    </div>
                    <div className='col-span-6'>
                        <label htmlFor="T">Tar</label>
                        <input
                            className='border-2 border-white ms-4 rounded'
                            type="text"
                            name='T'
                            id='T'
                            value={formik.values.T}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                        />
                    </div>


                </div>

                <div className='flex justify-center mt-30 me-40'>
                    <button type="submit" className='px-5 border-2 rounded hover:bg-gray-600'>CalC</button>
                </div>


            </form>

            <div className='mt-20 mx-8'>

                <div className='grid grid-cols-6 bg-gray-900 p-2 text-xl rounded-xl text-center '>
                    <div className='col-span-1'>i</div>
                    <div className='col-span-1'>Xi-1</div>
                    <div className='col-span-1'>F(Xi-1)</div>
                    <div className='col-span-1'>Xi</div>
                    <div className='col-span-1'>F(Xi)</div>
                    <div className='col-span-1'>ERROR</div>
                </div>

                {Data.map((item, i) => (
                    <React.Fragment key={i}>

                        <div className='grid grid-cols-6 p-2 text-xl rounded-xl text-center border-x-2 border-b-2'>

                            <div className='col-span-1'>{item.iter}</div>
                            <div className='col-span-1'>{item.X0.toFixed(4)}</div>
                            <div className='col-span-1'>{item.FofX0.toFixed(4)}</div>
                            <div className='col-span-1'>{item.X1.toFixed(4)}</div>
                            <div className='col-span-1'>{item.FofX1.toFixed(4)}</div>
                            <div className='col-span-1'>{item.error.toFixed(4)}</div>

                        </div>
                    </React.Fragment>
                ))}

            </div>

        </>
    );
}


