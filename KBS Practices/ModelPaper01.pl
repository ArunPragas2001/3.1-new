%state(F,G,W,C)


opposite(left,right).
opposite(right,left).



initialState(state(left,left,left,left)).

goalState(state(right,right,right,right)).


safety(state(F,G,W,C)):-
(G\=W;F=G),
(G\=C;F=G).



%farmerOnly
move(state(F,G,W,C),farmerOnly,state(F2,G,W,C)):-
opposite(F,F2).


%F,G
move(state(F,F,W,C),goat,state(F2,F2,W,C)):-
opposite(F,F2).


%F,W
move(state(F,G,F,C),wolf,state(F2,G,F2,C)):-
opposite(F,F2).


%F,C
move(state(F,G,W,F),cabbage,state(F2,G,W,F2)):-
opposite(F,F2).



solve(State,_,[]):-
goalState(State).



solve(State,Visited,[Action|Actions]):-
move(State,Action,NewState),
safety(NewState),
\+ member(NewState,Visited),
solve(NewState,[NewState|Visited],Actions).


solve_River(Actions):-
initialState(State),
solve(State,[State],Actions).



