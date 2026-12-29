// Tunable numbers and words. Change the game's balance here first.
const CFG={
  // Decided: no losing. If a school year ends short of WIN, the count resets in August and you keep going.
  CAMPUS:16240,          // Miami Report Card, Oxford undergraduates, fall 2025
  WIN:.95,               // share of campus that must hear in one school year
  DAYS:21,               // decided by Andrew: three weeks on foot each fall, then planned weeks. Whole weeks only
  HOUSES:[30,30,30,29,29,29,29,29], // Etheridge's 235 students, by floor and side; players only see floors
  REGULARS:360,          // GUESS: students who spend their days at Armstrong and live elsewhere
  TURN_MIN:7, TURN_ENERGY:5.5, FOLLOW_HOURS:48,
  REGULAR_MEETING:40, // vision plan: launch the weekly meeting at about 40 regulars
  INTEREST:[.05,.12], DECIDE:.1, WARMED:1.5, JOIN:[.14,.08], ASK_AGAIN:4, OUT_GAP:3, // GUESS: outcomes after hearing, a boost for people who already wanted to talk, joining a study (base, per bond), and the days before you ask again or take the same student out again
  MAX_ENERGY:{staff:180,student:200}, REFILL:{staff:156,student:172}, // staff have better strategies, students have more energy
  DINNER:[20,50],        // Andrew's testers: dinner at 5 gives some energy back (this much more, and at least this much in all)
  BAD:3, HARDER:[20,45], // decided: a bad answer costs a lot of patience: half of it, and never less than BAD. It costs one more once this many students have been reached in a year
  DRIFT_DAYS:14, DRIFT:.35, // a promising student drifts without vision and a challenge
  TEAM_HOURS:{jane:50,ian:40,andrew:40}, TEAM_RATE:.25, // decided: hours. GUESS: students each hour reaches elsewhere on campus
  BUDGET:5000,             // decided: starting campus budget, in dollars
  COST:{survey:120,study:30,dinner:80,retreat:90, week:60,appt:500,grant:1500}, // GUESS: retreat is per person; week is running costs; appt and grant are income
  RA_RISK:.13,             // GUESS: chance per uninterested door this week that the RA finds you, with permission
  PARTNER_MAX:.1,          // decided: other ministries can carry at most 10% of the count (later version)
  OFFICERS:4, APPROVAL_DAYS:7, // GUESS
  SHARER_WEEK:[1,3],     // GUESS: students a trained student reaches each week. The vision plan averages 15 a year
  SHARER_FOLLOW:.3,      // GUESS: share of those who want to keep talking
  SHARER_TRAIN:.6,       // GUESS: chance each week that a trained student takes someone else in a study sharing
  BREAK:[46,47,48], LABOR:14, // real fall break and Labor Day, 2026
  GOALS:{first:{reach:45,studies:1,members:6,train:1,follow:90},later:{reach:60,members:5,follow:90}}, GOALS_OLD:{reach:120,studies:2,members:12,train:6,follow:90}
};
const NAMES="Maya,Ethan,Grace,Noah,Priya,Liam,Sofia,Owen,Ava,Mateo,Hannah,Caleb,Zoe,Jordan,Emma,Kai,Lucy,Andre,Nora,Tyler,Mei,Ben,Olivia,Diego,Claire,Marcus,Ella,Ravi,Abby,Lucas,Imani,Jack,Chloe,Sam,Isabel,Cole,Leila,Henry,Tessa,Darius,Kate,Wei,Molly,Adam,Naomi,Will,Rosa,Logan,Amara,Drew,Elise,Omar,Paige,Theo,Jada,Max,Lena,Isaac,Quinn,Ruby,Aiden,Farah,Miles,Sadie,Eli,Camila,Reid,Bella,Kofi,Anna,Gabe,Vivian,Seth,Talia,Nate,Yuki,Brooke,Joel,Carmen,Dean".split(',');
/* Games started before the names were widened keep the short list above, so nobody they know changes name. */
const MORE_NAMES="Maya Ethan Grace Noah Priya Liam Sofia Owen Ava Mateo Hannah Caleb Zoe Jordan Emma Kai Lucy Andre Nora Tyler Mei Ben Olivia Diego Claire Marcus Ella Ravi Abby Lucas Imani Jack Chloe Sam Isabel Cole Leila Henry Tessa Darius Kate Wei Molly Adam Naomi Will Rosa Logan Amara Drew Elise Omar Paige Theo Jada Max Lena Isaac Quinn Ruby Aiden Farah Miles Sadie Eli Camila Reid Bella Kofi Anna Gabe Vivian Seth Talia Nate Yuki Brooke Joel Carmen Dean Adaeze Aditi Adrian Agnes Ahmed Aisha Akira Alana Alec Alejandra Alice Alina Alma Alvin Amelia Amina Amir Ananya Anders Angela Anika Anthony Anya Ari Ariana Arjun Arlo Asha Asher Astrid Aubrey August Aurora Austin Autumn Ayana Ayo Beatriz Beau Beckett Bennett Bethany Bianca Blake Bo Boaz Bridget Bryce Bryn Caitlin Calvin Cameron Carlos Caroline Carter Cecilia Cesar Chance Charlie Charlotte Chidi Christian Cici Clara Clay Colette Colin Connor Cooper Cora Corinne Cruz Cyrus Daisy Dakota Damon Dana Daniela Dante Daphne Dawson Delaney Delia Demetrius Desmond Destiny Devin Devon Dominic Donovan Dorothy Dylan Eden Edgar Edith Eleanor Elena Eliana Ellis Eloise Emeka Emerson Emilio Emmett Enzo Erin Esme Esther Eva Evan Everett Ezra Faith Fatima Felix Fernando Finley Fiona Flora Frances Frankie Freya Gavin Gemma Genevieve George Gianna Gideon Giselle Graham Greta Griffin Gus Hadley Haley Hamza Hana Harper Harrison Hassan Hattie Haven Hayden Hazel Heidi Holden Holly Hope Hudson Hugo Hyun Ida Ike Iman Ingrid Iris Isaiah Isla Ismail Ivan Ivy Jace Jade Jaime Jalen Jamal James Jasmine Jasper Javier Jaya Jenna Jeremiah Jess Jia Jin Joanna Jonah Josie Josephine Joy Juan Jude Julia Julian Juliet June Juniper Kaia Kareem Karina Kavya Keegan Keisha Kelsey Kendall Kenji Khalil Kiana Kieran Kira Knox Kunal Kwame Kyra Lana Landon Lara Laurel Layla Leah Leo Leon Leticia Levi Lila Lina Linh Lionel Lorenzo Louis Louisa Lucia Luis Luke Luna Lydia Mackenzie Madeline Mae Maggie Malachi Malik Marcela Margot Maria Mariam Marisol Marlon Mason Matilda Matteo Maren Maximus Maxine Megan Melody Mia Micah Miguel Mika Mila Mina Minh Mira Miriam Moses Muhammad Myra Nadia Naveen Neema Neil Nia Nico Nikhil Nina Nolan Noor Nyla Obi Octavia Odette Oliver Opal Orion Oscar Parker Pascal Patience Pearl Pedro Penelope Perry Peter Petra Phoebe Phoenix Pilar Pranav Preston Priscilla Rachel Rafael Raina Ramona Raj Rebecca Reese Remy Rene Rhea Rhett Rhys Riley River Rohan Roman Ronan Rory Rose Rowan Roy Ryder Sabrina Sage Saanvi Salma Samira Santiago Sara Sasha Savannah Sawyer Selah Selena Serena Shane Shreya Sienna Silas Simon Simone Sky Solomon Sonia Soren Stella Sterling Summer Sunny Suresh Sydney Sylvie Tariq Tatum Tenzin Thalia Tobias Tomas Tony Trevor Trey Trinity Tristan Tuan Uma Valentina Vanessa Vera Victor Vikram Vince Violet Wade Walker Wells Wesley Willa Winston Wren Wyatt Xavier Ximena Yara Yasmin Yolanda Yusuf Zach Zahra Zain Zander Zara Zeke Zion Zora".split(' ');
const TYPES={
  nominal:{w:20,pat:7,open:.5},
  indifferent:{w:18,pat:5,open:.2},
  catholic:{w:15,pat:7,open:.45},
  curious:{w:12,pat:7,open:.6},
  busy:{w:11,pat:5,open:.4},
  guarded:{w:9,pat:6,open:.28},
  warm:{w:8,pat:8,open:.45},
  seeker:{w:5,pat:8,open:.9},
  found:{w:7,pat:8,open:.8}
};
const STUDY_FOCUS=[
  {k:"names",t:"Pray for five names each",d:"Two friends become open doors to meet this week"},
  {k:"vision",t:"Cast vision for the campus",d:"Remind them why this matters, so nobody drifts"},
  {k:"deep",t:"Go deep in the passage",d:"Everyone grows and holds on more tightly"},
  {k:"share",t:"Practice sharing in pairs",d:"Members get closer to sharing on their own"}
];
const DOW=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],DOWL=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const WEEK_NOTE=["Move-in is over and nobody has a routine yet. Doors are as open as they will ever be.","People are still looking for their group. Stay visible and stay kind.","Your last week on foot. After Sunday, you plan and your people carry it.","Labor Day week is behind you and habits are setting in.","The easy conversations are thinning out. Follow open doors into a floor.","First exams. Patience is shorter in every room.","Midterms, and fall break starts Friday. Campus empties until Monday.","Your last week on foot. After Sunday, you plan and your people carry it."];

