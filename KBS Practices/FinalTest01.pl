%state(F,G,W,C)

initialState(state(left,left,left,left)).

goalState(state(right,right,right,right)).

opposite(right,left).
opposite(left,right).



%safeState

safe(state(F,G,W,C)):-
(F=C ; G \= C),
(F=G ; G \=W).



%goat
move(state(F,F,W,C),goat,state(F2,F2,W,C)):-opposite(F,F2).

%wolf
move(state(F,G,F,C),wolf,state(F2,G,F2,C)):-opposite(F,F2).

%cabbages
move(state(F,G,W,F),cabbage,state(F2,G,W,F2)):-opposite(F,F2).

%farmer only 
move(state(F,G,W,C),farmerOnly,state(F2,G,W,C)):-opposite(F,F2).



solve(State,_,[]):-
goalState(State).



solve(State,Visited,[Action|Actions]):-
move(State,Action,NewState),
safe(NewState),
\+ member(NewState,Visited),
solve(NewState,[NewState|Visited],Actions).


solveRiver(Actions):-
initialState(State),
solve(State,[State],Actions).

