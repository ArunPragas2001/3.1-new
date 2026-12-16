solve(Result):-

Result=[
    person(bill,J1,C1,R1),
    person(daniel,J2,basel,R2),
    person(michel,doctor,C3,R3)
],

permutation([J1,J2,J3],[bankManager,sportTeacher,doctor]),
permutation([C1,basel,C3],[zurich,bern,besel]),
permutation([R1,R2,R3],[1,2,3]),

(C1=bern -> R3<R1; true),
(C3=bern -> R3<R2; true),

(J1=bankManager ->R1<R2;true),
(J3=bankManager ->R3>R2;true),

(R1=1 -> J1=sportTeacher),
(R2=1 -> J2=sportTeacher),
(R3=1 -> J3=sportTeacher).
