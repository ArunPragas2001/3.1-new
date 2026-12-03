%employee

%employee(Employee,Department,Position,Annual_Leave_Taken(days)).

employee(john,hr,director,25).
employee(denis,finance,general_manager,21).
employee(fleming,marketing,manager,15).
employee(bozena,finance,director,6).
employee(zofia,hr,manager,13).
employee(urban,it,network_engineer,12).
employee(pilar,admin,secretary,5).
employee(kura,admin,manager,10).
employee(jasmine,it,intern,9).
employee(george,marketing,intern,7).


%position.
%position(Position,Salary(Rs),Allocated,Annual,Leave,(days)).

position(director,90000,54).
position(general_manager,80000,54).
position(manager,65000,45).
position(secretary,50000,24).
position(network_engineer,60000,36).
position(intern,30000,24).



%b
%employee(Employee,Department,Position,_,).

%c 
remaining_leave(Employee, Days):-
employee(Employee,_,Position,TakenLeave),
position(Position,_,Annual_leave),
Days is Annual_leave - TakenLeave.


%d
bonus_amount(Employee, Bonus):-

employee(Employee,_,Position,_),
position(Position,Salary,_),
remaining_leave(Employee, Days),
(
    Days > 30 -> Bonus is Salary * 0.6 ;
    Days > 26 -> Bonus is Salary * 0.5 ;
    Days > 25 -> Bonus is Salary * 0.4 ;
    Days < 20 -> Bonus is Salary *  0 


).


%e
largest_bonus([E],E).

largest_bonus([E1,E2|Es],Employee):-

bonus_amount(E1, B1),
bonus_amount(E2, B2),
(
    B1 >= B2 -> largest_bonus([E1|Es],Employee);
                largest_bonus([E2|Es],Employee)  
).