const MAJORS=["Finance","Marketing","Psychology","Nursing","Biology","Computer Science","Architecture","Teacher Education","Kinesiology","Political Science","Engineering","Undecided"];
/* Why somebody you just walked up to has to go. */
const HURRY=["Shoot, my class is all the way across campus. I have to go.","That's my bus. Sorry. I really do have to run.","My roommate's locked out. I've got to go let her in.","Oh no. It's already that late? I've got work.","My group's waiting on me. Sorry. Maybe I'll see you around.","I told somebody I'd be there five minutes ago. Bye!","My mom's calling. I should get this.","I've got to grab food before my lab. See you."];
/* Places to eat: name, what it is like, minutes, energy, color of the sign. All made up, apart from the diner and the store. */
const FOODS={pulley:['Pulley Diner','A mug the size of your head, and breakfast at any hour.',45,28,'#8e1a2b'],emp:['The Emporium','Grab a sandwich and a cold drink, and eat it on the way.',15,12,'#2f7a6b'],hen:['The Hen House','Chicken sandwiches, waffle fries, and a line that never gets shorter. The student at the register knows everybody by name.',40,28,'#d1495b'],crumb:['Hearth & Crumb','Soup in a bread bowl, and somebody asleep on an organic chemistry book.',45,28,'#4f7a4a'],noodle:['The noodle bar','You point at things, and somebody very fast cooks them in front of you.',30,22,'#2f7a6b'],pizza:['The pizza oven','A slice as big as your head, straight out of the fire.',25,20,'#b8562f'],red:['Red Zone','Wings, a big screen, and forty people yelling at a referee.',50,30,'#c8102e'],
  taco:['Burrito Bench','A burrito the weight of a textbook. The person in line behind you wants extra corn.',30,26,'#8a3b1e'],kof:['Copper Kettle Coffee','Mismatched chairs, a chalkboard menu, and every table has a laptop on it.',30,24,'#6b4a2c'],slice:['Slant Walk Slices','Pizza by the slice, open late, with names carved in all the tables.',25,20,'#2f5d8a']};
