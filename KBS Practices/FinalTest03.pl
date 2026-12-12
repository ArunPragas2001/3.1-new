%employee(Name, Department, Position, AnnualLeave).

employee(john, hr, director, 25).
employee(denis, finance, general_manager, 21).
employee(fleming, marketing, manager, 15).
employee(bozena, finance, director, 6).
employee(zofia, hr, manager, 13).
employee(urban, it, network_engineer, 12).
employee(pilar, admin, secretary, 5).
employee(kura, admin, manager, 10).
employee(jasmine, it, intern, 9).
employee(george, marketing, intern, 7).

%position(Position, Salary, AllocatedAnnualLeave).

position(director, 90000, 54).
position(general_manager, 80000, 54).
position(manager, 65000, 45).
position(secretary, 50000, 24).
position(network_engineer, 60000, 36).
position(intern, 30000, 24).

%b
%employee(Name,Department,Position,_).


%c
%employee(Name,_,Position,_),
%position(Position,Salary,_).

%


remains(Employee, Days):-
employee(Employee,_, Position, AnnualLeave),
position(Position,_, Allocated),
Days is Allocated - AnnualLeave. 


bonusPercentage(Days,60):-
Days > 30.


bonusPercentage(Days,50):-
Days > 26,
Days < 30.


bonusPercentage(Days,40):-
Days > 21,
Days < 25.


bonusPercentage(Days,0):-
Days <20.

bonus_amount(Employee,Amount):-
employee(Employee,_,Position,_),
position(Position,Salary,_),
remains(Employee, Days),
bonusPercentage(Days,Percentage),

Amount is Salary * Percentage/100.


largest_bonus([E],E).
largest_bonus([E1,E2|Es],Employee):-
bonus_amount(E1,B1),
bonus_amount(E2,B2),
(
    B1 >= B2 -> largest_bonus([E1|Es],Employee);
    largest_bonus([E2|Es],Employee)
)