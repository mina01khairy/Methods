import Image from "next/image";
import Link from 'next/link';

export default function Home() {
  return (

    <>


      <div className="h-lvh flex items-center justify-center ">
        <div>
          <div className="text-center text-[11rem]">
            Hello
          </div>
        </div>
      </div>

      <div className="h-lvh flex items-center justify-center ">
        <div>
          <div className="text-center text-4xl">
            A numerical method to find a root of  by starting with two points  and  where the function has opposite signs.
            The interval is repeatedly halved, and the sub-interval with the sign change is selected.
            It is slow but guaranteed to converge.
          </div>
          <div className="text-center mt-10 text-4xl">
            <Link className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg transition" href="/methods/bisection">Bisection</Link>
          </div>
        </div>
      </div>

      <div className="h-lvh flex items-center justify-center ">
        <div>
          <div className="text-center text-4xl">
            Similar to Bisection, but instead of halving the interval, a straight line is drawn between  and  to estimate the root at the x-axis intercept.
            It can be faster than Bisection, but may slow down if the root is near one endpoint.
          </div>
          <div className="text-center mt-10 text-4xl">
            <Link className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg transition" href="/methods/false_position">False position</Link>
          </div>
        </div>
      </div>

      <div className="h-lvh flex items-center justify-center ">
        <div>
          <div className="text-center text-4xl">
            The equation is rearranged into the form .
            Starting from an initial guess, the value is repeatedly substituted into  until it converges to a stable value.
            Convergence depends strongly on choosing a suitable .
          </div>
          <div className="text-center mt-10 text-4xl">
            <Link className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg transition" href="/methods/simple_fixed_point">Simple fixed point</Link>
          </div>
        </div>
      </div>

      <div className="h-lvh flex items-center justify-center ">
        <div>
          <div className="text-center text-4xl">
            Uses the derivative of the function.
            Starting from an initial guess, the tangent line at that point is used to find the next approximation at the x-axis intercept.
            It converges very quickly, but can fail if the initial guess is poor or the derivative is near zero.
          </div>
          <div className="text-center mt-10 text-4xl">
            <Link className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg transition" href="/methods/newton">Newton</Link>
          </div>
        </div>
      </div>

      <div className="h-lvh flex items-center justify-center ">
        <div>
          <div className="text-center text-4xl">
            Does not require derivatives.
            It starts with two initial guesses and uses the secant line between them to estimate the next approximation where it intersects the x-axis.
            Faster than previous methods, but not always guaranteed to converge.
          </div>
          <div className="text-center mt-10 text-4xl">
            <Link className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg transition" href="/methods/secant">Secant</Link>
          </div>
        </div>
      </div>

      <div className="h-lvh flex items-center justify-center ">
        <div>
          <div className="text-center text-4xl">A numerical method used to solve systems of linear equations by converting the matrix into an upper triangular form.
            Then, back substitution is applied to find the unknown variables.</div>
          <div className="text-center mt-10 text-4xl">
            <Link className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg transition" href="/methods/gauss_elimination">Gauss Elimination</Link>
          </div>
        </div>
      </div>

      <div className="h-lvh flex items-center justify-center ">
        <div>
          <div className="text-center text-4xl">A technique that factors a matrix into a lower triangular matrix (L) and an upper triangular matrix (U).
            It simplifies solving linear systems, especially when solving multiple equations with the same matrix.</div>
          <div className="text-center mt-10 text-4xl">
            <Link className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg transition" href="/methods/lu_decomposition">LU Decomposition</Link>
          </div>
        </div>
      </div>

      <div className="h-lvh flex items-center justify-center ">
        <div>
          <div className="text-center text-4xl">A method for solving linear systems using determinants of matrices.
            Each variable is found by replacing a column with constants and dividing by the determinant of the original matrix.</div>
          <div className="text-center mt-10 text-4xl">
            <Link className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg transition" href="/methods/cramer_rule">Cramer's Rule</Link>
          </div>
        </div>
      </div>

      <div className="h-lvh flex items-center justify-center ">
        <div>
          <div className="text-center text-4xl">A technique used in Gaussian elimination to improve numerical stability.
            It swaps rows to place the largest available value in the pivot position.</div>
          <div className="text-center mt-10 text-4xl">
            <Link className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg transition" href="/methods/partial_pivoting">Partial Pivoting</Link>
          </div>
        </div>
      </div>

      <div className="h-lvh flex items-center justify-center ">
        <div>
          <div className="text-center text-4xl">An optimization method used to find the minimum or maximum of a function within an interval.
            It reduces the search range using the golden ratio without needing derivatives.</div>
          <div className="text-center mt-10 text-4xl">
            <Link className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg transition" href="/methods/golden_section">Goledn Section</Link>
          </div>
        </div>
      </div>






    </>
  );
}