const FIELD=[0,0,1,1,1,2,2,3,1,3,2,-1]; // which majors are close: business, health and science, building things, people and public life
/* Jane: fifty years in ministry at Miami (never give her age), single, on staff, from Arkansas. She teaches the player everything. */
const JANE_LOOK=[0,7,6,0,3,1];
const JANE_CUE={
  0:"Answer what they said, hon, not what you came to say.",
  1:"There's somethin' under that. Stay with it. Don't fix it.",
  tell:"That's a real question. Go on and tell 'em, and tie it to what they told you.",
  invite:"Don't forget the askin', sugar. Folks need a real chance to answer.",
  end:"Whatever they said, you honor it.",
  p:"Too much, too fast. Back up, hon, and answer what they said.",
  d:"They handed you somethin' and you set it down. Pick it back up.",
  f:"They didn't ask you to fix it, hon. Just listen.",
  a:"You won that one, and you're about to lose them. Listen a minute."
};
const JANE_LESSONS=[
  ["First things","Two things on a new campus, hon. Pray, and go find the students who've got some fire in 'em. Everything else can wait 'til Thursday."],
  ["Why the good ones leave","It's hardly ever sin that takes a promisin' one. They get bored. Nobody showed 'em the vision and nobody asked 'em to do somethin' hard. Take 'em with you."],
  ["The four parts","Don't leave any of it out, hon. God's love, our sin, what Jesus did, and the askin'. Folks forget the askin'. A person needs a real chance to answer."],
  ["Forty-eight hours","When somebody says they want to talk more, you go back inside of two days. Not because it's a rule. Because by Thursday they'll think you forgot 'em."],
  ["Who else?","When one door opens, ask who else on the floor ought to hear this. Then go with 'em. I've seen one girl open a whole hallway."],
  ["Take somebody with you","Don't you ever go alone if you can help it. First they watch you, then y'all do it together, then you hush and let them."],
  ["Prayer","I can't tell you what the Lord's fixin' to do with it. I've prayed and seen it that same hour, and I've prayed eleven years. You pray anyhow."],
  ["Rest","You're no good to anybody wore slap out. Take your Sabbath. The Lord managed this campus before you got here."],
  ["When they say no","A no isn't yours to carry. You loved 'em and you told 'em the truth. That's the whole job."],
  ["The number","Ninety-five percent isn't a trophy. It's sixteen thousand faces. And you and I can't reach 'em, so we'd best raise up some folks who can."],
  ["Low bar","Ice cream, a field, a luau. Folks'll come to that long before they'll come to a Bible study. Don't be too proud to scoop."],
  ["Studies","Keep it small and keep it the same night every week. Folks trust what they can count on."],
  ["Doors","Get us registered, hon, and then ask that office for permission before you knock on a single door. Then go where a survey said yes. You go bangin' on every door in that hall and the RA will find you. It takes a year to earn a good name here and one night to lose it."]
];
const JANE_WEEK=["Well, that's one week. You're still standin', so I call it a good one.","Two weeks in. Now start noticin' who keeps showin' up.","Don't count what you did. Count who you know by name.","Halfway, hon. Who are you takin' with you?","It gets slower about now. That's not failure, that's October comin'.","Everybody's tired. Be the one who still remembers their name.","Campus will be quiet over break. You be quiet too, if you've any sense."];
/* Hard days. Each choice returns what happened. g = the game's helpers. */
const EVENTS=[
 {k:"conflict",ok:g=>g.S.studies.some(t=>t.m.length>=3),title:"Two people aren't speaking",text:g=>{const t=g.S.studies.find(t=>t.m.length>=3);g.a=t.m[0];g.b=t.m[1];g.t=t;return`${g.n(g.a)} and ${g.n(g.b)} had it out in the group chat last night. Everybody in the study saw it.`},
  o:[["Sit down with both of them (60 min, 9 energy)",g=>{g.spend(60,9);if(g.chance(.8)){g.bond(g.a,1);g.bond(g.b,1);return"It is awkward for forty minutes, and then somebody apologizes."}return"They are polite. It is not fixed, but nobody leaves."}],["Give it some time",g=>{if(g.chance(.55)){g.leave(g.b);return g.n(g.b)+" stops coming."}return"It blows over. This time."}]]},
 {k:"flaky",ok:g=>g.S.studies.length>0,title:"Your helper backed out",text:g=>{g.a=g.pick(g.S.studies[0].m);return`${g.n(g.a)} was going to bring dinner for the study. The text came at 7 this morning: "so sorry, can't do it."`},
  o:[["Handle it yourself (10 energy)",g=>{g.spend(25,10);g.cash(-40);return"You buy the pizza. It is fine. You are tired."}],["Call and ask how they're doing (30 min)",g=>{g.spend(30,3);if(g.chance(.6)){g.bond(g.a,1.5);return"It was never about dinner. They have had a terrible week, and nobody had asked."}return"It goes to voicemail."}]]},
 {k:"reject",ok:g=>g.S.stats.conv>4,title:"Somebody posted about you",text:()=>"\"PSA: the church person is in Armstrong again lol.\" It has 212 likes.",
  o:[["Laugh, and go say hi to them (20 min)",g=>{g.spend(20,4);if(g.chance(.5)){g.welcome(7);return"They turn red, then they laugh too. You buy them a coffee."}return"They pretend not to know you. You were kind anyway."}],["Keep your head down today",g=>{g.spend(0,9);return"It takes more out of you than you want to admit."}]]},
 {k:"funds",ok:g=>g.S.role==='staff',title:"A donor has to stop",text:()=>"A family who gives to the campus fund every month lost a job. They wrote you a kind note about it.",
  o:[["Call to thank them and pray (40 min)",g=>{g.spend(40,4);g.cash(-200);return g.chance(.4)?(g.cash(600),"You pray together. Two days later, their neighbor asks about your work."):"They cry a little, and so do you. The gap is still there."}],["Send a quick email",g=>{g.cash(-500);return"The campus fund drops, and you feel it."}]]},
 {k:"appt",ok:g=>g.S.role==='staff'&&g.S.day>8,title:"A support appointment",text:()=>"A couple from your home church can meet today, and only today. It is about your own support, not the campus fund.",
  o:[["Go, and drive back after (90 min, 8 energy)",g=>{g.spend(90,8);return"They ask better questions than you expected. They want to give, and they want names to pray for."}],["Ask to reschedule",g=>{g.spend(5,3);return"They understand. You put it on the list of things you still need to do."}]]},
 {k:"exam",ok:g=>g.S.role==='student',title:"The exam got moved up",text:()=>"It was next week. Now it is tomorrow.",
  o:[["Study hard this afternoon (120 min, 10 energy)",g=>{g.spend(120,10);g.bar(6);return"You will be fine. You also lost the best hours of the day."}],["Wing it",g=>{g.bar(-14);return"You did not wing it well."}]]},
 {k:"lonely",ok:g=>g.S.day>9,title:"A quiet morning",text:()=>"You know forty people on this campus, and none of them know how you are doing.",
  o:[["Call an old friend (30 min)",g=>{g.spend(30,-10);return"They pick up on the second ring."}],["Push through",g=>{g.spend(0,9);return"You get dressed and go. It sits on you all day."}]]},
 {k:"parent",ok:g=>g.S.stats.full>5,title:"A parent is worried",text:()=>"\"My daughter mentioned your group. I'd like to know who you are.\"",
  o:[["Call them back today (30 min)",g=>{g.spend(30,3);g.welcome(6);return"You answer every question. They thank you for calling."}],["Leave it for later",g=>{g.welcome(-8);return"They call the student activities office instead."}]]},
 {k:"ministry",ok:g=>g.S.day>6,title:"Another campus minister calls",text:()=>"\"I hear you've been talking with one of my students. I'd love to know what you're doing here.\"",
  o:[["Buy them lunch and mostly listen (60 min)",g=>{g.spend(60,3);g.welcome(8);return"They have been here nineteen years. You leave with a page of notes and a friend."}],["Tell them you are too busy",g=>{g.welcome(-9);return"You were there first, they were here longer. It was not your best moment."}]]},
 {k:"sick",ok:g=>g.S.day>12,title:"You wake up sick",text:()=>"Sore throat, heavy head. Half the hall has it.",
  o:[["Stay in bed for the morning (3 hours)",g=>{g.spend(180,-4);return"Soup, sleep, and a slow start."}],["Go anyway",g=>{g.weary(24);return"You make it through today. You will pay for it this week."}]]}
];

