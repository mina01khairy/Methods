import Link from 'next/link';
import React from 'react';


export default function Nav() {
    return (
        <nav className='max-sm:w-2/7 max-md:w-1/5 max-lg:w-1/6  fixed top-0 bottom-0 flex flex-col justify-between h-dvh bg-gray-900 p-5 text-white text-lg'>
            <div className='text-center text-3xl py-3'>
                <Link href="/">Home</Link>
            </div>


            <div className='flex flex-col justify-between h-13/15 '>
                <Link href="/methods/bisection">Bisection</Link>
                <Link href="/methods/false_position">False position</Link>
                <Link href="/methods/simple_fixed_point">Simple fixed point</Link>
                <Link href="/methods/newton">Newton</Link>
                <Link href="/methods/secant">Secant</Link>
                <Link href="/methods/gauss_elimination">Gauss Elimination</Link>
                <Link href="/methods/lu_decomposition">LU</Link>

            </div>

        </nav>
    );
}

