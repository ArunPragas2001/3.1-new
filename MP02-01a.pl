
prime(N):-
integer(N),
N > 1,
\+ has_divisor(N,2).

has_divisor(N,D):-
D * D  =< N,
N mod D =:=0.

has_divisor(N,D):-
D * D =< N,
D1 is D + 1,
has_divisor(N,D1).



goldbach(N,A,B):-
integer(N),
N > 2,
N mod 2 =:= 0,
Half is N // 2,
between(2,Half,A),
B is N - A,
prime(A),
prime(B).