/* The staff team. Ian and Andrew have families, so they head home at 5:00. */
const MATES={
  ian:{n:"Ian Mansfield",look:[1,2,3,3,3,2],x:29.5,y:31.4,where:"The Commons",hi:["\"My kids asked if the students have names yet. Give me one.\"","\"I've been on the other side of campus all morning. You are not doing this alone.\"","\"Who is on your list that you can't get to?\""]},
  andrew:{n:"Andrew Ardle",look:[1,1,0,8,3],x:11.5,y:39.6,where:"The Hen House",hi:["\"Every student. I say it out loud so I don't talk myself out of it.\"","\"I met somebody this morning you should meet.\"","\"What is God already doing here? Start there.\""]}
};
const COKE=["\"Come on, let's go get a coke.\" At Skyline she orders two unsweet iced teas. You have stopped asking.","Jane drives. The \"cokes\" are unsweet iced tea, the chili is on her, and she asks how you are really doing."];

/* Dining hall survey card. The layout follows Andrew's real card; every answer here is invented. */
const SURVEY_BOXES=["Knowing God personally","Small group Bible discussions","Cru's weekly large group gathering","Sharing my spiritual opinions","Fun events (parties, semi-formals)"];
const SURVEY_READ=["Facing death without fear","God in the middle of tragedy","Worry and anxiety"];
const SURVEY_BG={
  nominal:["Christian I guess","Grew up Methodist, haven't gone lately","Christian. Not super involved"],
  indifferent:["None","n/a","don't really care about religion"],
  catholic:["Catholic school K-12","Catholic, my mom goes","Catholic (retired lol)"],
  curious:["Not sure. Reading a lot","Raised nothing, curious","Agnostic but asking"],
  busy:["Christmas and Easter","Lutheran?","Some church as a kid"],
  guarded:["Rather not say","Used to go. Long story","Complicated"],
  warm:["My grandma's church","Hindu family","Jewish, mostly holidays"],
  seeker:["Looking for something","Nothing yet","I pray sometimes. Don't know to who"],
  found:["Follower of Jesus!","Baptist, youth group leader","Christian, looking for people"]
};

