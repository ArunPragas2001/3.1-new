initialState(state(0,0)).

goalState(state(2,_)).
goalState(state(_,2)).

%fill jugs
move(state(A,B),fillA,state(4,B)):- A < 4.
move(state(A,B),fillB,state(A,3)):- B < 3 .


%empty jugs
move(state(A,B),emptyA,state(0,B)):-A > 0.
move(state(A,B),emptyB,state(A,0)):-B > 0.

%4 --->3

move(state(A,B),fillA2B,state(A2,B2)):-
A > 0,
B < 3,
T is min(A,3-B),
A2 is A-T,
B2 is B+T.


move(state(A,B),fillB2A,state(A2,B2)):-
A < 4,
B > 0,
T is min(B,4-A),
A2 is A+T,
B2 is B-T.


solve(State,_,[]):-
goalState(State).





solve(State,Visited,[Action|Actions]):-

move(State,Action,NewState),
\+ member(NewState,Visited),    
solve(NewState,[NewState|Visited],Actions).


jug_solve(Actions):-
initialState(State),
solve(State,[State],Actions).





