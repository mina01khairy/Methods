import Link from 'next/link';
import React from 'react';


export default function Nav() {
    return (
        <nav className='fixed top-0 bottom-0 flex flex-col justify-between h-lvh bg-gray-900 p-5 text-white text-lg'>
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
                <Link href="/methods/lu_decomposition">LU Decomposition</Link>
                <Link href="/methods/cramer_rule">Cramer's Rule</Link>
                <Link href="/methods/partial_pivoting">Partial Pivoting</Link>
                <Link href="/methods/golden_section">Golden Section</Link>
            </div>

        </nav>
    );
}