/* From the team's 2025-26 calendar, moved to the matching weekday in fall 2026. day 0 = Monday, August 24.
   Decided by Andrew: low-bar events (low:1) are what reach new students; Cruau (com:1) is a luau-style social that
   introduces new people to the community and mission. The sizes of the effects are guesses. OBF events are left out until OBF is on the map. */
const CAL=[
  {d:2,t:"Ice Cream Social",cost:200,at:"dial",from:18,to:21,min:90,en:5,low:1,wbs:"win",warm:4,wel:4,alt:["The people you met here last year are the ones scooping.", "Somebody made a sign. Somebody else made a better sign. The line goes past the tulip beds.", "You get there and there is nothing for you to carry. You stand in line like everybody else and meet four people.", "Eleven flavors, and a freshman who says her sister told her to find you.", "The freezer is empty by 6:40. Nobody seems to care."],txt:"The freezer runs out by 7:30 and nobody leaves."},
  {d:5,t:"Cook Field Day",cost:150,at:"field",from:12,to:17,min:120,en:9,low:1,wbs:"win",warm:4,wel:4,alt:["Your students run the games, and you lose at spikeball again.", "There are six nets this year, and a sophomore with a whistle.", "A freshman explains the rules to you, very patiently.", "People stay until the sprinklers come on.", "From the hill it looks like the whole class is out there."],txt:"You lose at spikeball to three people who then want to know your name."},
  {d:6,t:"Mega Fair",cost:100,at:"fair",from:13,to:17,min:120,en:12,low:1,wbs:"win",warm:4,wel:2,alt:["One of the tables is yours this year. It has a sign, a bowl of candy, and three students who won't stop waving people over.", "Your table has a line. The chess club next door asks what your secret is.", "You walk past your own table twice, and nobody there needs you.", "Every group on the walkway knows somebody at your table.", "A freshman takes a card, reads it, and says, \"Oh, you're the ones from my floor.\""],txt:"You are not registered, so none of these tables is yours. You walk both sides twice, and you talk with the people who look as lost as you did."},
  {d:10,t:"Cross Cultural Cafe",at:"cafe",cost:60,from:18.25,to:20.5,min:75,en:5,low:1,wbs:"win",warm:3,wel:2,reg:1,txt:"Four languages at one table, and somebody brought mooncakes early."},
  {d:12,t:"Cruau",cost:300,at:"dial",from:17,to:21,min:120,en:6,low:1,com:1,wbs:"win",warm:3,wel:3,alt:["Somebody has learned how to cut a pineapple. It took a year.", "Two hundred leis are gone by six. The music can be heard from Western.", "Jane wears a lei over her flannel and dances for exactly one song.", "New students introduce you to newer students.", "You count nine different study groups, all on one blanket."],txt:"Leis, loud music, and a pineapple nobody knows how to cut. New people meet your friends before they meet your plan, and by the end they are asking what all of you are here for."},
  {d:24,t:"Cross Cultural Cafe",at:"cafe",cost:60,from:18.25,to:20.5,min:75,en:5,low:1,wbs:"win",warm:3,wel:2,reg:1,txt:"Someone asks what Americans mean when they say \"How are you?\" It turns into the best talk of the week."},
  {d:25,t:"Freshman Retreat",trip:1,wbs:"build",txt:"Two days at camp, early enough that nobody has a group yet. Cold cabins, a bonfire, and one conversation that goes until two in the morning."},
  {d:38,t:"Cross Cultural Cafe",at:"cafe",cost:60,from:18.25,to:20.5,min:75,en:5,low:1,wbs:"win",warm:3,wel:2,reg:1,txt:"The tea is better than the coffee. You learn to say hello three new ways."},
  {d:43,t:"Day of prayer",pray:1,txt:""},
  {d:46,t:"Fall Retreat",trip:1,wbs:"build",txt:"Campus empties out and you go to the woods with whoever said yes. They come back asking who else should hear this."},
  {d:52,t:"Cross Cultural Cafe",at:"cafe",cost:60,from:18.25,to:20.5,min:75,en:5,low:1,wbs:"win",warm:3,wel:2,reg:1,txt:"People you met in September are bringing their own friends now."}
];
/* Every week. n = how many people you need first. The words change each time. */
const WEEKLY=[
  {k:.1,dow:1,wk:0,t:"Prayer night",at:"shade",cost:0,from:20,to:21.5,min:60,en:2,com:1,wbs:"build",warm:0,wel:0,pr:1,txt:["You, Jane, and a list of residence halls. She prays like she is talking to somebody across the table.","Somebody new comes, and only listens. On the way out they ask if it's every week.","You pray for each floor of Etheridge out loud. It takes longer than you thought.","A long quiet in the middle, and nobody rushes to fill it.","Someone prays for a roommate and can't finish. Somebody else finishes it.","You read a psalm, go around the room, and end up on the floor by the fire.","Midterms. You pray for tests, and then for the people taking them.","The list from August is still in Jane's Bible. There are check marks on it now."]},
  {k:.2,dow:3,wk:1,n:8,t:"Campus Connect",at:"shade",cost:40,from:20,to:21.5,min:90,en:6,connect:1,wel:1},
  {k:.3,dow:5,wk:0,t:"",at:"dial",cost:60,from:18,to:21,min:90,en:5,low:1,com:1,wbs:"win",warm:2,wel:2,names:["","Kickball under the lights","Outdoor movie","S'mores by the Sundial","Pumpkin painting","Glow-in-the-dark capture the flag","Lawn games and cider","Bonfire night"],
   txt:["","You are out at first by a mile. The girl who tagged you wants to know who organized this.","The projector dies in the last ten minutes, so everybody acts out the ending.","A freshman burns nine marshmallows in a row and tells you about home while he does it.","There is one great pumpkin and twenty-two sad ones. People stay an hour after the paint runs out.","Nobody knows who won. Everybody has grass stains and three new phone numbers.","Someone's cider spills, somebody lends a jacket, and two people who sat alone all week walk home together.","It is cold enough that everybody stands close. The talk gets slower and better."]}
];
/* The same nights once the room is big. */
const CONNECT_BIG={1:"Somebody tests the microphone for ten minutes. You remember when nobody needed one.",4:"People eat pizza in the aisles and talk about what they are afraid of.",5:"Someone brings a whole hallway. They fill two rows."};
const CONNECT=["Two songs, a dumb game with rice cakes, and a short talk on the lost son.","Somebody tests the microphone for ten minutes. There are nineteen people. You don't need a microphone.","A quiz about Ohio breaks the ice, and a senior you just met reads from John 4.","The guitar is out of tune, and the room sings anyway.","People eat pizza on the floor and talk about what they are afraid of.","Someone brings a whole hallway. You run out of chairs.","Midterms are loud this week, so you keep it quiet: a psalm, a talk, and time to pray in twos.","Everybody is back from break. The hugging takes longer than the announcements."];
const CONNECT_DO=[
  {k:'story',t:"A student tells their story",wbs:"win",d:"New people hear it from somebody like them",r:"Shaking hands, a folded piece of paper, and nobody looks away. Afterward there is a line of people who want to talk."},
  {k:'names',t:"Write down five names",wbs:"send",d:"Challenges your people to share, and moves them toward it",r:"The room goes quiet except for pens. Then somebody asks the person next to them, \"Will you come with me?\""},
  {k:'rest',t:"Sing, pray and slow down",wbs:"build",d:"Everybody leaves rested and closer",r:"No announcements. You sing one song three times, and people stay to pray for each other."}];
