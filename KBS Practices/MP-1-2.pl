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


