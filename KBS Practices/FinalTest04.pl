%state(M,F,D,S,Fisher)


initialState(state(left,left,left,left,left)).
goalState(state(right,right,right,right,right)).

opposite(left,right).
opposite(right,left).




%mother 
move(state(P,F,D,S,P),mother,state(P2,F,D,S,P2)):-opposite(P,P2).

%father 
move(state(M,P,D,S,P),father,state(M,P2,D,S,P2)):-opposite(P,P2).

%son
move(state(M,F,D,P,P),son,state(M,F,D,P2,P2)):-opposite(P,P2).

%daugter
move(state(M,F,P,S,P),daugter,state(M,F,P2,S,P2)):-opposite(P,P2).

%daugter+son
move(state(M,F,P,P,P),bothChildren,state(M,F,P2,P2,P2)):-opposite(P,P2).


%fisherman only 
move(state(M,F,D,S,P),fonly,state(M,F,D,S,P2)):-opposite(P,P2).

solve(State,_,[]):-
goalState(State).


solve(State,Visited,[Action|Actions]):-
move(State,Action,NewState),
\+ member(NewState,Visited),
solve(NewState,[NewState|Visited],Actions).


solve_river(Actions):-
initialState(State),
solve(State,[State],Actions).