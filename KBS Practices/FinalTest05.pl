%state(4,3).
%state(A,B).

initialState(state(0,0)).
goalState(state(2,_)).

%emptyA
move(state(A,B),empty,state(0,B)):-A>0.

%emptyB 
move(state(A,B),empty,state(A,0)):-B>0.


%fillA
move(state(A,B),fillA,state(4,B)):-A<4.

%fillB
move(state(A,B),fillB,state(A,3)):-B<3.

%4-->3
move(state(A,B),fillA2B,state(A2,B2)):-
A  > 0,
B < 3,
T is min(A,3-B),
A2 is A-T,
B2 is B+T.


%3-->4
move(state(A,B),fillB2A,state(A2,B2)):-
B > 0,
A  < 4,
T is min(B,4-A),
A2 is A+T,
B2 is B-T.


solve(State,_,[]):-
goalState(State),!.



solve(State,Visited,[Action|Actions]):-
move(State,Action,NewState),
\+ member(NewState,Visited),
solve(NewState,[NewState|Visited],Actions).


jug_solve(Actions):-
initialState(State),
solve(State,[State],Actions).