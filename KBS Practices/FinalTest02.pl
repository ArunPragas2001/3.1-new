
color(red).
color(blue).
color(green).


region_coloring(N,NW,C,NC,E,U,S,SO,W):-

color(N),
color(NW),
color(C),
color(NC),
color(E),
color(U),
color(S),
color(SO),
color(W),






N \=NW,
N \=E,




NW \=NC,
NW \=C,
NW \=W, 
NW \=S,



C\=NC ,


NC\=C,

E\=C,
E\=U,

U\=S,
U\=SO,

S\=C,
S\=W,
S\=U,
S\=SO,

SO\=W,
SO\=E.












