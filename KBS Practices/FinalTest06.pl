%state(MonkeyLoc,MonkeyLevel,BlockLocation,HaveBanana).

initial_state(state(door,floor,window,no)).
goal_state(state(_,_,_,yes)).


connected(door,window).
connected(window,door).
connected(window,middle).
connected(middle,window).



%move door to window
move(state(D,floor,window,no),move(D,D2),state(D2,floor,window,no)):-connected(D,D2).

%push block window to middle 
move(state(window,floor,window,no),push(window,middle),state(middle,floor,middle,no)):-D \= middle.

%climb over block 
move(state(middle,floor,middle,no),climb,state(middle,on_block,middle,no)).

%take Banana
move(state(middle,on_block,middle,no),on_block,state(middle,floor,middle,yes)).



solve(State,_,[]):-
goal_state(State).


solve(State,Visited,[Action|Actions]):-
move(State,Action,NewState),
\+member(NewState,Visited),
solve(NewState,[NewState|Visited],Actions).


solve_monkey(Actions):-
initial_state(State),
solve(State,[State],Actions).