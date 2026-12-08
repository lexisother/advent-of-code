/Seed:/ {
    seed = $2
}
/Password start:/ {
    start = $3
}
/Password length:/ {
    passlen = $3
}

END {
    n = length(seed)
    au = 100000000000000 + start

    for (i = 0; i < 2; i++) {
        au += -n + passlen

        k = int(sqrt(2 * au))
        while (k * (k + 1) / 2 < au)
            k++

        au = k + k * (k + 1) / 2 - au
    }

    s = seed

    for (k = 1; n < au; k++) {
        i = 2 * (k - 1)

        while (i >= k - 1) {
            s = s substr(s, i + 1, 1)
            n++
            i--
        }
    }

    print substr(s, start, passlen)
    print substr(s, au, passlen)
}
