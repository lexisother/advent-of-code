function real(value) {
  value += 0

  if (value < 0)
    return sprintf("(- %.1f)", -value)

  return sprintf("%.1f", value)
}

BEGIN {
  FS = " |,"

  smt = "(set-logic QF_LRA)\n"

  smt = smt \
    "(define-fun mid ((mx Real) (my Real) (ax Real) (ay Real) (bx Real) (by Real)) Bool\n" \
    "  (and (= (* 2.0 mx) (+ ax bx))\n" \
    "       (= (* 2.0 my) (+ ay by))))\n"

  smt = smt \
    "(define-fun off ((px Real) (py Real) (qx Real) (qy Real) (dx Real) (dy Real)) Bool\n" \
    "  (and (= px (+ qx dx))\n" \
    "       (= py (+ qy dy))))\n"
}

/at/ {
  x = real($4)
  y = real($5)

  constraints = constraints sprintf(\
    "(assert (and (= %sx %s) (= %sy %s)))\n",\
    $1, x, $1, y\
  )

  points[$1]
}

/from/ {
  dx = real($3)
  dy = real($4)

  constraints = constraints sprintf(\
    "(assert (off %sx %sy %sx %sy %s %s))\n",\
    $1, $1, $6, $6, dx, dy\
  )

  points[$1]
  points[$6]
}

/between/ {
  constraints = constraints sprintf(\
    "(assert (mid %sx %sy %sx %sy %sx %sy))\n",\
    $1, $1, $4, $4, $6, $6\
  )

  points[$1]
  points[$4]
  points[$6]
}

END {
  for (point in points) {
    smt = smt sprintf(\
      "(declare-const %sx Real)\n"\
      "(declare-const %sy Real)\n",\
      point, point\
    )
  }

  smt = smt constraints
  smt = smt "(check-sat)\n"
  smt = smt "(get-value (SHOVELx SHOVELy))\n"
  smt = smt "(get-value (Xx Xy))\n"

  print smt | "z3 -in"
}