/* Falls after the first one. */
const LEADER_HI=["I'm back, and I brought a list. What do you need?","I met three people carrying couches this morning. One of them wants to talk.","I kept thinking about it all summer. I want to do for somebody what you did for me.","My roommate wants to come along this year. Is that okay?","I was scared the first time you took me out. I'm still a little scared. What are we doing?","I already prayed through my whole hall. Twice. Put me to work.","I told my family about all of it. My brother asked good questions."];
const FALL_NOTE=[["Move-in is over, and doors are as open as they will ever be. This time you are not the only one knocking.","Boxes in every hallway. Your leaders know which halls are theirs.","Jane is in on Tuesdays and Thursdays now. The other days are yours.","New faces everywhere, and people you raised up standing next to them.","It is the first week of the year you have been praying about."],["People are still looking for their group. Your students were in that spot a year ago, and they remember.","The second week. Every leader who takes somebody along now has a partner by Halloween.","Somebody has a question, and they come to you with it instead of to Jane.","Find out where nobody lives who knows you yet.","The whole campus is meeting somebody new this week. Be there."],["Your last week on foot this fall. Your students will be fine without you, and that was the idea.","Freshmen have started bringing freshmen. You are mostly in the way, in a good sense.","The third week. You catch yourself saying something Jane says.","There is one lounge you keep walking past. This is the week.","Hand off whatever you are still holding. You will need both hands for the rest of this."]];
const JANE_FALL=["See there? They went and did it without you. Best feelin' in the world, once you get over it.","Don't you count how many you talked to, hon. Count how many are talkin'.","You ran that whole week without callin' me once. I noticed.","Somebody's bein' missed. Go look where nobody's lookin'.","I've been prayin' down that map every mornin'. I'm runnin' out of empty places."];
