%book(bookid,category,dailylatefee)

book(101,computing,50).
book(102,mathematics,40).
book(103,computing,60).
book(104,science,30).
book(105,english,20).


%borrowed(student,bookid,daysborrowed)

borrowed(amal,101,18).
borrowed(ravi,102,10).
borrowed(nimal,103,22).
borrowed(kamal,104,16).
borrowed(saman,105,14).


%b computing book
%book(Bookid,computing,Dailylatefee).

%nimal borrowed book
%borrowed(nimal,Bookid,Daysborrowed),
%book(Bookid,Category,Dailylatefee).


%borrowed(Student,Bookid,Daysborrowed),
%Daysborrowed > 14.

overdue_days(Student,Days):-
borrowed(Student,_,Daysborrowed),
(
  Daysborrowed - 14  =< 0 -> Days is 0;
  Days is Daysborrowed - 14   
    
).


fine_Amount(Student, Amount):-
borrowed(Student,Bookid,Daysborrowed),
Daysborrowed > 14,
book(Bookid,_,Dailylatefee),
overdue_days(Student,Days),
Amount is Dailylatefee * Days.



%%%%%% need to memorize
highest_fine([S], S).

highest_fine([S1,S2|Ss], Student):-
    fine_amount(S1, F1),
    fine_amount(S2, F2),
    (
        F1 >= F2 ->
        highest_fine([S1|Ss], Student)
        ;
        highest_fine([S2|Ss], Student)
    ).