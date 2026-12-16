
%state(R,C)

initialState(state(0,0)).
goalState(state(4,4)).


blocked(0,2).
blocked(1,4).
blocked(2,1).
blocked(2,3).
blocked(3,2).
blocked(4,0).


valid(R,C):-
R =< 5,
R >  0,
C =< 5,
C > 0,
\+ blocked(R,C).


%up
move(state(R,C),up,state(R1,C)):-
R1 is R-1,
valid(R1,C).


%down 
move(state(R,C),up,state(R1,C)):-
R1 is R+1,
valid(R1,C).

%left 
move(state(R,C),up,state(R,C1)):-
C1 is C-1,
valid(R,C1).

%right
move(state(R,C),up,state(R,C1)):-
C1 is C+1,
valid(R,C1).


solve(State,_,[]):-
goalState(State).


solve(State,Visited,[Action|Actions]):-
move(State,Action,NewState),
\+ member(NewState,Visited),
solve(NewState,[NewState|Visited],Actions).


rat_solve(Actions):-
setof(
    L-P,
    (
        initialState(State),
        solve(State,[State],P),
        length(P,L)
        
    ),
    [_-Actions|_]
).

