%room(Room_Number,Type,Charge)

room(101,standard,3000).
room(102,standard,3500).
room(201,deluxe,5000).
room(202,deluxe,6000).


%reservation(Guest,Room_Number,Nights)
reservation(alice,101,2).
reservation(bob,201,4).
reservation(charlie,102,3).
reservation(diana,202,5).

%services(Room_Number,Services)
services(101,wifi).
services(102,wifi).
services(201,wifi).
services(201,air_conditioning).
services(202,air_conditioning).


%room(Number,deluxe,_).

%reservation(charlie,Room,_).

%services(Room_Number,air_conditioning).

%reservation(Guest,_,Nights),Nights>3.

comfortable_rooms(Room):-
services(Room,wifi),
services(Room,air_conditioning).

total_bill(Guest,Amount):-
room(Number,_,Charge),
reservation(Guest,Number,Nights),
Amount is Charge*Nights.

payable_amount(Guest,Amount):-
reservation(Guest,_,Nights),
Nights >= 4,
total_bill(Guest,Total),
Amount is Total * 0.9.

payable_amount(Guest,Amount):-
reservation(Guest,_,Nights),
Nights < 4,
total_bill(Guest,Amount).
