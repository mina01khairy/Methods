    "use client"
    import { abs, evaluate, index } from "mathjs";

    import { useFormik } from 'formik';
    import React, { useState } from 'react';


    export default function Bisection() {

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
            let XR = 0
            let XRold = 0
            let No = ""


            let XL = parseFloat(lolo.XL)
            let XU = parseFloat(lolo.XU)
            let T = parseFloat(lolo.T)
            let F = lolo.F
            let steps = [];

            if (f(F, XL) * f(F, XU) >= 0) {
                No = "No root in this interval"
                return
            }

            while (iter < 1000) {

                XR = (XL + XU) / 2.0

                if (iter != 0) {
                    error = abs((XR - XRold) / XR) * 100
                }

                steps.push({
                    iter,
                    XL,
                    XU,
                    XR,
                    fxl: f(F, XL),
                    fxu: f(F, XU),
                    fxr: f(F, XR),
                    error
                });


                if (error <= T && iter != 0) { break }

                if (f(F, XL) * f(F, XR) < 0) {
                    XU = XR
                }

                else {
                    XL = XR
                }

                XRold = XR
                iter++
            }
            setData(steps);
        }


        const formik = useFormik({
            initialValues: {
                F: "",
                XL: "",
                XU: "",
                T: "",

            },

            onSubmit: sub

        })
        return (
            <>
                <div className=' text-5xl ms-2 mt-2  max-sm:ms-[15%] max-lg:ms-0'>
                    Bisection
                </div>

                <form onSubmit={formik.handleSubmit}>

                    <div className='grid grid-cols-12 max-md:grid-cols-6 max-lg:ms-0 gap10 text-2xl mt-7 ms-25 max-md:ms-[5%] max-sm:ms-[10%]  max-md:w-[90%]'>

                        <div className='col-span-6 max-md:col-span-3'>
                            <label className='text-3xl mt-10 max-sm:mt-0' htmlFor="F">F(x)</label><br />
                            <input
                                className='border-2 border-white   max-lg:ms-0 max-md:ms-0 max-sm:w-[90] max-md:w-[90] max-lg:w-[180]  max-sm:ms-0 rounded '
                                type="text"
                                name='F'
                                id='F'
                                value={formik.values.F}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                required
                            />
                        </div>

                        <div className='col-span-6 max-md:col-span-3'>
                            <label htmlFor="XL">XL</label><br />
                            <input
                                className='border-2 border-white max-lg:ms-0 max-md:w-[90] max-lg:w-[180]  max-sm:ms-2 mt-1 max-md:ms-0 max-sm:w-[90] rounded '
                                type="text"
                                name='XL'
                                id='XL'
                                value={formik.values.XL}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                required
                            />
                        </div>

                        <div className='col-span-6 max-md:col-span-3 mt-5'>
                            <label htmlFor="XU">XU</label><br />
                            <input
                                className='border-2 border-white rounded max-lg:ms-0 max-md:ms-0 max-sm:ms-0 max-md:w-[90] max-lg:w-[180]  max-sm:w-[90]'
                                type="text"
                                name='XU'
                                id='XU'
                                value={formik.values.XU}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                required
                            />
                        </div>
                        <div className='col-span-6 max-md:col-span-3 mt-5'>
                            <label htmlFor="T">Tar</label><br />
                            <input
                                className='border-2 border-white  max-lg:ms-0 max-md:ms-0 rounded max-md:w-[90] max-lg:w-[180]  max-sm:w-[90]'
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

                    <div className='flex justify-center mt-30 me-40 max-lg:me-25 max-md:me-25 max-sm:me-0'>
                        <button type="submit" className='px-5 border-2 rounded hover:bg-gray-600'>CalC</button>
                    </div>


                </form>


              <div className='mt-20 mx-3  mb-10 overflow-x-auto border-2 border-b-gray-400 rounded-2xl'>
             
             
                             <div className="overflow-x-auto h-96 scrollbar-hide">
             
                                 {Data.length > 0 ? <div className='max-md:w-[150%] max-lg:w-[130%] max-sm:w-[220%] grid grid-cols-8 bg-gray-900 p-2 text-xl rounded-xl text-center '>
                                     <div className='col-span-1'>i</div>
                                     <div className='col-span-1'>XL</div>
                                     <div className='col-span-1'>F(XL)</div>
                                     <div className='col-span-1'>XU</div>
                                     <div className='col-span-1'>F(XU)</div>
                                     <div className='col-span-1'>XR</div>
                                     <div className='col-span-1'>F(XR)</div>
                                     <div className='col-span-1'>% ERROR</div>
                                 </div> : null}
             
                                 {Data.map((item, i) => (
             
                                     <React.Fragment key={i}>
                                         <div className='max-md:w-[150%] max-lg:w-[130%] max-sm:w-[220%] grid grid-cols-8 p-2 text-xl rounded-xl text-center border-x-2 border-b-2'>
             
                                             <div>{item.iter}</div>
                                             <div>{item.XL.toFixed(2)}</div>
                                             <div>{item.fxl.toFixed(2)}</div>
                                             <div>{item.XU.toFixed(2)}</div>
                                             <div>{item.fxu.toFixed(2)}</div>
                                             <div>{item.XR.toFixed(2)}</div>
                                             <div>{item.fxr.toFixed(2)}</div>
                                             <div>{item.error.toFixed(2)}</div>
                                         </div>
                                     </React.Fragment>
             
                                 ))}
                             </div>
                         </div>


            </>
        );
    }


