/* Conversations. Every student carries one story through the whole talk, and every reply answers the last thing they said.
   Everything here is made up. No line comes from a real student.

   How to read a conversation:
     @type        which kind of student has this story (see TYPES in data.js)
     > line       how you start
     ! line       what they say if you meet again some days later
     = line       what the student says
     then four replies:  mark reply | what they say back. The player sees three of them, so each one is a different way
       to respond: ask about it (2), say something of your own (1), and one that pushes, fixes, argues or brushes it off.
       When it is time for the gospel, the three are telling them the good news (2g) and two of the others.
   Marks: 2 hears them, 1 is kind, 0 is true but flat. A g means the reply tells the next part of the gospel
   (God's love, then sin, then Jesus, then the invitation).
   {t} is what they were just talking about, and {k} is the heart of their story. Both come from TALK_ABOUT below.
   Keep every reply short enough to read at a glance: one line on a computer, two on a phone, 60 letters at most.
   p pushes, d brushes them off, f fixes it for them, a argues. Those cost a lot of patience, and they stay on the same question.
   In TALK_MORE, @S holds the small turns in the middle of a talk, @J the invitation, and @W the invitation for somebody who already believes. */
const TALKS=`@nominal
> Mind if I sit? I'm {me}. I like your necklace. Is there a story behind it?
! I went on Sunday. There were pancakes after. I'm not kidding.
= The cross? My grandma gave it to me. I'm a Christian, I guess. I haven't thought about it much since I got here.
2 What was different back home? | Huh. Nobody's asked me that.
1 I like that you still wear it. | Yeah. It feels wrong to take it off.
a So are you a Christian, or is it just a necklace? | Wow. Okay. That's kind of harsh.
f You should find a church up here. | I didn't ask for a list, but thanks.
= At home it was just what we did. Sunday, then pancakes. Here it's Sunday and I'm asleep until one, and nobody notices.
2 Is part of you hoping somebody would notice? | Maybe. Yeah. That's kind of embarrassing.
1 I'd miss the pancakes, too. | Right? The pancakes were half of it.
d Everybody sleeps in at college. | Sure. I guess it doesn't matter, then.
p God notices when you're not at church, you know. | Great. So now I'm in trouble with God.
= So here's what I don't get. If I skip church for two months and nothing happens, was any of it ever real? Or was it just pancakes?
2g God loves you. He wants you, not your attendance. |
1g It was real. God made you, and he loves you. |
d Everybody goes through that. What's your major? | Okay. I was actually asking.
a Well, you did stop making an effort. | Ouch. I didn't say I was proud of it.
= He wants to know me. Then why does it feel like I moved out and he didn't call?
2g I think we all moved out. The Bible calls that sin. |
1g That's sin. It puts distance between us and God. |
f Try praying ten minutes every morning. | I've tried that. It felt like talking to my ceiling.
d I'm sure he's called. You probably missed it. | That's not super helpful.
= I did move out. I kind of did it on purpose. So do I just apologize and start going on Sundays again?
2g Jesus died for the leaving, and he rose. Come home. |
0g You can't earn it. Jesus died for you and rose again. |
f That's a good start. Set two alarms. | So it is about attendance.
p You need to repent before it's too late. | Okay, that sounds like the guy with the megaphone.

@nominal
> Hey, I'm {me}. Can I ask what you think about God, or is that too much before lunch?
! I asked my brother about it. He didn't hang up.
= Ha. I got baptized when I was eight, so I think I'm covered.
2 What do you remember about that day? | The water was freezing. My dad cried. I'd never seen that.
1 Covered is a funny word for it. Like insurance? | Kind of, yeah. That's exactly what it's like.
a That's not how it works, though. | I didn't know there was going to be a test.
p If you died tonight, how sure are you? | Whoa. I'm eating a sandwich.
= I think I did it because my brother did it. He's five years older. He could've jumped off a roof, and I'd have asked which roof.
2 What does he think about all of it now? | He quit. He told me at Easter, in the driveway.
1 I did a lot of things because somebody older did. | It's embarrassing how much of me is just him.
d Well, at least he picked a good thing. | Sure. I guess.
f You should make your own decision, not his. | Yeah. I've seen that poster.
= So now he thinks it's all made up, and I'm sitting here with a certificate in a drawer. What am I supposed to think it was for?
2g God himself. He made you, and he loves you. |
1g God loves you. The water was pointing to him. |
a I'd say your brother's just going through a phase. | You don't know my brother.
d That's a good thing to ask a pastor sometime. | You're the one who brought it up.
= Know him myself. I'd like that, but it's awkward. I've been using his name for ten years, and I don't think we've actually talked.
2g Me neither, once. We leave him out. That's sin. |
1g The Bible calls that sin. It cuts us off from God. |
f Try a journal. Write to him every night. | So I'd have homework with him, too.
d Ten years isn't that long. | It's more than half my life.
= So the certificate doesn't fix it. I don't think I could fix it, either. I'd just make another certificate.
2g Jesus did it for you. He died, and he rose. |
1g No more certificates. Jesus died for you and rose. |
f You could get baptized again. Some people do. | So that is a certificate.
p So what are you going to do about it? | I just figured out the problem about four seconds ago.

@nominal
> I'm {me}. I'm trying to meet people on campus. How's your week going?
! I told my mom I was asleep. She laughed. I couldn't believe it.
= Good! Busy. Well, my mom asked if I went to church on Sunday, and I said yes. I was asleep. So, that kind of week.
2 How did it feel after you said yes? | Bad. She was so happy.
1 I've told my mom a few of those. | Right? It just comes out.
p The Bible's pretty clear about lying. | Okay. Never mind, then.
f Just tell her the truth. She'll get over it. | You haven't met my mom.
= She sends me the sermon every week. I click it so it shows as watched. I'm nineteen, and I'm faking a video for my mother.
2 What are you afraid would happen if she knew? | That she'd think she did it wrong. Raising me.
1 That's a lot of work to keep up. | It is! I have a whole system.
d That's kind of hilarious. | Yeah. Hilarious.
f You could actually watch one. | That is technically a solution.
= I don't even think I don't believe it. I just don't know what I'd be going for, if it isn't for her. What do you go for?
2g God. He loves the real me, asleep and all. |
1g I go because God made me and loves me. |
d The people are great, and there's lunch after. | So, lunch. Okay.
p Because we're commanded to. | That's what my mom says.
= The real me is kind of a mess, though. I lie about small stuff all the time. It isn't only her.
2g Mine too. It's sin, and it walls us off from God. |
1g Everybody sins. It puts a wall between us and God. |
d Everybody tells little lies. You're a good person. | You've known me for ten minutes.
f Pick one day this week and don't lie at all. | And then what do I do on Thursday?
= So there's a wall, and I'm the one stacking it. That's a cheerful thought. How do you get out of that?
2g Jesus came through it. He died for the lies, and rose. |
0g Jesus takes it down. He died for our sins and rose. |
f Start small. Tell your mom the truth this week. | I'm not calling my mom because of a wall.
d Don't be so hard on yourself. | You asked, and I told you the truth.

@nominal
> Hi, I'm {me}. Is that a camp bracelet? It's hanging on by a thread.
! Somebody posted in the camp chat. It was me.
= Yeah. I was really into youth group. Then I got here, and it sort of went quiet. Did that happen to you?
2 It did. What did quiet look like for you? | Like when you stop texting somebody, and then it's too late to start.
1 A little. New places are hard for that. | Okay. Good. I thought it was only me.
f Come to our group! It's just like youth group. | I don't think I want it to be just like that.
a No. I made it a priority. | Good for you.
= I looked up the camp group chat last night. Nobody's posted since August. We all cried and said we'd change the world.
2 What did you feel there that you haven't since? | Like I was awake. Like somebody was there.
1 I think those tears were real, though. | I think so too. That's the confusing part.
d Camp friendships never last. | That makes me kind of sad.
p Feelings don't matter. Faith matters. | You sound like the camp speaker, and not the good one.
= I keep wondering whether it was God or just a lot of teenagers and a guitar. How would you even tell the difference?
2g God loves you here, too. He didn't stay at camp. |
1g A guitar can't love you. God made you, and he does. |
a It was obviously God. | Okay, but you weren't there.
d Everybody has a camp like that. Keep the good parts. | I kind of do have to, though.
= Then why did it stop? If he's still here, I'm not hard to find. I'm in the same dorm every night.
2g I asked that, too. I'd turned away. That's sin. |
1g We're the ones who move. The Bible calls it sin. |
f Come on Thursday. It feels a lot like camp. | I just told you I don't trust the band.
d Everybody has dry seasons. | It's been two years.
= Yeah. I didn't want him watching, honestly. There were some weekends. So now I'm supposed to feel bad enough to get it back?
2g No. Jesus died for those weekends, and he rose. |
1g Feeling bad won't do it. Jesus died for you and rose. |
p Well, a little guilt is healthy. | I have plenty, thanks.
f You could cut out the weekends first. | So, clean up, and then come back. Got it.

@nominal
> Hey, I'm {me}. You look like you could use a break from whatever that is.
! I passed stats. Barely. I told the middle schoolers hi for you. In my head.
= It's statistics, and yes. Wait, are you with a church thing? I grew up in church, so I've heard all this.
2 What's the part you got most tired of hearing? | That if you're good, it all works out.
1 Then you probably know it better than I do. | I could do the felt board version from memory.
a If you'd really heard it, you'd be excited about it. | Okay, that's a little insulting.
p You can never hear it too much, though. | You can, actually. I promise.
= I was so good. I led the middle schoolers. I didn't go to one party. Then my dad lost his job and my parents split up anyway.
2 I'm sorry. You kept your side, and it fell apart. | Yeah. That's it. That's exactly it.
1 I'm sorry. My family had a year like that, too. | Yeah? It was a really bad spring.
p God must be teaching you something. | See, that's the part I got tired of.
d My friend's parents split up, too. You get through it. | Good for your friend.
= So you tell me. What was the point of being good?
2g God loved you before you were good. He wants you. |
1g Good was never the price. God made you and loves you. |
a Being good is the point. It isn't about payback. | I was fourteen. But sure.
d I guess it makes you a better person. | That's a pretty small prize.
= I'd like to believe that. But if I'm being honest, I was kind of using him. I did my part so he'd do his.
2g That takes guts to say. Good kids sin that way, too. |
1g We've all sinned, even in the good stuff. |
d I'm sure God understands. | Do you ever say anything besides nice things?
f So start doing it for the right reasons. | I don't know how to make myself do that.
= So the good kids and the weekend kids are in the same boat. I spent six years thinking I had a better boat.
2g Same boat. Jesus got in it, died for us, and rose. |
1g We all need Jesus. He died for our sins and rose. |
d Don't be so hard on yourself. You did a lot of good. | You just handed me my boat back.
f The important thing is what you do from here. | More things to do. Great.

@nominal
> I'm {me}. I've been asking people a strange question. Do you ever talk to God?
! I unpacked the box. The glasses are terrible.
= Like, pray? I say grace when my parents are around. I have a Bible somewhere. It might be in the box I never unpacked.
2 What else is in the box? | Stuff that didn't fit who I wanted to be here, I guess.
1 I have a box like that. | Everybody does, right?
f Go get it out tonight and read one chapter. | Maybe. Probably not, to be honest.
p It won't do you much good in a box. | Yeah, I walked into that one.
= There's a trophy in there, and my old glasses, and the Bible. I wanted to show up here as somebody new. It's going fine. Nobody knows me at all.
2 That last part sounded like it cost something. | It did. I didn't mean to say it like that.
1 I packed a box like that when I moved, too. | Did you ever open yours?
d You'll make friends. Everybody does. | I have friends. That isn't what I said.
f You should put the trophy up. Be yourself! | You sound like the poster in my hallway.
= Does God know the box version or the new version? I'm sort of kidding. Sort of.
2g Both. He made you, and he loves the whole person. |
1g Both. God made you, and he's loved you all along. |
d Everybody's got a box. You'll grow into the new one. | I was sort of kidding. Sort of not.
p He knows you've left his book in a box. | You're really stuck on the box.
= That's nice and also a little terrifying. If he knows the whole person, he knows why I packed it up.
2g We pack him up to be in charge. That's sin. It's a gap. |
1g He does. We've all sinned, and it leaves a gap. |
d I'm sure it's not that bad. | You don't know what it is.
a Then why did you do it? | Wow. I don't have a speech ready.
= I didn't think of it as a sin. I thought of it as storage. But yeah. There's a gap. I notice it at night.
2g Jesus crossed the gap. He died for it, and he rose. |
1g Jesus died for our sins and rose. The gap's closed. |
f So unpack the box tonight. Read a chapter. | It isn't the box. I thought you got that.
d Nights are hard for everybody. | Sure. Okay.

@nominal
> Is anybody sitting here? I'm {me}. That's two coffees. Rough night?
! She drank the coffee. We're okay. Mostly okay.
= One's for my roommate. It's an apology coffee. I said I was a Christian last week, and then I did something really not Christian.
2 Want to tell me, or just sit with it? | You're the first person who gave me a choice.
1 An apology coffee is a pretty good start. | It's a caramel one. It's serious.
p You know we're supposed to be examples. | Yep. That's what makes it so great.
d I'm sure it wasn't that bad. | It was, though.
= I told people something she'd told me in private. Then she found out, and she said, "I thought you were supposed to be different."
2 What did you say back? | Nothing. I just stood there holding a towel.
1 Oof. That one would stay with me. | It's been in my head for four days.
f Say you're sorry, and mean it. That's all you can do. | That's what the coffee's for.
a Well, she's kind of right. | I know she's right.
= I always figured I was one of the good ones. What does God even do with somebody like me? Is he just sick of it?
2g He isn't sick of you. He made you, and he loves you. |
1g God loves you, and he still wants you close. |
d Oh, please. It was one secret. You're a good person. | I just told you I don't think I am.
p He's disappointed, but he forgives. | Disappointed is so much worse.
= He may love me, but I still did it. And if I'm honest, it felt good for about ten seconds, having something people wanted to hear.
2g I know those ten seconds. That's sin. It's in me, too. |
1g The Bible calls that sin. It cuts us off from God. |
d Everybody gossips. | And everybody gets hurt by it.
f Next time, ask if it's true, kind, and yours to tell. | I know the poster. It was in my kindergarten.
= So it isn't just that I had a bad day. It's in there. I can't exactly coffee my way out of that.
2g You don't have to. Jesus died for all of it, and rose. |
1g Coffee won't reach it. Jesus died for you and rose. |
f You could work on it a little every day. | I've been working on it since fifth grade.
d The coffee's a nice gesture, though. | Thanks. I guess.

@indifferent
> I'm {me}. I'm asking people what they think about God. Do you have a minute?
! I went and watched practice. I stayed the whole time.
= I've got a minute. You won't need it, though. I don't really care about religion.
2 Fair enough. What do you care about? | Oh. Uh. Basketball. My friends. Not failing.
1 I appreciate you being straight with me. | Saves us both time, right?
a You should care. It matters more than anything. | And that's my minute.
p Where will you go when you die? | To class, probably. I've got a one-fifteen.
= I ran track until March. I tore my hamstring twice, and Coach told me in the parking lot. So I guess I used to care about that.
2 What do you do now at the time you used to practice? | I sit here. It's four o'clock, isn't it?
1 I'm sorry. That's a bad place to hear it. | He had his keys in his hand the whole time.
f You could join a club team, or coach. | People love telling me I could coach.
d At least you're healthy otherwise. | Yeah. At least.
= It's weird. I don't miss the running that much. I miss knowing what I was for. That's not a religious question, though.
2g It might be the biggest one. God made you on purpose. |
0g It's religious, actually. God made you and loves you. |
f You need a new goal. Maybe a 5K in the spring. | With my hamstring. Sure.
a Everything's a religious question. | See, that's why people don't ask you guys things.
= Okay. Say there is a God and he made me on purpose. I've gone nineteen years without thinking about him once. You'd think I'd have noticed.
2g We leave him out, and don't notice. That's sin. |
1g Most of us don't. It's sin, and it cuts us off. |
a I think you did notice. You just won't admit it. | So you know what I think better than I do.
d You were busy. It happens. | Busy for nineteen years?
= Huh. I thought sin was a list. Drinking, whatever. You're saying it's more like ignoring somebody at your own table.
2g Yes. And Jesus came to the table. He died and rose. |
1g That's it. Jesus died for our sins and rose again. |
p It's also a list. | And there's the list.
d That's a cool way to put it! | Thanks. I still don't know what to do with it.

@indifferent
> Hey, I'm {me}. How's the cereal? It's three in the afternoon.
! I asked my mom if she was scared, too. She was.
= It's breakfast somewhere. Are you doing the God thing? My roommate said people are going around. It's never come up for me.
2 Never at all? What did your family do instead? | Christmas, and that's about it. My mom calls it the tree holiday.
1 I am. You can finish your cereal first. | Ha. All right. You get points for that.
a It's come up now, though. | Smooth.
p Today could be the most important day of your life. | It's a Tuesday.
= We're not against it. We just don't talk about big stuff. My granddad had a stroke in July, and we talked about the parking at the hospital.
2 What would you have said, if somebody had asked you? | That I was scared. I'm still kind of scared.
1 Parking's easier to talk about. | So much easier. Twelve dollars a day.
d Families are like that. | Yeah. I guess they are.
f You should tell your mom how you feel. | We don't do that. That's my whole point.
= He's okay, mostly. But he looks at me sometimes like he's trying to memorize it. What are you supposed to do with that?
2g Look back. God made you both, and he loves you both. |
1g God looks at you like that. He made you and loves you. |
d Old people get sentimental. I'd just wave. | He isn't being sentimental. He's scared.
p It should make you think about eternity. | It makes me think about my granddad.
= If God's that into us, he's pretty quiet about it. You'd think he would have said something in the hospital.
2g I get that. We walked away from him first. That's sin. |
1g The Bible says sin put us far from God. All of us. |
a Maybe he did, and nobody was listening. | Wow. Okay. We were doing our best.
d Hospitals are awful places. | Yeah, they are.
= So everybody's got that. Him and me and the guy running the parking lot. That's either really sad or kind of fair.
2g Both. So Jesus died for us, and he came back alive. |
1g Jesus came for all three. He died for us and rose. |
p It's fair. We all deserve it. | You really know how to comfort a person.
d That's a dark thought for three in the afternoon. | You started it.

@indifferent
> Hi, I'm {me}. This is a strange question for a stranger. Do you ever think about God?
! I told my dad about the major. He said the hat's adjustable.
= Honestly? I think about whether I picked the wrong major. That takes up most of the space.
2 What would it mean if you did pick wrong? | That I wasted a year. And a lot of my dad's money.
1 I switched majors once. It felt like failing. | Yeah. That's the feeling. Accounting, by the way.
p God has the perfect major for you! | Is it accounting? Because I'm not feeling it.
f You can switch. Go see your advisor. | I've seen her three times. She has a flowchart.
= My dad drives a truck so I can be here. He tells everybody at the diner that I'm going to be an accountant. He has a hat.
2 That's a lot of love, and a lot of weight. | Yeah. Both of those. In a hat.
1 He sounds proud of you. | He is. That's the problem.
d He'll be proud of whatever you do. | You don't know that.
f Be honest with him. He'd want you to be happy. | Everybody says that who isn't paying for it.
= What if I do all of it, and get the job and the hat, and I still feel like this? Who do you ask about that?
2g I'd ask God. He loved you before any hat. |
1g God. He made you, and he loves you either way. |
d Nobody loves their job. That's why they pay you. | That's what my uncle says. He's miserable.
f The career center has a great test for that. | I don't think there's a test for this.
= I don't know. I've never asked God for anything. It'd be pretty rude to start now because I'm freaking out about accounting.
2g It's not rude. But we all leave him out. That's sin. |
1g We all wait until it hurts. That's sin, really. |
d Nah, he's used to it. | That's kind of sad, for him.
a It is a little rude, if you think about it. | So I was right.
= That's about right. I only call my dad when something breaks, too. So how do you go from that to, whatever you have?
2g He called us. Jesus died for all that, and he rose. |
1g Jesus fixed the line. He died for our sins and rose. |
f Call your dad more, and pray more. | I'll put it on the flowchart.
d You're ahead of most people. Just keep working hard. | That's what the guy at the diner says.

@indifferent
> I'm {me}. Is that any good? Whatever you're watching.
! I found out one of those last names. It's Okafor.
= It's the fourth quarter, and we're losing. Oh, you're one of the church people. If it works for you, great. I'm more of a sleep-in-on-Sunday person.
2 What do your Sundays look like? | Sleep, laundry, and then this weird feeling around six o'clock.
1 Sleep's pretty great. I'll give you that. | Thank you. Finally, a reasonable one.
p Sunday belongs to the Lord. | It belongs to the Browns.
a It's not about what works. It's about what's true. | Okay, man. I'm watching a game.
= I don't know how to describe the six o'clock thing. The weekend's over, everybody goes quiet, and I kind of can't stand being in my room.
2 What comes up when it's quiet? | That none of these people would notice if I transferred.
1 I know that feeling. Mine was Sunday nights, too. | Really? I figured it was just me being weird.
d That's just the Sunday scaries. | Yeah. There's a name for it, so it must be fine.
f Go for a run at six. It helps. | I'm not really a run person.
= I've been to four parties, and I couldn't tell you one person's last name. Does that religion stuff actually do anything about that?
2g God knows your last name. He made you and loves you. |
1g It did for me. God made you, and he loves you. |
f It does! Come get tacos with us on Sunday. | So it's a fifth party. With tacos.
d It gives you something to do, at least. | I've got things to do.
= Somebody knowing my name sounds good. But I'm not exactly church material. You should've seen me Friday.
2g Me neither. We've all shut God out. That's sin. |
1g Everybody's got a Friday. The Bible calls it sin. |
d Nobody cares about Friday. We're really laid back. | You're kind of making my point about names.
a Then maybe start with Fridays. | There's the church I remember.
= Wait, so you think Friday and six o'clock are the same problem?
2g I do. Jesus came looking for us. He died, and he rose. |
1g I do. Jesus died for our sins and rose to fix both. |
p Yes, and you need to deal with it. | I'm going to go back to the game now, I think.
d Maybe. I hadn't thought about it that hard. | You're the one who said it.

@indifferent
> Hey, I'm {me}. I promise I'm not selling anything. Can I ask what you believe?
! I wrote to Mr. Alder's wife. She wrote back.
= Sure, but it's short. I believe in science, so I don't know how far we'll get.
2 I like science, too. What got you into it? | My eighth grade teacher let us set things on fire.
1 That's okay. I'm not in a hurry. | Huh. Usually people come in swinging.
a Science can't explain where it all came from. | Oh boy. Here we go.
d Lots of scientists believe in God. | Lots of them believe in golf.
= Mr. Alder. He'd say, "Don't tell me what you think, tell me what you saw." He died last winter. I found out from a post.
2 I'm sorry. What did you see in him? | That he'd wait for you. He'd just stand there until you got it.
1 That's a hard way to find out. | I was in line for a bagel.
p Was he a believer? | I don't know, and I don't love that question.
f You should write to his family. | It's been ten months. That ship sailed.
= Here's what bugs me. By the numbers, he's carbon that quit. And I can't make myself believe that's all he was.
2g It wasn't. God made him, and you, and he loves you. |
1g God made him. Nobody misses carbon like that. |
a Then you already believe in God. Just admit it. | I was telling you about somebody I miss.
d That's just grief talking. | That's what I'm afraid of.
= Okay. If I treat that like a hypothesis, I've got data against it. Look around. If a good God made this, something's badly wrong with the sample.
2g I agree. It's sin, and I'm in the sample, too. |
1g The Bible calls it sin. It cut us all off from God. |
a That's free will. You can't blame God for that. | I wasn't blaming. I was observing.
d Well, nothing's perfect. | That's a pretty big rounding error.
= I'm in the sample, too, for what it's worth. I'm not a great person when nobody's checking. So what would even count as evidence that he fixed it?
2g A person. Jesus died for us, and people saw him after. |
1g An empty tomb. Jesus died for our sins and rose. |
a There are five facts. Have you got twenty minutes? | You sound like you've done this one before.
f I've got a book on that. It'll answer everything. | Nothing answers everything.

@indifferent
> I'm {me}. I keep seeing you here, and I figured I should say hi.
! I put a sign on my own side. Just mine. It has a sun.
= Oh. Hi. I'm here because my roommate has her boyfriend over. Always. You're not going to ask if I've found Jesus, are you?
2 How long have you been kicked out of your room? | Since about September. Thanks for asking.
1 Not in the first five minutes. | Ha! At least you're honest.
p Well, have you? | I literally just made that joke.
a Is that such a bad question? | It is when you're the fifteenth person.
= It's fine. I've got the good chair. I just thought she and I would be, I don't know. Friends. I made us a sign for the door.
2 What did the sign say? | Both our names. With little suns. She moved it to put up a photo of him.
1 That would hurt me, too. | It's a dumb thing to be hurt about.
f You should talk to your RA about a swap. | I don't want a swap. I wanted a friend.
d Roommates are the worst. | She isn't the worst. That's what's annoying.
= I'm good at being easy to leave out. It's kind of my thing. You wouldn't get it. You just walk up to people.
2g God sees who gets left out. He made you. He loves you. |
1g God made you, and he loves you. He'd save you a seat. |
d I don't think so! You're really easy to talk to. | You're sweet. I'm still the one in the chair.
f You've got to put yourself out there. | I put suns on a door.
= That's a nice thing to say. I don't know if I can just decide somebody's there, though. And I leave people out, too. I'm not only the sad one in the chair.
2g I'm both, too. We shut people out, and God. That's sin. |
1g We all do it. It's sin, and it separates us from God. |
d You seem really nice to me. | Ask my sister.
a Then maybe that's why you're lonely. | Wow. Okay.
= I didn't answer my sister's texts for three weeks, because I wanted her to feel it. That's pretty ugly, right? So what do you do with ugly?
2g Jesus got left, too. He died for ugly, and he rose. |
1g You don't hide it. Jesus died for it and rose again. |
f Text her right now, before you talk yourself out of it. | I'm not doing that in front of you.
d It's not that ugly. | You asked for honest, and then you didn't want it.

@indifferent
> Hi, I'm {me}. Can I ask you something I've been asking everybody? What do you think God is like?
! My brother called me. He sounded like himself.
= No offense, but that's a big question before I've had coffee. I guess I think he's like the terms and conditions. I'm sure he's there. I just click agree.
2 Ha. What do you think is in the part you skipped? | Probably something about my first-born.
1 That's the best answer I've had all week. | I've been saving it.
a That's not really taking it seriously. | I mean, no. I said I hadn't had coffee.
p I wouldn't say that to his face. | And I'm awake now.
= I joke about stuff. It's a reflex. My brother's in rehab again, and I made four jokes on the phone with my mom about it.
2 What's under the fourth joke? | That I don't think he's going to make it this time.
1 I'm sorry. Again is a heavy word. | Yeah. It's the third one.
d Laughter's the best medicine. | So they tell me. He's allergic.
f Has he tried a faith-based program? | Please don't.
= I keep my phone on loud now. In class, everywhere. If there's a God who runs things, I'd have some notes for him.
2g He'd want them. God made you both, and he loves you. |
1g God loves you and your brother. He can take the notes. |
f You need to set some limits, or you'll burn out. | I didn't ask how to turn the phone off.
d I'm sure he'll be okay. | You're not, though.
= If he loves my brother, why's my brother like that? He's the best guy I know, and he'd steal your laptop.
2g That's all of us, just quieter. It's what sin does. |
1g Sin broke all of us. Most of us are just quieter. |
a God gave him free will. He made his choices. | He'd say the same thing. He'd say it nicer.
d Addiction's a disease. | I know. I've been to the family weekend.
= Quieter. Yeah. I'm the good kid, and I haven't called him in two months, because I'm so mad. So who fixes that? Him or me?
2g Neither. Jesus died for you both, and he rose. |
1g Jesus does. He died for our sins and rose again. |
f You should call him tonight. | I know I should. That's not a fix, though.
d You're a good sibling. | I just told you I'm not.

@catholic
> I'm {me}. Can I sit? I'm asking people about faith, and you look like you might have opinions.
! I got a piece of the pew. My mom mailed it to me.
= Ha. I went to Catholic school. Twelve years of it. I could still do the whole Mass in my sleep.
2 Was there a part that stuck with you? | The quiet part, before anybody said anything. I liked that.
1 Twelve years is a long time. | Plaid the whole way through.
a But did they ever teach you the real gospel? | Excuse me?
p So you know a lot about God, but do you know God? | You've used that one before.
= My high school's closing this spring. My mom sent me a picture of the chapel with the pews all gone. I didn't think I'd care.
2 What did it do to you, seeing it empty? | I got really quiet. I was in a dining hall. It was weird.
1 That's sad. A lot happened in that room. | My parents got married in there.
d Buildings aren't the church, though. | I know that. I had twelve years of that.
f You should go see it one last time. | It's six hours away.
= I haven't been to Mass since move-in, and then I miss a room. What is that? Do I miss God or do I miss being ten?
2g Maybe you miss who it was for. God loves you. |
1g A room can't love you back. God made you, and he does. |
f You miss the routine. There's a Mass on Sundays at five. | I don't want the feeling to go away.
a You don't need Mass to get to God. | My grandmother just felt that, from Dayton.
= I like that. But if he wanted to be near me, I had a funny way of answering. I was mostly checking the clock.
2g "What I have failed to do." That's sin. Me, too. |
1g I've done that. It's sin, and it keeps us far from God. |
d Everybody checks the clock. You were ten. | I guess. It felt like I was saying something real.
a That's what happens with rituals. | It wasn't the ritual's fault. It was me.
= "In what I have done, and in what I have failed to do." I said that every week for twelve years. I don't think I ever meant it until about a minute ago.
2g Then here's the answer. Jesus died for it, and he rose. |
1g That's me, too. Jesus died for our sins and rose. |
f You could go to confession. | I probably should. It's been a while.
p So you're finally ready to get right with God. | You were doing so well.

@catholic
> Hey, I'm {me}. I like the sweatshirt. Who's the saint?
! Two-point-nine. Grandma says she likes the bus.
= Saint Jude. Hope for lost causes. It's my school, but it's also pretty much my GPA.
2 Do you feel like a lost cause? | I mean. I was joking. Mostly.
1 Ha. I might need one of those. | I can get you a deal.
a You know you can pray straight to God, right? | It's a sweatshirt.
d You'll be fine. Freshman year barely counts. | It counts for my scholarship.
= I need a 3.2 to keep it, and I've got a 2.4. My parents went to my grandma for the rest of the money. She sold her car.
2 Who knows about the 2.4? | You. And now Saint Jude.
1 That's a lot of people in one number. | Yes! That's how it feels. It has a car in it.
f Have you tried the tutoring center? | I live there. They know my order.
p God will provide. | He provided a car. I'm the one spending it.
= I went to light a candle for it, and I couldn't. I felt like, who am I to ask? I only show up when I'm failing something.
2g He made you, and he loves you. He likes lost causes. |
1g You're allowed. God loves you when you're failing, too. |
f Go see your professor. God helps those who start. | So, office hours. Got it.
a God isn't a vending machine. | That's literally what I just said.
= My grandma says that, too. But there's got to be a limit. She'd have a limit. I've promised God I'd do better about forty times.
2g We can't promise our way back. Sin's a real debt. |
1g We all keep breaking them. That's sin. It's a debt. |
f Make it a small promise this time. | Forty-one.
d Forty's nothing. He gives you credit for trying. | That's sort of what I'm afraid it comes down to.
= A debt. So he's got a car in it, too.
2g He gave his life. Jesus paid all of it, and he rose. |
1g More than a car. Jesus died for our sins and rose. |
f So work hard, and pay your grandma back. | I'm going to. That isn't what we were talking about.
p And you should be grateful. | I am. I feel sick about it. That's gratitude, right?

@catholic
> I'm {me}. What brought you to Miami?
! I sat in the seat. Nobody said a word. My cousin just moved over.
= My cousins all came here. There are nine of us. Are you with a church? I did my confirmation, and my grandma cried, and that was sort of the finish line.
2 What did you think was past the finish line? | Nothing. That's what a finish line is.
1 I've got a big family, too. Somebody's always crying. | Ha. Yes. Usually at a baptism.
a It's supposed to be a starting line. | You sound like Father Mike.
p Did you mean it? | I was fourteen. I meant to get the money.
= They all still go. Every Sunday they save me a seat, and I say I've got a lab. On a Sunday. They know there's no lab.
2 What do you think they'd say if you told them why? | I don't know why. That's the part I can't tell them.
1 They're still saving the seat, though. | Every week. It kills me.
f Just go with them once. | You sound like all nine of them.
d Family pressure's rough. | They aren't even pressuring me. They just look at the chair.
= I know all the words, and I don't feel anything. I used to think that meant something was wrong with church. Now I think it might be me.
2g God made you, and he loves you. He's saving your seat. |
1g God loves you when you feel nothing, too. He's got a seat. |
f It's the style. Ours has guitars. | I don't think it was the guitar we were missing.
a Maybe it's the church. Try ours. | My mother would end me.
= That's a good line. The seat. But he'd know there's no lab.
2g He knows. We all make up a lab. That's sin. |
1g He'd know. Dodging God is sin, and we all do it. |
d It's a harmless excuse. | It's been two years of labs.
p So stop lying about it. | I'm telling you, aren't I?
= So the words weren't the problem. I was standing way at the back of my own life, saying them. How does anybody get from the back to the seat?
2g Jesus came to the back. He died for you, and he rose. |
1g Jesus brings you. He died for your sins and rose. |
p Start by telling your cousins the truth on Sunday. | That's a lot of walking for somebody at the back.
d You're overthinking it. | Maybe. It's the first time I've thought about it at all.

@catholic
> Hi, I'm {me}. I've been praying for people on campus, and I'd love to hear how you're doing.
! I said "hey" again last night. It felt less stupid.
= Oh. That's nice. My grandpa used to do that. He had a rosary for each kid in the family. Mine's on my key ring.
2 Used to? | He died in June. I haven't really told people here.
1 That's a good thing to carry around. | It gets caught on everything. I like it.
a We don't really use those, but it's a nice idea. | Okay. I wasn't asking you to.
p He was praying for your salvation. | You didn't know him.
= They put one in his hands at the funeral. I kept thinking, who's going to do mine now? Who's got my name?
2 What did it feel like, knowing he was doing it? | Like there was a light on somewhere.
1 I'm so sorry. That's a real thing to lose. | You're the first person who said it was a thing.
d He's in a better place now. | That's what everybody at the funeral said, too. Next to the ham.
f You could start doing them yourself. | It isn't the same, when you're the one.
= I tried to pray the other night, and I just said, "Hey." I felt so stupid. Is anybody even on the other end, when it isn't him?
2g Yes. God made you, and he loves you. "Hey" counts. |
1g God heard it. He made you, and he loves you. |
d That's sweet. Your grandpa would've loved it. | Maybe. That's not really what I asked, though.
f There are some good prayers you can memorize. | I know all of them. That's why I said hey.
= My grandpa was good, though. He'd talk to God like they were fishing. I'm not like him. I've done stuff here he'd be sad about.
2g He'd say he wasn't, either. We've all sinned. |
1g All of us have sinned. It breaks things with God. |
f Give one of those things up for a month, for him. | He'd see me fail it, too, then.
p Then you should make him proud. | He's dead.
= He used to say, "Pray for me, a sinner," and I'd laugh, because he was the nicest man in Ohio. He really meant that?
2g He did, and he knew who paid. Jesus died and rose. |
1g He meant it. Jesus died for sinners and rose again. |
d He was just being humble. | He wasn't just anything.
f You should ask your grandma about it. | I will. I'm asking you, though.

@catholic
> I'm {me}. I'm trying to learn what people here believe. Could I ask you?
! I wrote to my teacher, in Peru. I told her what I'd have said.
= I had religion class every day for years, and I still couldn't tell you what it's for. Can you? In one sentence?
2 I can try. What's your best guess first? | To keep you from having fun until you're too old to want it.
1 That's a good test. I might need two sentences. | I'll allow two.
p Sure. You're a sinner, and you need a Savior. | Wow. You went for it.
d Everybody has to find their own meaning. | That's what they say when they don't know, either.
= I got As in it, too. I can name all the sacraments. My teacher asked me once if I believed it, and I said, "Is that on the test?"
2 What would you have said if you'd told the truth? | That I was hoping somebody would talk me into it.
1 I gave answers like that in school, too. | She laughed, and then she looked really sad.
a So it was all head and no heart. | That's kind of a cheap shot.
f You should go back and talk to her. | She teaches in Peru now. So.
= So, okay, you're up. No sacraments, no test. What's it for?
2g Getting you back. God made you, and he loves you. |
1g God made you to know him. It's for getting you back. |
a Why didn't you ever ask your teachers? | I did ask. That's why I'm asking you.
p It's for the glory of God. | That was on the test.
= Getting me back implies I went somewhere. I was in the third row the whole time.
2g You can be gone in the third row. I was. That's sin. |
1g Attendance can't fix it. Sin puts us far from God. |
a Sounds like you were just going through the motions. | You really want me to lose, don't you?
d I didn't mean anything by it. | I kind of hoped you did.
= Nobody ever said it like that. They said sin, and I thought of a chart. You make it sound like I left somebody.
2g We did. Jesus came after us. He died, and he rose. |
1g We all did. Jesus died for our sins and rose again. |
d Charts are helpful for some people. | They weren't for me.
f The Catechism actually says it really well. | I got an A in the Catechism.

@curious
> Hey, I'm {me}. That's a lot of sticky notes. What are you reading?
! Theo came up on the roof. We made a new list.
= It's for philosophy. It's about whether anything matters. It's making me worse at sleeping. Wait, are you going to ask me about God? I have a list.
2 You have a list? What's at the top? | Hold on, it's on my phone. Okay. "Would he even like me?"
1 I'd love to hear the list. | It's color-coded. Don't judge me.
a I bet I can answer every one of them. | I bet you can't, and now I kind of want to watch.
f Try reading the Bible instead. You'll sleep better. | That's on the list, actually. Under "maybe."
= I started it in July. I used to lie on the roof with my friend Theo and we'd make them up. Then he got weird about it. He said thinking too much was depressing.
2 Did you stop talking about it, or stop talking to him? | Both. I didn't put that together until you said it.
1 I'd have liked that roof. | It was a really good roof.
d Well, he's not totally wrong. | Oh. Okay.
p Did you ever think God was calling you up there? | I think it was my brother's idea to get the ladder.
= So, top of the list. Say he's real. There are eight billion of us. Why would he like me, and how would I ever know?
2g He made you, roof and all. He loves you. Just ask him. |
1g God made you, and he loves you. He wants to be known. |
d Wow. That's a deep one. | You asked for the top of the list.
a Trick question. Eight billion's easy for God. | That's the how. I asked about the why.
= Okay, that's a real answer. Number two follows it. If he wants to be known, why is everything between us and him so foggy?
2g The fog's ours. We'd rather be God. That's sin. |
1g We'd all rather be God. It's sin, and it hides him. |
f You need to stop thinking and just believe. | That's what Theo said, only backward.
d Maybe it's supposed to be foggy. | That's a very philosophy-class thing to say.
= I'd rather be God. Huh. I mean, I do keep a list of things he has to explain to me before I'll talk to him. That's sort of the same thing.
2g He didn't wait for the list. Jesus died for us and rose. |
1g I've got a list, too. Jesus died for our sins and rose. |
p So put down the list. | I just started enjoying the list.
d That's a great way to put it! Keep the list. | I was sort of confessing something, there.

@curious
> I'm {me}. I like hearing what people believe, and why. Could I ask you?
! I told my roommate I was sorry about the punch card.
= I actually think about that a lot. My roommate went to church on Sunday, and I made fun of her, and I've felt bad all week. Why do people go?
2 What did you say to her? | "Did you get your punch card stamped?" She laughed, but not really.
1 It sounds like it's stayed with you. | It has. I didn't expect it to.
a Because they know something you don't. | Okay. That's a little smug.
f Tell her you're sorry, and go with her. | I'd be a tourist.
= She came back, and she'd been crying, but she looked good. Lighter. I've never come back from anywhere looking like that.
2 What would you want to put down, if you could? | Being the smart one. I'm so tired of being the smart one.
1 I'd be curious, too. | I'm so curious I'm being mean about it.
d Some people are just emotional. | She's in engineering. She cried once, at a bridge.
p That was the Holy Spirit. | I don't know what that means.
= I asked her about it, and she said, "I just remembered he likes me." Who says that? What does that even mean?
2g It means God made her, and loves her, smart or not. |
1g She's right. God made you, too, and he loves you. |
f Take her to lunch and ask her! | I will. I'm asking you, though.
p It means she's saved. | Saved from what? Me?
= I'd have to stop being the smart one for that to be good news. I don't know who I'd be. And I'm not very nice when I'm winning.
2g Me too. We want to win, even against God. That's sin. |
1g Wanting to be on top is sin. It cuts us off from God. |
d You can still be smart. Lots of Christians are. | That's not really the part I was worried about.
f Try complimenting her more. | I'm not doing a chore chart about it.
= So she isn't lighter because she's better than me. She put it down somewhere. Where do you put something like that?
2g On Jesus. He died for the winning, too, and he rose. |
1g She gave it to Jesus. He died for our sins and rose. |
f You find a good church. That's step one. | Is step two the punch card?
d Honestly, everybody does it differently. | That's not an answer. I know what an answer looks like.

@curious
> Hi, I'm {me}. That's a good-looking diagram. What is it?
! I drew it again. There's still a question mark. It's smaller.
= It's everything I believe, in circles. It's a mess. How would you even know if God was real? Like, what would count?
2 What's in the circle with the question mark? | My mom. She was sick when I was twelve, and she got better, and nobody can tell me why.
1 Maybe it's a lot of small things. | See, that I can draw.
a Just look at a sunset. | I've looked at sunsets. They're dust.
p You'd know if you asked him into your heart. | That's a different kind of diagram.
= My whole church prayed for her. Then the next year, my friend's mom got sick, and they prayed for her, too, and she died. So, question mark.
2 That's not only a math problem, is it? | No. I was at both of the potlucks.
1 I don't know why. I wish I did. | Thank you. Nobody will just say that.
p God always answers. Sometimes it's no. | Please don't say that to my friend.
f There's a great book on suffering. | Everybody has a book.
= If he's good, I can't make those two circles touch. If he's not good, I don't want to know him. Which is it?
2g He's good. He made you, he loves you, and he hates death. |
1g He's good. He made you and loves you. He hates death. |
a It's neither. God's too big for a circle. | She wasn't a tiny piece. She taught me to swim.
d I'd put that one down and come back to it. | I've been coming back to it for seven years.
= He hates it. Nobody ever told me he was against it. So then what's death doing here? Did he lose?
2g It came in when we walked away from God. That's sin. |
1g He didn't lose. Sin let death in, and we all have it. |
d Death's just part of life. It's kind of beautiful. | I was at the funeral. It wasn't leaves.
p It's here because of people like us. | You're saying it's her fault?
= So there's this one big line through the whole drawing, and everybody's on the wrong side of it. Is there anything that crosses the line?
2g Jesus did. He died on our side of it, and he got up. |
1g Jesus. He died for our sins and rose again. |
f You need a bigger piece of paper. | Ha. Yeah. I really was asking.
p Only if you believe it. | Believe what? You haven't said it yet.

@curious
> I'm {me}. Can I ask what's got you arguing with a podcast?
! I stopped paying the nine dollars.
= He said everybody has their own truth. And I was like, then why are you charging nine dollars a month for yours? Do you think there's just one?
2 What made it bug you so much? | My parents. They each had their own truth about the divorce.
1 Nine dollars is a lot for somebody else's truth. | Thank you! That's what I said to him.
a Yes. Jesus is the only truth. | You didn't even breathe first.
d Everybody's entitled to an opinion. | That'll be nine dollars.
= I got two versions of everything. Two houses, two stories. I'd sit in the car in between and try to figure out what happened. I was eleven, with a notebook.
2 What did you most want to be true, in the notebook? | That it wasn't because of me.
1 That's a lot for an eleven-year-old. | I had a really organized childhood.
d Lots of kids go through that. | And lots of kids had notebooks, probably.
f Have you ever talked to a counselor about it? | Yes. She was great. I'm talking to you, though.
= So I want there to be one true thing that's true in both houses. Does that exist? Don't sell it to me. Just tell me.
2g God made you, and he loves you. In both houses. |
1g There's a God, and he made you, and he loves you. |
a It has to. "There's no truth" beats itself. | You're selling it. I said don't sell it.
d I'd like to think so. | I'd like to think so, too. That isn't a yes.
= I want that. But something came apart. Two good people wrecked each other. If he made us and loves us, what happened?
2g We all came apart from God first. That's sin. |
1g Sin did. It splits us from God and each other. |
a They should have put God first. | They ran the bake sale.
d People grow apart. | That's version three, I guess.
= I do it, too. I keep score. I still have the notebook. It isn't just something that happened to me.
2g Jesus could've kept score. He died for us, and rose. |
1g I keep one, too. Jesus died for our sins and rose. |
f Burn the notebook. I'll help you build the fire. | You'd have to pry it out of my hands.
d You had good reasons to. | I did. I still do it, though.

@curious
> Hey, I'm {me}. I'm curious what people here believe. Got a couple of minutes?
! I got to four minutes. I didn't hate it.
= Sure. I like the question. I'm just not sure I'd like the answer. My lab partner's Muslim, my roommate's nothing, and I'm whatever's left.
2 What do you see in your lab partner that you'd want? | He stops. Five times a day, he just stops. I've never stopped for anything.
1 Whatever's left is a funny spot to be in. | It's roomy.
a They can't all be right, you know. | He's my friend. I wasn't asking you to grade him.
d All roads lead to the same place, right? | He doesn't think so. I asked him.
= I set a timer once, to try it. Five minutes, just sitting there. I lasted two. I didn't like who was in there.
2 Who was in there? | Somebody who's scared of being ordinary. All the time.
1 Two minutes is longer than most people. | It felt like a dentist's office.
f Try starting with one minute. | I have an app. It sends me disappointed messages.
d Meditation isn't for everybody. | I guess not.
= If you stop, what do you stop for? I'm really asking. Is it just being quiet, or is somebody supposed to be there?
2g Somebody's there. God made you, ordinary and all. |
1g God is. He made you, and he loves you. |
f It's just practice. Start with one minute. | I asked who was there. You gave me a bell.
p You're supposed to stop and worship him. | Supposed to, again.
= But if somebody's there, he'd see what I saw in the two minutes. I couldn't wait to get out. And I'm the one who lives there.
2g That's sin. It's why quiet feels like getting caught. |
1g He sees mine, too. It's sin. It feels like getting caught. |
d You're too hard on yourself. You seem great. | That's the ordinary-person speech. But thanks.
a Then you admit you need him. | I admit I didn't like the timer.
= Getting caught. Yes. That's it. Who'd sign up to get caught five times a day?
2g Somebody who's safe. Jesus died for all of it and rose. |
1g Somebody forgiven. Jesus died for our sins and rose. |
f You get used to it. | That isn't really a reason.
d Ha. When you put it like that. | I wasn't only being funny.

@busy
> Hi, I'm {me}. Can I ask you a question, or is this a bad time?
! I played for the whole hour. The list was still there after. It was fine.
= It's always a bad time. I'm taking eighteen credits. I think I made a mistake. You can ask while I eat.
2 What would you drop, if you could? | Honestly? Everything but orchestra. And that's the one that doesn't count.
1 I'll be quick. Finish your sandwich first. | You're the first person today who didn't want something by five.
f You should drop a class. The deadline's soon. | I made a spreadsheet about it already.
p You'd have more peace if you put God first. | I can put him down for the spring.
= I play the cello. It's the only hour nobody grades. I skipped it twice this week for a group project about teamwork.
2 What happens to you in that hour? | I stop hearing the list. It's the only time.
1 I drop the good things first, too, when I'm busy. | Why do we do that? It's so dumb.
d You've got to do what you've got to do. | Yeah. That's what I keep telling the cello.
f You need better time management. | I have four planners.
= If I stop moving, I remember everything I haven't done. My mom says I should rest. Rest on what? What do you guys even mean by that?
2g God loved you before the list. For no grade. |
1g Rest on God. He made you, and he loves you. No grade. |
f Take one whole day off every week. No email. | So it's one more thing I'd be behind on.
d A nap, mostly. | I haven't had a nap since middle school.
= No grade. I don't know what to do with that. I think if I'm honest, I like the list. If I'm behind, at least I'm needed.
2g Me too. I'd rather be needed than loved. That's sin. |
1g We'd rather be needed than loved by God. That's sin. |
d I'm the same way! Some people need to stay busy. | I'm not getting some sleep.
p So your list is an idol. | Can I finish my chips?
= Loved or needed. That's a rude thing to say to a person with eighteen credits. So what, I just stop earning it? It's not like it does itself.
2g Jesus did it. He died, and he rose. "It is finished." |
1g It's finished. Jesus died for your sins and rose. |
f Start with one evening off a week. | Okay. I'll put it on the list.
d You'll figure out a balance. | People love that word.

@busy
> I'm {me}. You look like you're running three things at once.
! I asked my sister to pray I'd get a day off. I got a day off.
= Four. I've got maybe ten minutes before my shift. If this is a survey, go.
2 No survey. How are you doing with the four things? | Oh. Um. Badly?
1 Can I walk with you? | Sure, but I walk fast.
p Ten minutes is enough to change your life. | You people are always so dramatic.
f You've got to learn to say no. | Okay. No.
= I send money home. It isn't a sad story, it's just math. My sister needs braces, and I've got two legs and a name tag.
2 Does she know it's you? | No. My mom tells her it's insurance. I like it that way.
1 That's a really good thing to do for somebody. | It's just what you do.
d Have you looked into financial aid? | Wow. No. What a new idea.
p God sees your sacrifice. | He can see it from the fryer.
= You know what's dumb? She's the one who prays for me. She's eleven. She asked me what I wanted her to ask for, and I couldn't think of one thing.
2g It isn't dumb. God loves you, not just what you carry. |
1g Ask to know God. He made you, and he loves you. |
f Tell her to ask for more hours in the day. | Ha. Yeah. That's what I said, too.
d That's adorable. Tell her you want snow. | She'd know I was dodging. She's eleven, not five.
= I don't let anybody carry anything for me. I get mad when they try. My roommate paid for my pizza, and I didn't talk to her for a day.
2g We won't owe anybody, even God. That's sin. |
1g We tell God we've got it handled. That's sin. |
d You're just independent. | That's a nicer word for it.
a Honestly, that might be pride. | I know that. I was the one telling you.
= So, what, I let God buy the pizza?
2g It cost him more. Jesus paid with his life, and rose. |
1g You do. Jesus died for our sins and rose again. |
d Ha! Sure. If that helps. | I was sort of being serious.
f You start by letting your roommate help you. | Baby steps. Okay. But that isn't what I asked.

@busy
> Hey, I'm {me}. Is there room at this table, or is that all yours?
! I told my dad about the B-minus. He said, "Huh." That was it!
= That's all mine, but I can stack it. I'm rushing, I'm in student government, and I've got a B-minus in something for the first time in my life. What's up?
2 Which of those three keeps you up at night? | The B-minus. And then I feel stupid that it's the B-minus.
1 I'm impressed you can still say full sentences. | Give it an hour.
d A B-minus isn't bad! | You're not from my family.
f You should drop one of those. | Which one? No, really. Which one?
= My parents have a wall. All of our awards, in frames. My sister's side is full. There's a space on mine with a nail already in it.
2 What's it like to walk past that nail? | Like it's looking at me.
1 That's a lot of pressure for a wall. | It's a very judgmental wall.
d They're just proud of you. | They're proud of the nail.
f Tell them to take it down. | You tell them to take it down.
= Do you ever feel like if you stopped being impressive, people would be nice about it, and then they'd just sort of drift away?
2g Yes. But God loves you. He's got no nail to fill. |
1g God wouldn't. He made you, and he loves you. |
d No! Real friends don't care about that stuff. | They would say that. They're very nice.
p Only God's opinion matters. | Then I've got somebody else to impress.
= See, I'd just try to impress him, too. I'd be the best at church. I'd have a color-coded Bible inside of a week.
2g I've done that. Even God becomes about us. That's sin. |
1g We can't win God over. We've all sinned. |
f At least you'd be reading it. | Point for me, I guess.
d You'd be great at church! | That's the problem.
= Then I don't know what you'd want me to do. I don't have another way of doing things. It's this or the floor.
2g Jesus was enough for you. He died, and he rose. |
1g A third thing. Jesus died for your sins and rose. |
f Try dropping one thing, like student government. | And then I'd be impressive with an extra evening.
p You need to surrender. | That's a very stressful word.

@busy
> I'm {me}. I see you here every day at this same table.
! I found out that nurse's last name. It's on my wall now.
= Pre-med. I live here. I don't have room for one more thing this semester, just being honest.
2 I won't add anything. How are you holding up? | I don't know. Nobody's asked me since orientation.
1 That's fair. I respect an honest no. | Thanks. Most people hand me a flyer.
p You make time for what matters. | Wow. Okay.
f Have you tried studying in shorter blocks? | Yes. I've tried every size of block.
= I want to be a doctor because of my mom's nurse. She came in on her day off, just to do my mom's hair. I think about it all the time. I haven't talked to a person in four days.
2 You came for that, and it's made you alone. | Yeah. Wow. Yeah.
1 A nurse like that sat with my family once. | Then you know. I don't even know her last name.
d It'll be worth it in the end. | It's eleven years until the end.
f You should volunteer at the hospital. | In which hour?
= Why did she do that, though? She wasn't paid. My mom didn't even make it. What makes a person do something like that for somebody who's dying?
2g She was a picture of God. He made you. He loves you. |
1g God loves people like that. He made you, too. |
d Some people are just born like that. You are, too. | I don't think you can, though.
p Maybe she was witnessing to her. | She was braiding her hair.
= I'm not like that. I walked past somebody crying in the bathroom on Tuesday, because I had flash cards. I'm going into medicine, and I had flash cards.
2g I've walked past people, too. That's sin. It's in us. |
1g The Bible calls that sin. It cuts us off from God. |
d You had an exam. Give yourself a break. | It wasn't even a hard one.
f You can't pour from an empty cup. Block out an hour. | I told you about a person crying, and you've got a calendar.
= If I were a patient, I'd want the chart. What's the prognosis on that?
2g Bad. But Jesus took the disease. He died, and he rose. |
1g There's a cure. Jesus died for our sins and rose. |
p It's fatal. The Bible says so. | Do you have any training in this?
d I'm not sure it works like that. | It was a metaphor. You could have just gone with it.

@guarded
> Hi. I'm {me}. Would it be okay if I sat here?
! You still know my name. I was sort of checking.
= Depends. Who are you with?
2 Cru. We talk about Jesus. You can tell me to go. | Huh. You just said it.
1 Just me right now. But I'm in a Christian group. | Okay. I figured.
d Oh, nobody. I'm just being friendly. | People who are just being friendly don't say that.
a Does it matter? | It does to me.
= I ask because the last people who sat there were really nice to me for a month. I said no to their retreat, and I never heard from them again.
2 So they were counting, and you found out. | Yeah. That's it. I was a number.
1 I'm sorry. I've been dropped like that, too. | Then you know. I still duck when I see them.
a They probably just got busy. | All eleven of them?
f You should give people another chance. | I'm giving you about three minutes.
= So let me save us both some time. If I tell you right now that I'm never joining anything, do you still want to know my name?
2g Yes. God made you, and he loves you. He's not counting. |
1g I do. God knows it already, and he loves you. |
p Never is a long time! God might surprise you. | See, that's a no.
d Of course! You'd really like our retreat, though. | And there it is. Three minutes. That's a record.
= Okay. That was better than I expected. But if God's not like that, why are his people? They used his name the whole time.
2g They used him to get what they wanted. That's sin. |
1g They sinned against you. It's in all of us. |
a You can't judge God by them. They meant well. | You're sticking up for them. You weren't even there.
d Every group has a few bad ones. | It was the whole group.
= You didn't stick up for them. I was waiting for that. So what did he do about it? Or does he just let people use his name?
2g He was dropped, too. Jesus died for that, and rose. |
1g He took it seriously. Jesus died for our sins and rose. |
f You should tell them how they made you feel. | I'm good.
p He'll judge them for it. | That isn't what I was hoping for, weirdly.

@guarded
> Hey, I'm {me}. I'm not signing anybody up for anything. I'm just asking how people are doing.
! I sat with my back to the wall again. I left a chair, though.
= Fine. I've had this conversation before, and it didn't go great.
2 What happened the last time? | The guy cried. Then he told me I was going to hell. In that order.
1 Then let's talk about lunch. | Lunch was bad, too.
a I'm not like other people who do this. | That's what the last one said.
p Maybe that's a sign you needed another one. | I'm going to start sitting facing the wall.
= I'd told him something true. About me, about home. I don't do that. And he used it, like I'd handed him a tool.
2 You trusted him with it, and he spent it. | Yeah. I still go hot when I think about it.
1 I won't ask you what it was. | Thank you. Really.
f You have to be able to forgive him. | Is that what I have to do.
a I'm sure he meant well. | He might have. I still walked home in the rain.
= I'll tell you what I couldn't say to him. I'm not scared that there's no God. I'm scared there is one, and he's like that guy.
2g He isn't. He made you, and he loves you. You're safe. |
1g The real God made you, and he loves you. |
a That's just one bad source. Don't write him off. | See, that. That's how he talked.
p Well, the Bible does talk about hell. | And there we are.
= You say that. But that guy wasn't totally wrong about me. That's why it worked. There's stuff there. I'm not clean.
2g I'm not, either. Nobody's outside it. That's sin. |
1g We've all sinned. Nobody's outside it. |
d Don't say that! I'm sure it's not that bad. | You don't know what it is. You just wanted it to be small.
a So he had a point. | Okay. We're done, I think.
= Nobody's outside it. Including you. Okay. So how does anybody say that and not cry, or yell at people in a dining hall?
2g Jesus knew it all, and he died for it. Then he rose. |
1g It isn't the end. Jesus died for our sins and rose. |
d Some of us do cry. | Please don't.
f You just learn how to be tactful. | Tactful isn't what I'm asking about.

@guarded
> I'm {me}. This is a strange thing to ask a stranger. What do you think about faith?
! I sang in the car. By myself. It was okay.
= My last church wasn't a safe place. So. That's what I think about it.
2 I'm really sorry. You don't have to tell me more. | People usually lean in at that part. You didn't.
1 I've been hurt in a church, too. I'm sorry. | Huh. And you still go?
a They're not all like that. | I know that. I'm not stupid.
f Have you reported it? | I'm not doing this with you.
= People there knew. That's the part. They told my parents they'd be praying about it, and then they asked me to keep singing in the band.
2 They protected the place, not you. | You're the first church person who's ever said that sentence.
1 That makes me angry. | Good. It should make somebody angry.
p God can use even that. | He can leave it alone.
f Have you thought about counseling? | I have a counselor. She's good. She'd hate that you asked it like that.
= So where was he? That's all I want to know. Everybody there talked to him like he was in the room. Where was he?
2g Not with them. He loves you, and he was furious. |
1g God loves you. I think he was with you, and furious. |
a He was there. He just gives people freedom. | You're explaining it to me. Please don't.
d I guess we'll never know. | Yeah. I guess we won't.
= Furious. They always said I was the one who was angry. They said it was a sin. What do you call what they did?
2g That's what sin is. It wrecks what God loves. |
1g I'd call it sin. Your anger isn't the problem. |
d I wouldn't want to label it. | Everybody was very careful about labels then, too.
a Both can be sin. | You just had to, didn't you.
= I don't want it to be fine. If you tell me he just forgives everybody and it's fine, I'm going to leave.
2g It isn't fine. Jesus died over it. Then he rose. |
1g He never said fine. Jesus died for sin and rose. |
p You'll have to forgive them, for your own sake. | They gave me that one, too. Word for word.
f You'll feel better when you let it go. | I'm not carrying it because I like it.

@guarded
> Hey, I'm {me}. I figured I'd say hi before I lost my nerve.
! My dad called. I said no, and nobody got mad.
= You seem nice. That's usually how it starts.
2 How does it usually go after that? | They want something. Then I'm rude, and it's my fault.
1 That's fair. I'll try to be only medium nice. | Ha. Okay. That got me a little.
a You don't have to be so suspicious. | Said every suspicious person ever.
d Well, I am nice! | Okay.
= My dad's in sales. He could make you feel like the only person in the world until you signed. I grew up watching it from the car.
2 Did he ever do it to you? | Every other weekend.
1 So you can spot it a mile off. | From the parking lot.
f It might help to talk to him about it. | He'd love that. He'd close me by dessert.
d Sales is a tough job. | He's very good at it.
= So here's how I'd put it. If Jesus is so great, why does he need you walking around? What's he get out of it?
2g Nothing. He made you, and he just loves you. |
1g No commission. God made you, and he loves you. |
a Somebody told me. It'd be selfish not to tell you. | That was smooth. My dad would hire you.
d I guess I just enjoy it. | That's what my dad says.
= Everything's got a catch. There's always a page two. What's on page two?
2g We've all told God to stay out. That's sin. That's page two. |
1g We've all sinned. It cuts us off from God. |
d No catch! What have you got to lose? | "What have you got to lose." He had that on a mug.
p Page two is that you have to give up everything. | There it is. Okay.
= Most people would've saved that until I'd signed. So I'm in the hole with him. What's he want for it? What's the number?
2g More than we've got. Jesus paid. He died, and he rose. |
1g You don't pay. Jesus died for our sins and rose. |
p Your whole life. | I knew it.
f It isn't about numbers. You have to have faith. | My dad says that when he doesn't want to tell you the number.

@warm
> Hi, I'm {me}. Is this seat taken?
! They threw me a party. It was a week late, and I cried on the cups.
= Sit, sit! I've been staring at the same page for an hour. I'll talk about anything that isn't chemistry.
2 Deal. What's the best thing that isn't chemistry? | My floor. I made everybody learn each other's birthdays.
1 I once spelled my own name wrong on a quiz. | I love you already.
p How about Jesus, then? | Wow! Okay! Straight in!
d You should probably finish it, though. | Yeah, probably. Ugh.
= I'm the one who knows everybody. I plan the thing, I bring the cups. Last Tuesday it was my birthday, and nobody said anything.
2 Oh. The one person who knew all the dates. | I put it in the group calendar, too. I checked.
1 I'd have brought you a cake. Happy birthday. | Thank you. You're the first one. It's Friday.
d They probably just forgot. | I know they forgot. That's what happened.
f You should have reminded them. | Then it's a party I threw myself.
= I wasn't even mad. I just thought, if I stopped bringing the cups, would I have anybody? You're the God person, right? What does he do with that?
2g He loved you before the cups. He made you. |
1g God made you, and he loves you. No cups needed. |
d You'd have tons of people! Everybody loves you. | They love the cups.
f Test it. Skip the cups for two weeks. | I already know what would happen. That's why I bring the cups.
= That makes me want to cry, so let's not. I don't know, though. I'm not really that nice. I keep track. I know who didn't say it.
2g I've got a list, too. Even with God. That's sin. |
1g The Bible calls that sin. It gets between us and God. |
d You are so nice, though! I'll bring you cups. | That's sweet. You kind of missed it, though.
a Then it wasn't really kindness, was it? | Ouch. Wow.
= I've never told anybody about the list. I thought if people saw it, they'd leave. So what does he do with a person like that? Does he bring cups?
2g Better. Jesus saw the list, died for you, and rose. |
1g He stays. Jesus died for your sins and rose again. |
f Throw the list away! You'll feel so free. | It's in my head. I can't throw it away.
d Everybody would still love you. | You don't know that, and neither do I.

@warm
> Hey, I'm {me}. I think you have on two different shoes.
! I sat with the trumpet kid. We smelled like valve oil.
= I do! It's on purpose. It gets people to talk to me. It worked on you! What's your story?
2 I faked being fine, too. What do the shoes do for you? | Oh. Um. Same thing, I think. The fine part.
1 I talk to strangers for fun. No shoes required. | That's so much braver than shoes.
d Oh, I'm pretty boring. | Nobody's boring! Okay, some people.
p I was lost, and now I'm found. That's my story. | Like the song?
= At my old school, I ate lunch in the band hallway for two years. So when I got here, I decided I'd be a person who wears two shoes.
2 Where did the band hallway kid go? | I don't know. I left them there. Is that mean?
1 I'd have eaten with you. | You'd have hated it. It smelled like valve oil.
d Well, look at you now! | Yeah! Look at me now.
f You should just be yourself. | Which one?
= People like me here. They really do. And then I go up to my room, and I think, they like the shoes. Do you ever feel that?
2g Yes. God made the hallway kid, and he loves that kid. |
1g God loves you without the shoes. He made you. |
d They like you! The shoes are just the way in. | See? That's the shoes laughing.
f You'll feel better when you find your people. | I've got forty people.
= He'd be the only one. I don't even like that kid. I see somebody eating alone now, and I walk faster. I should be the one who sits down.
2g That's hard to say. We hide from God and people. It's sin. |
1g I walk faster, too. That's sin. It cuts us off. |
d You can't save everybody. | I didn't sit with one person.
f So go sit with one today. | Okay. Maybe. That isn't really the thing, though.
= I walked right past a kid with a trumpet case on Monday. If God's like you say, he's got to be so disappointed. What do I even say to him?
2g Say that. Jesus died for the walking past, and he rose. |
1g Tell him about Monday. Jesus died for you and rose. |
f Go find that kid tomorrow and say hi. | So I should fix it first, and then talk to him.
p Tell him you're sorry, and don't do it again. | I'm going to do it again. I know me.

@warm
> I'm {me}. Can I ask you something? Does your floor actually know each other?
! I knocked. It was somebody from the third floor.
= Ooh, good question. I know everybody on my floor, and I don't think any of us actually know each other. We know each other's snacks.
2 What do you wish they knew about you? | Oh. Wow. That I'm not sleeping.
1 I didn't know my neighbors, either. I knew their music. | Ha. Yes. Mine's all sad country.
d That's how it goes in a dorm. | I guess. It's kind of sad, though, right?
f You should start a floor dinner. | I started three.
= Somebody was crying in the bathroom last night. Four of us were brushing our teeth. We all just looked at the sinks.
2 What did you want to do? | Knock. I had my hand up and everything.
1 I've looked at a sink like that. | It was a very clean sink by the end.
a Why didn't anybody say something? | I don't know. I've been asking myself that all day.
d They probably wanted privacy. | That's what we all said, after.
= It was me two weeks ago. Same stall. I heard people brushing their teeth. So why couldn't I do it? What's wrong with me?
2g God heard you in that stall. He made you. He loves you. |
1g God heard you. He made you, and he loves you. |
d Nothing! Nobody knows what to do in a bathroom. | That's what all four of us told ourselves.
f Next time, just knock. | I've got it on a sticky note now. "Knock."
= If he heard me, he heard the other person, too. And he saw me put my hand down. I felt it. It was like I picked myself over them.
2g I do that, too. It's sin, and it's like a shut door. |
1g That's sin. It shuts a door between us and God. |
f Put a note up in there with your room number. | That's nice. I was talking about me, though.
p Well, he did see it. | I know. I just said that.
= A door. Yeah. And everybody on both sides is brushing their teeth. So did anybody ever knock?
2g Jesus came in. He died on our side of it, and he rose. |
1g Jesus did. He died for our sins and rose again. |
f You could be the one who does. | I'd like to be. I'm asking who did it for me.
d Ha. Not in my dorm. | Not in mine, either.

@warm
> Hi, I'm {me}. You just said hi to three people before you got to me.
! The guy on the sidewalk said hi first.
= I'm from a tiny town. You say hi or your mom hears about it. Are you from the church thing? I love church things. There's always soup.
2 What was your church like, back home? | My uncle played the organ badly, and everybody let him.
1 I can't promise soup today. | I'll get over it.
p Soup won't save you! | It's come pretty close.
d We mostly do pizza. | Pizza's fine. It isn't soup.
= Back home, the lady at the gas station knew my order. Here I said hi to a guy on the sidewalk, and he checked behind him.
2 You're trying hard not to disappear. | I have. It's a lot of hi's.
1 I grew up someplace small. I miss being waved at. | Right? A wave doesn't cost anything.
d You'll get used to it. | I don't really want to get used to it.
f Try joining a couple of clubs. | I joined nine.
= I've never felt invisible before. At home, I thought being known was just how it was, like air. Do you think God's like the gas station, or like the sidewalk?
2g The gas station. He made you, and he knows your name. |
1g The gas station. God knows you, and he loves you. |
d Give it a semester. You'll know the whole quad. | I asked you about God, and you gave me a quad.
a He's more than a gas station. | I know he's more than a gas station.
= Can I tell you what I don't miss? Everybody knew what my dad did, too. We all still brought soup. Nobody ever said it out loud.
2g Every house has something wrong in it. God calls it sin. |
1g God says it. We've all sinned, and it cuts us off. |
a Small towns are like that. You're better off here. | Hey. That's my town you're talking about.
f You could write to somebody there about it. | And say what? "Good soup"?
= I'd want somebody to say it and still come over. I don't think I've ever seen both.
2g That's Jesus. He said it, came over, died, and rose. |
1g Jesus did both. He died for our sins and rose. |
d That'd be nice. | Yeah. It would.
f You can be that for people here. | I'd have to see it first.

@seeker
> Hey. I'm {me}. You look like you're a long way off. Is it okay if I sit?
! I haven't been on the shower floor since. I wanted you to know that.
= Yeah. It's funny you'd come over. I prayed last night for the first time in years. I said, "If you're there, send somebody." I felt stupid.
2 That's not stupid. What was going on last night? | I couldn't breathe right. I sat on the floor of the shower with the light off.
1 Well. Hi. I'm somebody. | Ha. Oh, man. Okay. Hi.
p That was God! He sent me to you! | That's a lot. I'm not sure I'm ready for that.
d That's a funny coincidence. | Yeah. Probably that's all it is.
= I hurt somebody I love. Over the summer. I keep playing it back, and I'm the villain in every version. I can't get to one where I'm not.
2 You've stopped arguing with it. That's a hard place. | I'm so tired of arguing with it.
1 I've got one of those that plays back, too. | Does it ever stop?
d I'm sure you're not a villain. | You weren't there.
f Have you said you're sorry? | In every way I can think of.
= If he's there, and he knows what I did, why would he send anybody? I wouldn't.
2g He isn't like us. He made you, and he loves you now. |
1g God's kinder than we are. He made you. He loves you. |
d Villains don't feel bad about it. You're fine. | Sometimes I don't feel bad. That's what scares me.
p He sent me so you'd repent. | I've been doing nothing else since July.
= I want that so bad it scares me. But it can't just be nice. What I did was real. If he says it's fine, he's wrong.
2g You're right. He calls it sin. It has to be dealt with. |
1g He calls it sin, and it has to be dealt with. |
d You've got to forgive yourself. | People say that. I don't think I'm the one who can.
f Focus on not doing it again. | That doesn't undo it.
= Dealt with how? I've tried to pay it back. I'd do anything. There isn't enough I could do.
2g No. So Jesus did it. He died for that, and he rose. |
1g You can't. Jesus died in your place and rose again. |
f Have you tried writing it all in a letter? | I've written nine. There isn't a tenth one in me.
d Give it time. | It's been five months.

@seeker
> I'm {me}. I've been praying for people on campus. How are you, really?
! I texted him. He said, "What time should I pick you up?"
= Really? Can I ask you something kind of serious? Is it too late for somebody like me?
2 I don't think so. What makes you ask? | I walked out on all of it. Loudly. I was kind of proud of it.
1 No. And I'm glad you asked me. | You said that fast.
d Too late for what? You're, like, twenty! | Yeah. Never mind. It's dumb.
p It will be, someday. That's why today matters. | That's sort of what I was scared of.
= I told my youth pastor off in the parking lot. In front of everybody. He'd driven me to school every day for a year when my mom couldn't.
2 What did he do? | He said, "Okay. The ride still stands." I never answered him.
1 I owe somebody a call like that, too. | I still have his number. I look at it.
f You should call him. | I know I should. I've typed it out about thirty times.
d I'm sure he's forgotten about it. | That'd be worse, I think.
= I keep thinking about that. "The ride still stands." Would God say something like that? Or is that just him being a nice guy?
2g I think he got it from God. God still loves you. |
1g God does say that. He made you, and he loves you. |
a A pastor's supposed to be nice. | It wasn't his job. He just did it.
d He sounds great! You should call him. | Maybe. I was asking about the other one.
= I meant it, though. That's what you've got to understand. I didn't have doubts. I wanted him gone. God, I mean. I wanted to drive.
2g "I wanted to drive." That's sin. I've wanted it, too. |
1g We all grabbed the wheel. The Bible calls it sin. |
a You were just upset. You didn't really mean it. | I just told you that I meant it. You have to let me have meant it.
p Then you need to tell him you were wrong. | I was working up to it.
= So he's supposed to just come get me? After that? What does it cost him, to say it still stands?
2g Everything. Jesus died to come get you. Then he rose. |
1g His life. Jesus died for our sins and rose again. |
f You have to meet him halfway. | I don't know where halfway is.
d Nothing! He's God. | Then it doesn't mean very much.

@seeker
> Hi, I'm {me}. Are you waiting for somebody, or can I sit on the steps with you?
! I went in. I sat in the back. The baby yelled the whole time.
= Not waiting. I walked past a church on Sunday, and I stood outside for ten minutes. I didn't go in. I don't know why I'm telling you.
2 What did you hear, from outside? | Singing. And a baby yelling. It sounded like a house.
1 I'm glad you told me. | You've got one of those faces.
f You should go in next time! They'd love to have you. | I know the door opens. That isn't what it was.
p God was calling you inside. | Maybe he could've used a louder voice.
= I moved six times growing up. I'm good at standing outside of places. I can tell you from the porch whether I'm going to fit.
2 What did the porch tell you about that one? | That I wanted it. That's never good.
1 Six times is a lot of porches. | I've got a system.
d Moving must have been fun, though! New places! | Sure. It was super fun.
f You've got to take a risk sometime. | That's what the counselors said. At all six schools.
= I looked through the window, and there was an empty seat near the back. I thought, that's either for nobody or it's for me. Isn't that crazy?
2g No. God made you, and he loves you. That seat's yours. |
1g It's for you. God made you, and he loves you. |
p It's a sign. You need to go in next Sunday. | I can hear myself leaving already.
a It was obviously for you. | You didn't see it.
= Every time I got close to somebody, we'd move, so I quit. I leave first now. I'd do it to him, too. I'd get close, and I'd be gone by March.
2g We've all left him first. That's sin. I'm out here, too. |
1g We all walk away from God. It's sin. We're all outside. |
d You had good reasons. | I did when I was nine.
f So don't leave this time. | Oh. Okay. Thanks.
= So we're all on the sidewalk. That makes me feel better and worse. Does the door just stay open forever? What if I can't make myself go in?
2g Jesus came out. He died for the leaving, and he rose. |
1g It's open. Jesus died for our sins and rose again. |
p It won't be open forever. | I'm kind of used to that.
f I'll go with you. We can always slip out the side door. | You found me an exit. I'm good at exits already.

@found
> Hey, I'm {me}. I'm asking people what they think about Jesus. Do you have a minute?
! I turned the fan off.
= Wait, really? I'm a Christian. I thought I was the only one on my floor. I've been here since move-in, and I haven't found anybody.
2 What's that been like, being the only one? | Quiet. I pray with the fan on, so nobody hears.
1 You're not the only one anymore. | I might cry. I'm not going to, but I might.
d Oh, great! Then you don't need me. | Oh. Okay. I mean, I kind of do.
a You haven't told anybody on your floor? | No. I feel bad enough about it.
= My roommate asked what the fan was for. I said I run hot. It was forty degrees out.
2 What were you scared she'd say? | "Oh." Just "Oh." And then she'd be careful around me.
1 Ha. I've had a fan like that. | Everybody's got a fan, I guess.
p Jesus said not to be ashamed of him. | I know what he said.
f You have to just tell her. | How, though? That's the part I don't have.
= I want to tell her. I just don't know where you start. If it were you and her, what would you say first?
2g "God made you, and he loves you, fan and all." |
1g Start with God. He made her, and he loves her. |
d You'll know when the time comes. | It's come about nine times.
f Leave a booklet on her desk. | She'd use it as a coaster. I'd like to talk to her.
= I could say that. I could really say that. But then I'd get to the hard part, and I'd sound like I think I'm better than her.
2g Go first. Tell her you've sinned, too. You hide. |
1g Say "we." We've all sinned, and we hide from God. |
a Well, you can't leave it out. | I wasn't going to leave it out.
d You could never sound like that! You're so gentle. | Someday's what I've been doing since August.
= The fan's part of it. I could tell her I've been hiding. Okay. Then what do I say about Jesus? Say it like you'd say it to her.
2g "He knew I'd hide. He died for me anyway, and he rose." |
1g "Jesus died for our sins and rose again." |
f I'll send you a video that explains it. | I can't play her a video.
d However you say it will be fine. | You keep saying that, and I keep not doing it.

@found
> I'm {me}. I like the camp shirt. Was that a good summer?
! Dev stayed until two in the morning. I didn't choke.
= I love Jesus, if that's what you're asking! I was a counselor. Nine-year-olds. I had an answer for everything, and then I came here.
2 What didn't you have an answer for? | My friend Dev. He asks me real questions, and I say, "That's a great question."
1 Nine-year-olds are a hard crowd. | One of them asked me if God has knees.
d Well, camp isn't real life. | I guess not. It felt like it was.
f You need to study up. I can give you a list. | I've got a list. I need, like, a person.
= Dev's mom died when he was little. He's not mean about it. He just looks at me and says, "Okay, so walk me through it." And I choke.
2 Maybe he isn't after an answer. What do you feel? | Love. I just love him so much, and I'm so scared I'll wreck it.
1 I'd choke, too. | Really? You do this all the time.
f Tell him it was God's plan. | I'm never going to say that to him.
p You might be the only Bible he ever reads. | That's making it worse.
= He's coming over tonight. If he asks again, where do I even start? Can we do it, like, you be me?
2g "I don't know why, Dev. But God made you. He loves you." |
1g Tell him God made him, and God loves him. |
a Ask him where right and wrong come from. | His mom died. I don't want to win.
f Bring him to me, and I'll talk to him. | He's asking me, though.
= Okay. That didn't sound like a pamphlet. So he'll say, "If he loves me, why's it all so broken?" He always says that.
2g "Because we are, Dev. Me first. That's sin." |
1g Say we all turned from God. That's sin. You go first. |
a Tell him there's no love without free will. | He would. And then he'd go home, and nothing would've happened.
d That one's tough. I'd change the subject. | That's what I've been doing.
= Me first. Yeah. I never say that part. I think he thinks I think I'm fine. And then, the good part. How do you say it so it isn't corny?
2g "Jesus knows what a grave is. He died for us, and rose." |
1g Say it plain. "Jesus died for our sins and rose." |
f Use the bracelet with the colored beads. | I've got one on. He's nineteen, though.
d It's always going to be a little corny. | It didn't feel corny when I was the one hearing it.

@found
> Hi, I'm {me}. I'm trying to meet people who'd want to talk about faith.
! I found my keys. And I said it at lunch, out loud.
= I follow Jesus. I almost didn't come to Miami, because I was scared I'd lose my faith. So far I've just lost my keys.
2 What did you think would take it from you? | Parties, I guess. It wasn't parties. It's more like it just got quiet.
1 It got quiet for me, too, my first fall. | It did? Okay. I thought it was just me.
d You're not going to lose it. | That's what I tell my mom.
f You have to read your Bible every single day. | I know. I fell off in September.
= I used to be the brave one, in high school. I'd pray out loud at the flagpole. Here somebody said "Bible people" at lunch, and I laughed along.
2 What did you do with that, afterward? | I went and sat in the stairwell and said sorry to him. To Jesus.
1 I've laughed along, too. | It's such a small sound. It felt awful.
a Peter did that, you know. Three times. | I know. I thought of him right then.
p He said he'd deny the ones who deny him. | I know the verse. Thanks.
= I want to be brave again, but I want it to be real this time. Not a flagpole. Can you remind me? Like I've never heard it? Start at the start.
2g God made you, and he loves you. He isn't embarrassed. |
1g God made you. He loves you, and he isn't embarrassed. |
d You already know it. You'll get your nerve back. | I know I'll be fine. I asked you to tell me.
f Honestly, you just have to go for it. | That's flagpole talk.
= He isn't embarrassed. Okay. Keep going. Say the next part, even if it's about the laugh.
2g We want people's approval more than his. That's sin. |
1g We've all sinned. Laughing along is one way. |
d The laugh wasn't a big deal. | It was to me.
a Well, you did deny him. | I said keep going, not start swinging.
= Yeah. That's what it was. I don't want to skip it. Now tell me the rest.
2g Jesus died for that laugh, too. Then he rose. |
1g Jesus died for your sins, and he rose again. |
f Go back to lunch tomorrow and speak up. | That isn't the rest. That's me at the flagpole again.
d You know how it ends! | I do. I wanted to hear it.

@found
> Hey, I'm {me}. Can I ask you something I've been asking people? Do you ever pray?
! I said "So" to Marcus. He said, "So?" And I kept going.
= I've been praying for somebody to talk to about this! I'm serious. My church back home prays for this campus every Wednesday. What are you guys doing here?
2 To find people like you. What do they pray for? | That somebody on every floor would know Jesus. There are eleven of them. The youngest is seventy.
1 Looking for you, I guess! | Ha! I've been right here!
d Oh, just hanging out with people. | Just that? Okay.
p Winning souls! | That's one way to say it.
= Every floor. I counted mine. Thirty people. I know five of them. I've told zero. My church asks how it's going, and I say, "Good."
2 What stops you when you're right there? | I think I'll say it wrong, and it'll be my fault forever.
1 I've got a "good" like that. | It's a very useful word.
a Eleven people are praying, and you've told nobody? | I know how it sounds.
f Start with one a week. | I've started with one a week every week.
= Can I try it on you? Pretend you're Marcus, across the hall. He's nice. He thinks I'm nice. Okay. "Marcus, uh. So." What comes after "So"?
2g "God made you, and he loves you. I never told you that." |
1g "I think God made you, and he loves you, Marcus." |
d Marcus will probably be cool with it. | You're supposed to be Marcus.
f Don't plan it. Just invite him for pizza sometime. | I've been waiting for the time to be right since August.
= "God made you, and he loves you, Marcus." Whoa. Okay. Then Marcus says, "Cool, I'm good, though." He says that about everything.
2g "I thought so, too. But I'd pushed God out." Then wait. |
1g "I'm not. We've all sinned." Then wait for him. |
a Ask him what "good" means. That'll get him. | I live across the hall from him. I don't want to trap him.
d Then you did your part. | That was part one!
= And then I'd wait. I'm bad at that, but okay. Say he's still standing there. Now what?
2g "Jesus died for you and me, and he's alive." |
1g Tell him Jesus died for our sins and rose again. |
f Now give him a card for our meeting. | He'd put it on his desk, under his other cards.
d Now you can relax! | I'm sweating. I'm not going to stop here.

@seeker
> I'm {me}. Is that a journal? I can go, if you're in the middle of something.
! I wrote a different sentence today.
= No, stay. I keep writing the same sentence. "There has to be more than this." I've written it eleven days in a row.
2 More than what? Tell me about the this. | I got in here. I got the job. I got the guy. I made the list in ninth grade, and I finished it.
1 That's an honest thing to write down. | It's a really boring diary.
f You should write down what you're thankful for. | I did that for a month. It was a nice list.
d Everybody feels like that sometimes. | Eleven days, though?
= I got the call about the job in the stairwell. I screamed, I hugged somebody, and by the time I got to the bottom, it was gone. Four flights.
2 What was at the bottom of the stairs? | Just me. And a vending machine.
1 I've had that happen. Mine lasted about a day. | A day would've been great.
d Congratulations on the job, though! | Thanks. Yeah. Everybody says that.
p That's because the world can't satisfy you. | You sound like you've got that on a mug.
= So either I'm broken, or I'm ungrateful, or there's something the list left off. Do you know what it is? I'd really like to know what it is.
2g I think it's God. He made you, and he loves you. |
1g The list left off God. He loves you. |
d You're just tired. Take a weekend off. | I've had eleven of those. It doesn't sink. It leaks.
f You need a new list. | I'm so tired of lists.
= I never put him on it. I thought about it, in ninth grade. I wrote "God?" at the bottom, and I erased it, because he'd want to change the other ones.
2g I've erased him, too. We all do. That's sin. |
1g The Bible calls that sin. It cuts us off from God. |
d You were fourteen! | You can still see it. The eraser didn't really work.
a And look how that turned out. | Wow. Yeah. Thanks.
= I can still see where it was. I look at it every time. Is it a thing you can just write back in?
2g He can. Jesus died for the erasing, too, and he rose. |
1g You can. Jesus died for our sins and rose again. |
p You can. Do it today, in pen. | You're talking to me like I'm a deadline.
d Sure! It's never too late. | You make it sound like joining a gym.`;
/* J: answers to hearing about Jesus. W: the same, from students who already follow him. p, d, f, a: making it right after a reply that hurt. */
const TALK_MORE=`@J
= He died for that? I hadn't even done it yet. How is that already taken care of?
2g He knew, and he went anyway. Do you want that? |
1g He paid ahead. Do you want it? |
a It just is. You have to take it on faith. | That's not much of an answer.
d It's a mystery. Don't think too hard about it. | You were doing so well.
= I always thought it was about being good. You're telling me it's the opposite of that.
2g Good comes after. First, would you say yes to him? |
1g It's a gift. Do you want it? |
a Well, you still have to be good. | So it isn't the opposite.
p So now you've got no excuse. | I wasn't looking for an excuse.
= The rising from the dead part. You mean that literally? Like, he's alive? Right now?
2g Yes. He'd hear you today. Do you want to trust him? |
1g Right now. Do you want to talk to him? |
d I mean, it's what it means that's important. | So, no, then.
a There's a ton of evidence. Go look it up. | I was asking you.
= I don't know why I'm tearing up. This is so embarrassing.
2g It's not, to me. Do you want to trust him? |
1g You're allowed. Do you want to tell him yes? |
d Sorry! Let's talk about something lighter. | No, I was, um. Okay.
p That's the Spirit! Don't fight it! | I'm not fighting anybody. I'm just crying.
= If that's true, I've been carrying something I didn't have to.
2g You could put it down. Do you want to trust him with it? |
1g You can give it to Jesus. Do you want to? |
f Let go of it a little every night. | I've been trying that since high school.
d We've all got baggage. | Yeah. I guess that's true.
= Why would anybody do that for me? You don't know me. He doesn't owe me anything.
2g He just loves you. What would you say back to him? |
1g He knows you, and he loves you. Will you let him? |
d Because you're worth it! You're special. | I don't think that's it.
p So don't waste it. | That's a lot of pressure all of a sudden.
= So it's done? It's already paid for? Then what's left for me to do?
2g Just let him pay. Do you want to? |
1g Only to take it. Do you want to? |
f The basics. Church, a group, and the Bible every day. | So it's a lot, then.
d Nothing! You're all set. | That can't be right.
= I need a second. That's not how I heard it growing up.
2g Take it. Then tell me if it's something you'd want. |
1g Sure. After that, would you want to trust him? |
a You probably weren't listening. | I was listening. That's why I need a second.
p Don't wait too long. | I said a second.
= That's a big thing to believe. I'm not saying no. It's just really big.
2g It is. What's the biggest thing in the way? |
1g You can start small. Do you want to trust him? |
a It isn't that big. You trust chairs, don't you? | A dead guy came back. It isn't a chair.
d You could just start by coming on Thursday. | That's a pretty big jump down.
= Nobody ever told me it was for something. I thought he died because people were mean.
2g They were. He did it for you. Do you want that? |
1g It was to forgive you. Do you want that? |
d Yeah, a lot of people think that. | Oh. Okay.
a Didn't you pay attention at Easter? | I was looking for eggs.
= So what happens to me if I say yes? Do I turn into somebody else?
2g You'd still be you, and you'd be his. Do you want that? |
1g You get forgiven. Would you want that? |
d You won't even notice, at first. | Then what's the point?
f Well, you'd have to change some things. | I figured there'd be a list.
= I'd want to mean it. I've said yes to a lot of things I didn't mean.
2g I like that. So what's the honest answer today? |
1g Then don't rush. But if you mean it, will you tell him? |
p If you've got doubts, you don't really believe it. | Then I guess I don't.
d Everybody feels that way. | You say that a lot.
= Say all of that's true. My friends would think I'd lost it.
2g Some might. He won't leave you, though. Do you want him? |
1g Mine did, for a month. Would you still want him? |
d They won't care. | You don't know my friends.
a Then are they really your friends? | Okay. That isn't fair.
= So he knows everything about me, and he still did it.
2g All of it. He's asking for you. What do you say? |
1g Everything. Would you want to know him back? |
p And he'll know if you say no. | That's a creepy way to put it.
d Pretty cool, right? | It's a little more than cool.
= I've seen a thousand crosses. I never thought of one as being about me.
2g It is. Can you say yes to him, or is something in the way? |
1g It is about you. Do you want to trust him? |
d They're on everything now. Earrings. | Yeah. I've got some.
a That's because the church has gotten soft on it. | I don't know what that means.
= What if I say yes, and then I mess it up? I'm going to mess it up.
2g You will. He'd hold on to you. Do you want that? |
1g He'll forgive that, too. Do you want to trust him? |
f You'll get better at it. It's like the gym. | Then I know how this ends.
d You won't! You'll do great. | You don't know that.
@W
= I love Jesus so much. I forget how good it is until I hear somebody say it. So what do we do now?
2g We go together. Who on your floor hasn't heard? |
1g Would you want to help us? |
d Nothing! I just wanted to encourage you. | Oh. I thought maybe there was more.
f You could help set up chairs. | I can do chairs. I guess I hoped it wasn't chairs.
= Okay. I could say that. My hands are shaking, but I could say that. Would you come with me the first time?
2g Yes, until you don't need me. Who's first? |
1g Of course. When are you free this week? |
d I think you're ready to go alone. | I just said my hands are shaking.
f Practice in the mirror first. | I've been practicing in the mirror since August.
= I've been here all this time thinking it was just me. You have no idea what this did for my week.
2g Mine, too. Want to help me find the others? |
1g You're not alone. Will you join us? |
d Happy to help! | Okay. Well. See you, I guess.
a You could have come and found us, you know. | I didn't know there was an us.
= It's so simple when you say it out loud. Why did I make it so hard?
2g Because you care. Want to try it together this week? |
1g We all do. Want to learn how to share it? |
f You overthink things. | I know. I'm overthinking that.
d It's easy once you've done it a hundred times. | A hundred?
@S
= Can I ask you something? Why do you do this? Walk up to people, I mean.
2 Somebody did it for me once. I never forgot it. | Huh. So you're passing it on.
1 I like hearing what people think. | That's a weird hobby. I kind of respect it.
p Because people's souls are at stake. | Wow. Okay. No pressure on me, then.
d Honestly, I've got a goal to hit this week. | Oh. So I'm a number.
= My roommate just walked by and gave me a look. I'm going to have to explain you.
2 What would you tell them? | That you asked, and I kept talking. Which is true.
1 Tell them we're just talking. | We are. It's nice, actually.
f Call them over. They should hear this, too. | No. Please, no.
d Oh. Do you want to stop? | I didn't say that.
= Sorry, that's my phone. It's my group project. Nobody's done anything, and it's due tonight.
2 Do you need to get that, or can it wait? | It can wait. I've been waiting on them all week.
1 Group projects are the worst. | The actual worst.
a You should have started earlier. | I did! I'm the only one who did.
p This matters more than a project. | To you, maybe.
= I'm talking a lot. I never talk this much. You can tell me to stop.
2 Please don't. I want to hear it. | Okay. Good. I wasn't done.
1 I talk a lot, too, when it matters to me. | Okay. Then we're fine.
d Ha. Yeah, you do go on a bit. | Oh. Sorry.
f Have you thought about seeing a counselor? | I was just talking. But okay.
= What about you? Did you always believe all this?
2 No. I had a lot of the same questions. | Okay. That actually helps.
1 Mostly. It got real when I left home. | Yeah. Leaving home does that.
a Yes. It's pretty obvious once you look at it. | Not to everybody.
d It's a long story. | I just told you mine.
= Do you ever doubt it? Be honest.
2 Some nights. I tell God when I do. | You tell God you're not sure about God? Huh.
1 Sometimes, yeah. | I like you better for saying so.
d Never. Not even once. | I don't know if I believe that.
p Doubt is dangerous. Try not to feed it. | Well, now I'm feeding it.
= Do you want some of these fries? I got the large, and I can't finish them.
2 Yes, please. Keep going, I was listening. | You were, weren't you?
1 Thanks. These are good. | They're okay. They're better hot.
f You know those are terrible for you, right? | They're fries. I know what fries are.
d No, thanks. So, back to my question. | I thought we were just talking.
= People usually change the subject by now.
2 I don't want to. It matters. | Okay. Then I'll say the rest of it.
1 I used to change it, too. It scared me. | What stopped you? Actually, tell me after.
d We can, if you want. Did you see the game? | And there it is.
f Maybe try writing it all down in a journal. | I don't need a diary. I needed a person.
= I have to meet somebody in twenty minutes. I'm not trying to get rid of you. I'm just telling you.
2 Got it. What do you want to get to first? | This, weirdly. Keep going.
1 I'll watch the clock for you. | Thanks. I always lose track.
p Then let me get to the important part. | I thought I was on the important part.
a You could just tell them you'll be late. | I could. I'm not going to.
= Are you going to remember any of this? Or am I, like, number nine today?
2 I'll remember. How can I pray for you? | Nobody's ever asked me that. Let me think about it.
1 I'm bad with names, but not with this. | Ha. Okay. Fair.
d It's been a busy day, so we'll see. | At least you're honest.
p You're number nine, and God loves number nine! | Please don't say it like that.
= My friends think people who do this are kind of weird. No offense.
2 What do you think? | That you're kind of weird. But you listen.
1 They're not wrong. | Ha! Okay.
a They'd change their minds if they listened. | You haven't met them.
d I get that all the time. Anyway. | Yeah. Anyway.
= I don't know why I'm telling you this. I haven't told anybody this.
2 Thanks for trusting me with it. | Sure. You've got one of those faces.
1 I told a stranger on a bus my whole life once. | Did it help? This is kind of helping.
f You should really tell your family. | I knew you'd say that.
p I think God sent me to you today. | Or you just walk around a lot.
= You haven't tried to hand me anything yet. I keep waiting for the pamphlet.
2 I'd rather just hear from you. | Okay. Well. I'm still going, then.
1 I left them at home. | Smart.
d I do have one here, if you want it. | I really don't.
a Some of them are actually very good. | I'm sure they are.
= Somebody asked me about God last year, and it turned into a fight. This isn't like that.
2 What happened? | He wanted to win. You don't seem to.
1 I've been in one of those fights. I'm sorry. | It's okay. It was mostly him yelling.
a Well, what did you say to him first? | So it's my fault. Great.
p He cared enough to argue, at least. | It didn't feel like caring.
= Can I think for a second? I'm not used to saying this out loud.
2 Take your time. I'm not going anywhere. | Okay. Thanks. Okay.
1 I stumble over this out loud, too. | Okay. Good. I've got it now.
d While you think, do you like sports? | I lost it. Hold on.
f I think I know what you're trying to say. | No. That's not it. Let me do it.
= Do you get nervous, doing this? You don't look nervous.
2 Every time. My hands were cold walking over. | Really? Okay. I feel better.
1 A little. It wears off. | Huh. I couldn't do it.
d Not really. It's pretty easy. | Must be nice.
a If you believe it, there's nothing to fear. | I just asked if you were nervous.
@J
= Can I ask a dumb question? If it's a gift, why does hardly anybody talk about it?
2g Maybe they forgot it's good. Do you want it? |
1g I don't know. But it's for you. Do you want it? |
a Because people don't want to hear the truth. | I'm sitting here hearing it.
d Good question! I'll have to look that up. | Okay. Let me know, I guess.
= I'm trying to find the catch. There's always a catch.
2g It cost him, not you. Do you want it? |
1g There's no catch. He wants you. Do you want him? |
f You do have to read the Bible every day. | There it is.
a There isn't one. You're overthinking this. | I'm thinking the normal amount.
= My stomach kind of dropped when you said that. In a good way, I think.
2g Mine did, too. Would you tell him yes? |
1g That's okay. Do you want to trust him? |
p That means you have to decide right now. | That's not what it felt like.
d Did you maybe skip lunch? | No. That wasn't it.
= So he'd want me. Not the version I put online. Me.
2g You. Right now, as is. Do you want him? |
1g Yes, you. Would you say yes to him? |
d Everybody's a little fake online. | Sure. That's kind of what I was saying.
f You could start by posting less. | I don't think that's the point.
= I've never had anybody just lay it out like that. Start to finish.
2g What do you want to do with it? |
1g Does it make sense? Would you want to trust him? |
a Really? You can hear it anywhere. | Not where I'm from.
d Cool! Well, now you know. | That's it? That's the end?
@W
= I've been a Christian my whole life, and I've never told one person. Not one.
2g Who's the first person you wish knew? |
1g Want to come with me and watch? |
p You know we're commanded to, right? | I know. That's why I said it quietly.
d Don't worry. God knows your heart. | I kind of wanted to worry about it.
= So is this a thing you do with other people? Is there a group?
2g A small one, and we need you. Will you come? |
1g Yes. Do you want to meet them? |
f You'd have to fill out a form first. | I just filled out nine forms for housing.
d Sort of. It's pretty informal. | So, maybe a group. Okay.
= My roommate needs to hear that. I think about it every night, and I've been too scared.
2g What if we prayed, and then went together? |
1g Want some help with that? I could come along. |
f Just leave a Bible on the desk. | It'd turn into a coaster.
p What if something happens first? | That's exactly what I lie awake about.
= I forgot this was good news. I've been treating it like homework.
2g Want to stop doing it alone? Come with us. |
1g Same here. Want to do this with us? |
d Happens to everybody. | Yeah. I guess it does.
f Have you tried a different Bible app? | I've got four.`;
/* What they decide, and what you say to that. */
const TALK_END=`@decision
= I want that. I want to trust him. Can we pray right now?
2 Yes. Tell him what you told me. I'm right here. | It takes them a minute to start. Then they do.
1 Absolutely. I can pray, and you can say it after me. | They say every word like it might break.
d Sure! Or tonight, whenever's good for you. | "No," they say. "Now." And they bow their head.
p Before we do, are you completely sure? | "I was," they say. Then, quietly, "I am." They pray.
= I think I've been waiting for somebody to ask me. Yes.
2 Then tell him yes. He's the one asking. | They close their eyes and say, "Yes," and then they laugh.
1 I'm so glad. Would you like to pray together? | You do. It's about four sentences long.
a Why didn't you say so earlier? | "Nobody asked," they say. You pray together.
f Great! First, you'll want to get baptized. | "Can we just pray first?" they ask. You can.
= Yes. I don't have the right words, but yes.
2 What would you say if he were in that chair? | They look at the chair for a while. "Hi," they say. "It's me. I'm sorry. Thank you."
1 That's okay. He knows what you mean. Let's pray. | You pray, and halfway through, they take over.
f Repeat this after me, exactly. | They try. Then they stop, and they say it their own way.
d Words don't really matter. | "They do to me," they say, and they find some.
= I believe it. I think I've believed it for about ten minutes, and I was scared to say so.
2 Thank you for telling me. What made it scary? | "That it'd be real," they say. You pray, and it is.
1 You can tell him, too. Want to? | They nod. It's very quiet, and then it isn't.
d Ha! I could tell. | They go red, and they smile, and you pray together.
p You should tell everybody! | "Can I tell him first?" they ask. You pray.
= I'm done doing it by myself. How do I say it to him?
2 Just like that. That's a whole prayer already. | "I'm done doing it by myself," they say again, to somebody else this time.
1 Thank him, and ask him to come in. | They do, slowly, one thing at a time.
f There's one on the back of this card. | They read it. Then they put the card down and keep going without it.
d However you'd like. | They wait, and then they work it out. It's a good prayer.
@interest
= I'm not there yet. But I don't want to stop talking about it. Can we meet again?
2 I'd love that. What do you want to look at first? | "The part where he comes and gets you," they say.
1 Yes. I've got questions, too. Tomorrow? | "Tomorrow," they say, before you finish.
p What's holding you back, though? | "I don't know yet. That's why I want to meet."
d Sure, just text me sometime. | "Okay," they say. "You'll answer, though?" You will.
= I have a lot of questions. Could we go through some of it together?
2 Yes. Bring all of them, even the rude ones. | "Oh, there are some rude ones."
1 Let's do it. We could read some of what Jesus said. | "I've never actually read it. Yeah."
a I thought I'd answered most of them. | "You did about three," they say. "I've got more."
f I'll send you some articles. | "I'd rather have a person," they say. You set a time.
= I need to think. But I want to think about it with somebody.
2 Think out loud with me. I won't push. | "That's exactly the right amount," they say.
1 I'd be glad to. When's good? | "I'm usually around after lunch."
p Don't think too long. | "I said I want to think," they say. But they give you a number.
d Take all the time you need! | "I'd still like the somebody," they say. You set a time.
= I don't know what I believe. I'd like to find out.
2 Me too, once. Want to read one story about him? | "One story," they say. "Yeah. I can do one."
1 Good place to start. Can we meet this week? | "I'd like that. I really would."
a I just told you what to believe. | "You told me what you believe," they say. "Let me catch up."
d Well, you've got all of college. | "I'd kind of like to know sooner."
@nominal
= I say I'm a Christian. I don't think I've actually answered him before. Can we talk again?
2 I'd love to. You don't have to pretend with me. | "Oh, thank goodness," they say.
1 Yes. A lot of people find that out here. | "Really? That helps."
p So you weren't really a Christian. | "I don't know," they say. "That's what I want to talk about."
d I'm sure you're fine. | "I'm not, though. I'd like to talk again anyway."
= I said yes to that when I was a kid, and then I sort of left it there. I don't want to leave it there.
2 What would it look like to pick it back up? | "I don't know. Not alone, though. Could we meet?"
1 Then let's not. Want to read together this week? | "Yes. Okay. Yes."
f Get back in church this Sunday. | "Can we start smaller?" they ask. You can.
d It still counts! | "I don't think counting is what I'm after," they say.
= I know the words. I'd like to know him. Can you help me with that?
2 Let's read one page, and then talk to him. | "Talking to him," they say. "Not about him. Okay."
1 Yes. That's the best thing I've been asked all week. | They laugh, and they wipe their face with a sleeve.
f Sure. I've got a six-week plan. | "Is there a one-coffee plan?" they ask.
d Knowing the words is most of it. | "I really don't think it is," they say. You agree to meet.
@no
= Thanks for telling me. It's not for me right now, but I get it now.
2 What part of it stayed with you? | "That he'd want me," they say. "I'll think about that."
1 Can I pray for you this week? | "Sure," they say. "Nobody's asked me that before."
p Can I ask why not? | "You can ask," they say, and they smile, and that's all.
d No worries! | They look a little relieved, and a little something else.
= I don't think I believe it. But you were kind about it.
2 Thanks for the truth. Can I still ask about {k}? | "You'd better," they say.
1 I took a long time to believe it, too. | "How long?" they ask. Longer than you'd think.
a What part don't you believe? | "Most of it," they say. "But not all of it. Huh."
p I'll be praying for you. | They think about it. "Okay," they say. "I don't mind."
= I'm going to say no, and I hope that's okay with you.
2 It is. I didn't sit down to win something. | Their shoulders come down about an inch.
1 It took me years to say yes. I'm still your friend. | "Thank you. People aren't always like that."
p It's God you should be asking. | "I'll keep that in mind," they say, kindly, and they go back to what they were doing.
d Totally fine! | "Okay. Good," they say. "Thanks for sitting down."
= I'd be lying if I said yes, and I don't want to lie to you.
2 I'd much rather have that. Thank you. | "You're easy to tell the truth to," they say.
1 I faked a yes once. This is a lot better. | They nod. It's quiet, and it isn't a bad quiet.
a Are you sure you understood it? | "I understood it," they say. "That's why I'm not lying."
d Ha. Fair. | "Fair," they say.
= No. But that's the first time it's made sense to me.
2 What made sense this time? | "That it isn't about being good," they say. "Huh."
1 I had to hear it a few times, too. | "Yeah. I'll probably think about it, which is annoying."
p Then why not say yes? | "Because making sense and saying yes are different," they say. That's true.
d Awesome! | "I did say no," they say, but they're smiling.
= I don't think I'm ready to change my whole life on a weekday.
2 What feels like the biggest part to change? | "Being in charge," they say. "I like being in charge."
1 It'll still be true on the weekend. | "Is that a threat?" they say, and they laugh.
p You don't know how many weekdays you've got. | "Wow," they say. "Okay. Bye."
d No rush! | "Okay," they say. "Cool."
= I think it's a beautiful idea. I'm just not sure it's true.
2 What would help you know if it's true? | "I'd have to read it myself, I guess." They mean it.
1 I understand. I had to sort that out, too. | "How long did it take?" they ask. A while, you say.
a It's not an idea. It's a fact. | "You were doing really well," they say.
d At least it's beautiful! | "Yeah. At least there's that."
= My family would have a hard time with that. I'm not there.
2 What do you think your family would say? | "Nothing," they say. "That's the part I'm scared of."
1 It cost me something at home, too. | They nod, and they look out the window for a second.
f You could just not tell them. | "I tell them everything," they say. "That's the thing."
p Jesus did say he'd come before family. | "That's not helping," they say, though not angrily.
@found
= I already follow Jesus. I just hadn't found anybody here. What you're doing? I want in.
2 I've been hoping for you. Who's on your heart? | They say a name right away, as if it's been waiting.
1 I felt alone my first year, too. You're in. | "This week," they say. "This is really happening."
d Great, there'll be a meeting at some point. | "I'd kind of like to start now," they say. You set a time.
f You'll need some training first. | "Teach me while we go," they say. Fair enough.
= I've believed that for years, and I've never told a soul on this campus. Teach me how.
2 Come watch me once. Then you try, and I'll watch. | "Okay. I might throw up. But okay."
1 I'd love to. Let's find a time. | "Before I chicken out," they say.
a Why haven't you? | "I was scared," they say. "I'm still scared. I'm asking anyway."
d You'll pick it up! | "I'd rather you showed me," they say. You will.
= I trusted him a long time ago. I've been waiting for somebody to do this with.
2 Me too. Want to pray for your hall first? | You do, right there. It takes a while. There are a lot of doors.
1 I prayed for somebody like you. | They let out a breath like they've been holding it since August.
f We need somebody to do the snacks. | "I'll do snacks," they say. "But I meant this, too."
p Good. There's a lot of work to do. | "I'm not scared of work," they say. "I was scared of doing it alone."
@no
= I'm not going to do anything with that today. But I'm glad I know.
2 What are you glad you know? | "That you'd sit here an hour and ask," they say.
1 I carried it around for a while, too. | "Yeah. I might do that."
p What are you waiting for? | "I don't know," they say. "Not that."
d Cool, cool. See you around. | They nod, and they look like they had one more thing to say.
= I like you. I don't think I like the idea of needing somebody, though.
2 What's the hard part about needing somebody? | "They leave," they say. "Okay. That came out fast."
1 I hate needing people, too. I still do. | "It's the only kind of honest I like," they say.
a Everybody needs somebody. | "That's what a person who needs somebody would say."
f You should probably work on that. | "On my day off," they say.
= My family would be so upset with me. I can't. Not now.
2 What would it be like to tell them? | "Loud," they say. "And then really, really quiet."
1 I'm sorry. Can I pray for you and your family? | "Okay," they say. "You can do that."
p Jesus said that would happen. | "I'm sure he did," they say, and they pick up their bag.
a They might surprise you. | "They won't," they say.
= Okay. I heard all of it. Can I just sit with it?
2 As long as you want. I'm glad we talked. | They stay there, looking at nothing, for a long while.
1 I had to sit with it, too. Text me if you want. | "Thanks," they say, and they put one earbud in. Only one.
p Just don't sit too long. | They put both earbuds in.
d Sure! I've got to run, anyway. | "Okay," they say, after you've already turned around.
= That's a good story. I just don't know if it's a true one.
2 What would make you think it was true? | "I don't know," they say. "Maybe if I read it myself."
1 I wondered that, too, for a long time. | "And then you didn't?" They think about that.
a It's the best-proven thing in history. | "That's a big claim," they say, and they start packing up.
d Well, it's all about what works for you. | "That's not what you said a minute ago."
= No. But nobody's listened to me like that all week.
2 Who usually listens to you? | They think for a long time. "I should call my sister," they say.
1 Any time. I'm around. | "I'll look for you," they say.
p So you owe me one! Come on Thursday. | "And there's the catch," they say, but they're smiling.
d No problem. | "Okay," they say. "Well. Thanks."`;
/* The visit within 48 hours. {n} is the student's first name. */
const TALK_FOLLOW=`@decision
= {n} prayed to receive Christ yesterday. "So I woke up, and I was still me. Is that right? What do I do now?"
2 That's right. Want to read the first page of John? | You read eighteen verses. {n} makes you read four of them twice.
1 Yes! I felt like that, too. How did you sleep? | "Weirdly well," {n} says. You laugh a lot. You mean to open a Bible, and you run out of time.
f Here's a list of what to do every day. | {n} folds the list into a very small square.
d Oh, you'll figure it out as you go. | "Okay," {n} says. "I was hoping you'd tell me."
= {n} looks worried. "I messed up again last night. The same thing. Did it not work?"
2 It worked. Can I show you what the Bible says? | "No condemnation," {n} reads out loud. Then {n} reads it again, slower.
1 I still mess up, too. You're not the only one. | "That helps," {n} says. "It doesn't totally answer it, though."
f You've got to try a lot harder this week. | {n} nods. The shoulders go back up.
d Everybody messes up. Don't think about it. | "I can't not think about it," {n} says.
= "I want to tell my roommate," {n} says, "and every time I open my mouth, I ask about the laundry."
2 Let's write it in three sentences, and pray. | It takes five tries. The last one sounds just like {n}.
1 It gets easier, I promise. | "When?" {n} asks. You don't totally know.
f Why don't I come up and tell them for you? | "Um," {n} says. "I think it's supposed to be me."
d Laundry's a good start! | {n} laughs, a little sadly.
= {n} bought a Bible and opened it in the middle. "I'm lost. There's a man here whose friends are all terrible."
2 That's Job. Want to start with Mark, together? | You read one page. {n} has nine questions about one page.
1 Ha. Try some of these instead. | You text three verses. {n} sends back three hearts.
f There's a plan that does it in ninety days. | {n} does the math on a napkin and looks tired.
a You're not supposed to start in the middle. | "Nobody told me," {n} says, and closes it.
@interest
= {n} has a page of questions, front and back. "I don't know where to start. Some of these might be rude."
2 Pick the rudest one. Let's look at it together. | You get through one and a half. {n} folds the page up carefully and keeps it.
1 These are good. I don't know all of them. | "That's sort of a relief," {n} says.
f Let's go over the four parts again. | {n} listens politely, and turns the page face down.
d There's a podcast that answers most of these. | "Is it nine dollars a month?" {n} asks.
= "I like Jesus," {n} says. "It's Christians I can't stand."
2 What happened? I won't defend anybody. | It takes {n} twenty minutes. You don't say one word of it was wrong.
1 Some days I can't stand us, either. | {n} laughs, and you talk about other things.
a Those probably weren't real Christians. | "They'd say the same about you," {n} says.
f Then you just need to meet some better ones. | "I'm sure they're lovely," {n} says.
= {n} is quiet today, and keeps stirring a drink that's finished. "I read what you sent me. I'm just tired."
2 Then let's not read. What's going on? | It comes out a little at a time. The reading never gets opened, and it's the best talk you've had.
1 I get tired like that, too. Let's just sit. | You sit for ten minutes. {n} says it was nice not to be asked anything.
p Jesus said, "Come to me, all who are weary." | "Yeah," {n} says. "I read that one."
f Did you have any thoughts on the reading, though? | "It was good," {n} says, stirring.
= "What if I believe it," {n} says, "and my family thinks I'm crazy?"
2 They might. Can we see what Jesus said about that? | {n} reads it with one hand over the page. "At least he said so."
1 That scares me, too, sometimes. | You talk about both of your families for a long time.
d They'll come around. Families always do. | "You haven't met them," {n} says.
f Just don't bring it up at Thanksgiving. | "That's all we have," {n} says. "Thanksgiving."
= "I think I almost believe it," {n} says. "And then I'm brushing my teeth, and it sounds insane."
2 What part sounds the most insane? | "That he'd want me," {n} says. So that's what you talk about.
1 I've had toothbrush days. | "What do you do?" {n} asks. You tell the truth about it.
a It's not insane. Smart people believe it. | "I didn't say they were stupid," {n} says.
p Then decide, before you talk yourself out of it. | {n} looks at the door.
@found
= {n} already knows Jesus. "I want to help," {n} says. "I just don't know what I'd be for."
2 Who hasn't heard? Let's go see one of them together. | {n} says a name before you're done asking.
1 I felt useless at first, too. Then I met one person. | {n} thinks about that. "One person. I could do one person."
f We could use somebody to run the snack table. | "I could do that," {n} says, a little flat.
d There'll be a meeting at some point. | "Okay," {n} says. "I'll wait to hear."
= "I'm not really a leader," {n} says. "I'm more behind the scenes."
2 Come once, and just watch. Tell me what you saw. | "I can do that," {n} says. "I notice a lot, actually."
1 I'm a behind-the-scenes person, too. | {n} smiles. "Then who's in front of the scenes?"
a That's what everybody says who's scared. | "Well, yeah," {n} says. "I'm scared."
f Here, I'll put you in charge of the group chat. | "Oh," {n} says. "Great."
= "My friend from class keeps asking me hard things," {n} says, "and I keep saying I have to go."
2 What if I came to lunch and let you talk? | "You won't take over?" {n} asks. You promise.
1 I still get asked things I can't answer. | "You do?" {n} looks relieved, and writes on a hand.
f Bring your friend to me. I'll handle it. | "I kind of wanted to learn how," {n} says.
d Hard questions are hard! | "Yep," {n} says. "They are."
= {n} brings a map of the floor, with little crosses drawn on two of the doors. "That's everybody I know about."
2 Let's pray for every door, and then pick one. | It takes half an hour. {n} picks 214.
1 I love that you made this. | "I made it in lab," {n} says, very pleased.
p Two out of thirty. That's a lot of lost people. | {n} looks at the map for a while and doesn't say anything.
d Cool map! | "Thanks," {n} says, and folds it up.`;
/* What each story is about, in the player's words, one row for each story above and in the same order:
   the heart of it, then what each of the five things they say was about. Replies written with {t} or {k} pick these up. */
const TALK_ABOUT=`the pancakes|your grandma's cross|sleeping until one|whether it was just pancakes|moving out|leaving on purpose
your brother in the driveway|getting baptized at eight|jumping off the roof after your brother|the certificate in the drawer|using his name for ten years|making another certificate
the sermon videos|the kind of week you've had|clicking your mom's sermon|what you'd be going for|lying about small stuff|stacking the wall
camp|youth group going quiet|the group chat from camp|God or a guitar|why it stopped|those weekends
being the good kid|having heard all this|doing everything right|the point of being good|using him|having a better boat
the box you never unpacked|the Bible in the box|showing up as somebody new|the box version of you|why you packed it up|that gap at night
the apology coffee|what happened with your roommate|what she told you in private|being sick of you|those ten seconds|coffeeing your way out
the track|not caring about religion|the parking lot with Coach|what you were for|going nineteen years without noticing|ignoring somebody at your own table
your granddad|it never coming up|talking about the parking|the way he looks at you|how quiet God was at the hospital|the guy running the parking lot
the hat|picking the wrong major|your dad's hat|getting the hat and still feeling like this|asking God for something|only calling when something breaks
six o'clock on Sundays|sleeping in on Sundays|six o'clock|the four parties|Friday|Friday and six o'clock
Mr. Alder|believing in science|Mr. Alder|carbon that quit|the bad sample|what would count as evidence
the sign for the door|your roommate's boyfriend|the sign you made|being easy to leave out|leaving people out|your sister's texts
your brother|clicking agree|those four jokes|keeping your phone on loud|the best guy you know|being mad at him
the chapel with no pews|twelve years of Catholic school|the pews being gone|missing a room|checking the clock|what you've failed to do
your grandma's car|Saint Jude|your grandma's car|the candle|promising forty times|the debt
the seat your cousins save|the finish line|the lab|knowing the words|the seat with your name on it|getting to the seat
your grandpa's rosary|your key ring|who's got your name|saying "Hey"|the stuff he'd be sad about|"Pray for me, a sinner"
the third row|twelve years of religion class|"Is that on the test?"|what it's for|being in the third row|leaving somebody
the list|not sleeping|Theo and the roof|why he'd like you|the fog|the things he has to explain
your roommate|making fun of her|her coming back lighter|"he likes me"|being the smart one|where she put it down
the question mark|your diagram|your mom getting better|the two circles|what death's doing here|the line through the drawing
the notebook|your own truth|the two houses|one true thing|what came apart|keeping score
the two minutes|not liking the answer|the timer|what you'd stop for|who was in there|getting caught
the cello|your eighteen credits|skipping the cello|resting on what|liking the list|loved or needed
your sister|your ten minutes|your sister's braces|what she could pray for|the pizza|God buying the pizza
the nail in the wall|the B-minus|the space on the wall|people drifting away|the color-coded Bible|having another way
the nurse|not having room for one more thing|your mom's nurse|why she did that|the flash cards|the prognosis
the people who stopped calling|who I'm with|their retreat|never joining anything|the people who used his name|sticking up for them
that guy|how it went last time|what you told him|being scared there's a God|not being clean|the crying in the dining hall
the people who knew|that church|the band|where he was|what they did|it not being fine
page two|it starting nice|your dad's sales voice|what he gets out of it|page two|the number
the cups|chemistry|your birthday|bringing the cups|keeping track|the list
the shoes|your shoes|the band hallway|them liking the shoes|walking faster|the trumpet case
that stall|everybody's snacks|the sinks|two weeks ago|putting your hand down|the door
the gas station|church soup|the guy on the sidewalk|being known|what nobody said out loud|saying it and still coming over
what you prayed last night|asking him to send somebody|what happened this summer|why he'd send anybody|it being real|paying it back
the ride|it being too late|the parking lot|the ride still standing|wanting to drive|what it costs him
the porch|the ten minutes outside|moving six times|the empty seat|leaving first|going in
the fan|being the only one|the fan|what to say first|sounding better than her|what to say about Jesus
Dev|being a counselor|choking|where to start|why it's all so broken|the corny part
the laugh|your keys|"Bible people"|being brave again|the laugh|the rest of it
Marcus|your church's Wednesdays|the thirty people|what comes after "So"|Marcus being good|waiting
the sentence|eleven days in a row|the stairwell|what the list left off|erasing "God?"|writing it back in`;
/* The second set, December 2026. An opening (two things they say) and a turn toward God (three things they say) that share a theme are
   dealt together, so the same whole talk does not come around twice. The first row of each, after #, is what they were talking about,
   as in TALK_ABOUT: the heart of the story and its two lines for an opening, the three lines for a turn. Turns can use {k}.
   Themes: L alone, P pressure, G guilt, Q questions, F family and hurt, B doing fine, H grew up with it, W already follows Jesus. */
const TALK_OPEN=`@L
# eating in the car|the empty hour|your car
> Hey, I'm {me}. How's your week going, honestly?
! I ate lunch inside today. At a table. Like a person.
= Honestly? I ate lunch in my car today. It's not even a nice car.
2 What made the car better than the dining hall? | Nobody can see you're alone in a car.
1 I've eaten a whole pizza in a parked car. | Okay, that's a little worse than mine.
f You should join a club. | I'm in four clubs.
= There's this one hour, noon to one, when everybody else has somebody. I drive around so it looks like I have errands.
2 How long have you been doing the errands? | Since the second week. I know every road in this town.
1 I know that hour. It's a long one. | It's the longest hour they make.
d An hour alone sounds great to me! | You can have mine.

# the birthday text|turning nineteen|the text from the dentist
> Hi, I'm {me}. What's the best thing that's happened to you this month?
! My dentist texted again. I told them about you.
= I turned nineteen on Tuesday. I got a very nice text from my dentist.
2 Did anybody here know it was your birthday? | No. I didn't want to be the person who says it.
1 Happy late birthday. I mean it. | Thanks. You're ahead of most people.
d Birthdays don't matter much after eighteen. | I guess that's what I'm finding out.
= I kept my phone out all day so somebody would ask what I was waiting for. Then I went to bed at nine.
2 What did you want them to say? | Just, "Wait, today?" That's all I needed.
1 I've left hints like that, too. | They never work, do they?
a You could have just told people. | Then they'd be doing it because I told them.

# the group photo|your friends at home|being cropped out
> Hey there. I'm {me}. Who do you miss most from home?
! They posted another picture. I liked it and put the phone down.
= My friends from home posted a picture. All five of them. There used to be six in that picture.
2 What was it like to see it? | Like walking past my own house with other people in it.
1 I've stared at a picture like that. | You zoom in, right? I zoomed in.
f Just mute them for a while. | I don't want to mute them. I want to be in it.
= The weird part is there's a gap. They left a space where I'd stand. Or I'm making that up. I've looked at it a lot.
2 Which one do you think it is? | I think they were just standing there. I think I need there to be a gap.
1 I'd want it to be a gap, too. | Yeah. It's a nicer story.
d They probably just didn't notice. | That's the version I was scared of.

# waving at nobody|the wave|your hand in the air
> Hi! I'm {me}. Have we met? You looked like you were about to wave.
! I waved at somebody today, and it was the right person.
= I was, and then I saw you weren't who I thought. So I fixed my hair instead.
2 Who did you think I was? | Somebody from my floor. I've waved at the wrong person three times today.
1 I once waved back at a stranger's friend. | And you still go outside? Good for you.
d Ha, that's so awkward. | Yep. Thanks for confirming.
= I think I just want somebody to look up when I come in. I know that's needy. I walk into rooms slow, in case.
2 Who used to look up when you came in? | My dog. My mom. That's a short list, but it was a good one.
1 I don't think that's needy. | It feels needy. It feels like begging with my eyes.
a You can't expect everybody to notice you. | I don't need everybody.

# the door you prop open|propping your door|the shoe
> Hey, I'm {me}. What's one thing that surprised you about living here?
! Somebody stopped at my door. They just wanted the shoe. But still.
= They tell you to prop your door open so you'll make friends. I've got a shoe in mine. It's been a month. I've met the shoe.
2 What do you do when somebody walks past? | I look really busy. Then I hear them keep walking.
1 I like that you're still trying. | It's a good shoe. I give it that.
f Try sitting in the lounge. | I did. We all sat there looking at our phones.
= I can hear them all laughing down the hall. It's not mean. They just got started without me, and now it's too late to walk in.
2 When did it start feeling too late? | About day four. There was a movie. I had a headache.
1 I've felt too late to walk in, too. | It's like a jump rope that's already going.
d It's only been a month. | Everybody says that. It's a long month.

# the voicemails|saving your voicemails|her laugh on the message
> Hi, I'm {me}. If your phone was about to die, who would you call first?
! I called my grandmother instead of listening to her. She talked for an hour.
= My grandmother. She leaves voicemails like it's 1995. I've saved forty of them. I play them when I walk home.
2 What does she say in them? | Mostly weather. And then, "Well, that's all. I love you. This is Grandma."
1 I'd save those, too. | "This is Grandma." Like I wouldn't know.
d Voicemail! Nobody does that now. | She does.
= I've got two hundred people in my phone, and at night I listen to weather from a month ago. What does that say about me?
2 What do you think it says? | That I'd rather be loved by one person than liked by all of them.
1 That somebody loves you a lot. | Yeah. She's six hours away, though.
f You should call some of the two hundred. | And say what? "Hi, it's cloudy"?

# being the funny one|the funny voice|dropping the bit
> Hey, I'm {me}. You were making those people laugh just now. Do you always do that?
! I didn't do the voice all day yesterday. One person noticed. One.
= It's kind of my job. I do a voice. People come up to me and say, "Do the voice."
2 Is it fun, being the one who does the voice? | It was. Now it's like a coat I can't take off.
1 I'd ask for the voice, too, honestly. | Everybody does. It's a good voice.
d Do it for me! | See? That's what I mean.
= Last week I had a really bad day, and I told somebody, and they waited for the punch line. They stood there smiling. Waiting.
2 What did you do? | I gave them one. It was a pretty good one, too.
1 That sounds awful. I'm sorry. | Thanks for not laughing. I couldn't tell if you would.
f Get some more serious friends. | They're good friends. They just met the wrong one of me.

# the table by the window|your table|the group that took the table
> Hi, I'm {me}. Do you come around here a lot?
! They moved to a different table. I could have had mine back, and I didn't want it.
= I had a spot, actually. A table by the window. I sat there every day until a group started using it.
2 Did you ever think about sitting with them? | Every day. I'd slow down, and then I'd get a phone call. A pretend one.
1 I get attached to a table, too. | It had good light! It wasn't just me!
f Get there earlier. | It's not really about the table.
= The bad thing is that they're nice. One of them waved me over once, and I said, "No, I'm good." I said it so fast. Why did I say that?
2 Why do you think you did? | If I sit down, they might find out I'm nobody special. If I don't, they can't.
1 I say "I'm good" when I'm not, too. | It just jumps out. Like a sneeze.
a You did it to yourself, then. | I know. That's what I'm telling you.

# your one good friend leaving|the transfer papers|packing her lamp
> Hey, I'm {me}. How has this year been treating you?
! We talked on the phone while she put the lamp together. It took two hours. It was great.
= It was great until Sunday. My one real friend here is transferring. I helped carry her lamp to the car.
2 How long have you two been friends? | Since the first day. We were both lost, looking for the same building.
1 I'm sorry. One is a lot when it's the one. | Yes. That's exactly it.
d You'll make another one. | I didn't want another one. I wanted that one.
= I was happy for her out loud. Then I went back up and sat on my floor, and I thought, I don't know who I'd call if something happened.
2 Have you told anybody that? | You. Just now. A person with no lamp.
1 That's a scary thing to figure out. | It really is. I just sat there and did the math.
f Put yourself out there more. | People keep saying "out there." Where is it?

# pretending to be on the phone|the fake calls|the call with nobody
> Hi! I'm {me}. Sorry, are you on the phone, or can I say hello?
! I left my phone in my pocket on the way over here. It was a long walk.
= Oh. No. I'm not on it. There's nobody there. I just hold it.
2 How come? | It gives my face something to do.
1 I've done that. I nodded and everything. | I say "totally." I say it to no one.
a That's kind of a strange thing to do. | I know it is. Thanks.
= Sometimes I say real things, though. Into the phone. "I had kind of a bad day." And it feels better, and nobody's even on the other end.
2 Who would you want to be on the other end? | I don't know. Somebody who already knew the whole story.
1 I think a lot of us need to say it. | It's embarrassing how much it helps.
d You could just talk to yourself, then! | I guess that's what it is.

@P
# the B you hid|the B on your transcript|the call home
> Hey, I'm {me}. What's been on your mind this week?
! I told them about the B. They said, "Okay." I'd practiced for an hour.
= I got a B. I know how that sounds. I turned my laptop around so nobody would see the screen.
2 Who did you think would see it? | Nobody was there. I was in my room.
1 I've hidden a grade before. | From your parents? I'm hiding mine from me.
d A B is a good grade! | I knew you'd say that.
= My family called, and I said, "Classes are good." My mom said, "We tell everybody about you." And I just thought, please stop.
2 What do you think would happen if you told them? | They'd be fine. That's what's weird. I'm the one who wouldn't be.
1 That's a lot to carry on one call. | It was four minutes long. I was sweating.
f Just tell them the truth. | Sure. Easy.

# the plan on the wall|the ten-year plan|the empty square
> Hi, I'm {me}. What are you hoping to do after college?
! I took one square down. The world didn't end. I checked.
= Do you want the short one or the long one? I've got a plan on my wall. It goes to age thirty-one.
2 What happens at thirty-one? | I don't know. That's where the paper ended.
1 I can barely plan lunch. | I've got lunch planned until Friday.
d Wow, you've got it all figured out. | That's what everybody says when they see it.
= I missed one square. One internship. I've been staring at the plan, and everything after that square is just wrong now.
2 What did you think the plan would give you? | A day when I could stop. I think it was supposed to be at thirty-one.
1 I'd be staring at it, too. | I've started to hate the wall.
f You can get a different internship. | I know. I've got eleven tabs open.

# the scale in the bathroom|the number|starting over on Monday
> Hey, I'm {me}. How are you doing today, really?
! It's Monday, and I didn't start over. I just had breakfast.
= I'm fine. I'm good. I'm starting over on Monday, so that'll be good.
2 What are you starting over? | Everything. Eating right, running, being a better person. I do it every Monday.
1 I've had a lot of Mondays like that. | By Wednesday I'm already saving up for the next one.
d Mondays are the worst. | Not for me. Monday's the only day I like.
= On Mondays I'm perfect until about four o'clock. Then one thing goes wrong, and it's like the whole week's already ruined.
2 Who decides if it's ruined? | Me, I guess. I'm really strict.
1 That sounds tiring. | It's so tiring. I'm tired of grading myself.
f Try smaller goals. | I've got an app for smaller goals. I'm failing the app.

# second place|the silver one|looking at the wrong name
> Hi, I'm {me}. What's something you're proud of?
! I told somebody I got second, and I didn't say "only."
= I got second in something last week. It was a pretty big deal. I keep saying "only."
2 What does the "only" mean? | That I looked at the list and read the other name first.
1 Second is really good, you know. | You sound like my aunt.
d So what happened to first? | That's what I've been asking myself for a week.
= When I was little, I won a spelling thing, and my whole family stood up. I think I've been trying to get them to stand up again ever since.
2 What did it feel like when they stood? | Like I was allowed to be there. In my own family. That sounds so sad out loud.
1 I'd chase that, too. | The word was "necessary." I can still see it.
a They love you no matter what, you know. | You haven't met them.

# the scholarship|keeping the 3.5|the letter from the school
> Hey, I'm {me}. You look like you're thinking hard about something.
! I got a 3.52. I cried in a stairwell. It was a good cry.
= Numbers. I lose my scholarship if I go under a 3.5. I'm at a 3.51. I think about that one all day.
2 What happens if you lose it? | I go home. And everybody's very nice about it. That's the worst part.
1 That's a thin line to live on. | It's one bad Thursday wide.
f Have you tried tutoring? | I'm a tutor.
= I can't tell what I like anymore. If I like a class, I drop it if it's hard. I'm not learning anything. I'm just not falling.
2 What did you used to like? | Poetry. Don't tell anyone. I got a B-plus on a poem and never went back.
1 "Just not falling." I know that one. | It takes all day, not falling.
d At least it's free money. | It doesn't feel free.

# your sister the doctor|your sister's diploma|the hallway of frames
> Hi there, I'm {me}. Do you have any brothers or sisters?
! My sister called me. She said she's jealous of me. Me!
= One sister. She's a doctor. A real one. She's twenty-eight and she's saved, like, a person.
2 What's it like, coming after her? | Teachers would say her name to me. Just her name, like a question.
1 That's a hard one to follow. | She's so nice about it, too. I can't even be mad.
d You could be a doctor, too! | I faint. I've fainted twice.
= There's a hallway at home with all her frames. I've got one. It's from a swim team. It says "Participant."
2 What do you wish yours said? | My name would be nice. It says "Participant," and then there's a line, and nobody filled it in.
1 I had a participant ribbon, too. | Did yours at least have your name on it?
a I'm sure they're proud of you, too. | They say so. They say it a little too fast.

# saying yes to everything|the calendar|the thing you forgot
> Hey, I'm {me}. How's your energy today, from one to ten?
! I said no to something. I said, "No, thank you." I had to sit down after.
= A four, but I'm presenting as a nine. I said yes to three things before breakfast.
2 What happens if you say no? | They'd find somebody else. And they'd like them.
1 I say yes and then regret it by the door. | I regret it during the word.
f You need better boundaries. | I said yes to a workshop on that.
= Last week I forgot a friend I'd promised to help. She said, "It's okay, I know you're busy." I'd rather she'd yelled at me.
2 Why was that worse? | Because I've been doing all this so nobody would ever be let down by me.
1 "I know you're busy" stings. | It does! It's so polite!
d She said it was okay, though. | She said it the way you say it when it's not.

# being on the bench|the bench|warming up for nothing
> Hi, I'm {me}. Did you play any sports growing up?
! I played pickup on Saturday. Nobody kept score. I kept asking what the score was.
= I played basketball for ten years, and I sat for about nine of them. I was very good at clapping.
2 Why did you stay so long? | I thought if I worked hard enough, somebody would look down the bench and say my name.
1 Somebody has to be good at clapping. | I was the best. I was all-conference in clapping.
d At least you made the team. | That's what's on the trophy, basically.
= I think I'm still doing it. Sitting very straight, being ready. I get to every class early in case somebody picks me for something.
2 Picks you for what? | I don't know! That's what I can't figure out. I'm just so ready.
1 I've sat up straight for no reason, too. | My back hurts from it.
f You should pick yourself. | That was on a poster in the gym.

# the application|the word "unique"|the box for "other"
> Hey, I'm {me}. Can I ask what you're working on, or is it a sore subject?
! I sent the application. I wrote a real thing. It might be terrible, but it's real.
= It's an application. It says, "Tell us what makes you unique." I've had that sentence open for three days.
2 What have you written so far? | "I." And then I took it out.
1 I hate that question. | Right? I'm supposed to be special in 250 words.
f Just make something up. Everybody does. | I did. It was great. It just wasn't me.
= I looked at everything I've ever done, and I did all of it so I could put it on this. I don't think I'm on here anywhere.
2 If you were on it, what would it say? | That I like bad movies. That I'm scared. That I'd like somebody to pick me anyway.
1 I think a lot of people feel like that. | They've got better verbs, though.
d They only read those for ten seconds. | Great. So I've got ten seconds.

# the clock in your chest|waking up at four|the thing in your chest
> Hi, I'm {me}. How'd you sleep last night?
! I slept until six. Six! I called my dad about it.
= I wake up at four. Every night. My heart's going like I'm late for something. I'm not late for anything. It's four.
2 What do you do when you're up? | I make a list of what could go wrong. It's alphabetical now.
1 I've met four in the morning. It's not kind. | Everything's true at four in the morning.
f No screens before bed. That helps. | I've heard that. From a screen.
= The doctor says I'm healthy. I kind of wanted there to be something. Then I could fix it. I just feel like if I stop, it'll all fall down.
2 What's going to fall down? | Everything I'm holding up. I don't even know who asked me to hold it.
1 That sounds really heavy. | It is. And nobody can see it, so I look great.
d Everybody's stressed right now. | Then everybody's awake at four. Where are they?

@G
# the text you didn't answer|leaving him on read|the blue bubble
> Hey, I'm {me}. Is there anybody you've been meaning to call?
! I texted him back. It only took me five months. He sent a thumbs-up.
= Wow. Yes. A friend texted me in the spring, "You around?" I saw it. I still haven't answered.
2 What do you think he needed? | I found out later. It was a really bad night. He's okay now. I wasn't around.
1 I've got a text like that. | It just sits there. It doesn't get older, does it?
f It's not too late to text him. | And say what? "Yes, I'm around"?
= I was right there. I was watching a show. I thought, I'll get to it later. I think about how easy it would have been.
2 What do you say to yourself about it? | That I'm the kind of person who sees it and keeps watching.
1 I'd be thinking about that, too. | I can't even watch that show now.
d You couldn't have known. | I could have asked.

# cheating on the final|the answer key|your good grade
> Hi, I'm {me}. If you could take back one thing from this year, what would it be?
! I told my professor. I'm not going to say it went great. But I slept.
= That's a big one for a hello. Okay. I cheated on something. It was a while ago. I got an A.
2 What was it like to get the A? | Everybody said congratulations. I wanted to crawl under the table.
1 Thanks for telling me. That took guts. | I don't know why I did. You asked like you wanted to know.
a You know that's really wrong, right? | Yes. I'm the one who brought it up.
= The worst part is that it worked. Nobody ever found out. So I've got this A, and every time I do well at something, I think, sure you did.
2 It follows you around? | Like a price tag I can't get off.
1 I think I'd feel that way, too. | I almost wish I'd been caught.
d Lots of people cheat. | That's what I told myself while I did it.

# the wall you punched|the hole in the wall|the poster over it
> Hey, I'm {me}. How would your friends describe you?
! I took the poster down. I'm going to learn how to fix a wall.
= They'd say I'm really chill. I am. There's also a hole in a wall that says I'm not.
2 What happened? | I got mad. About nothing. I put my hand through it, and then I put a poster over it.
1 I've scared myself like that. | Yeah. Scared is the word. It was so fast.
d Well, walls can be fixed. | It's not really the wall.
= My dad used to do that. I promised I'd never. And I looked at my hand, and it was his hand. It looked exactly like his hand.
2 What did you feel when you saw that? | Like it had been in there the whole time, waiting for its turn.
1 That must have been awful. | I sat on the floor for an hour, holding ice.
f Have you tried counting to ten? | I got to about two.

# the lie about your job|the internship you made up|keeping the story straight
> Hi, I'm {me}. Did you do anything good this summer?
! I told one person the truth about my summer. They said, "Oh, thank goodness. Me, too."
= Yeah, I had an internship. No. You know what, I didn't. I told everybody that. I worked at a car wash.
2 Why'd you just tell me the truth? | I'm tired. And I don't know you.
1 I'd like to hear about the car wash. | I found eleven dollars and a wedding ring.
a So you've been lying to everybody? | When you say it like that. Yeah.
= Now I've got to remember it. My boss had a name. I gave him a dog. People ask about the dog. I feel sick every time.
2 What are you afraid would happen if you stopped? | They'd look back at everything I ever said and wonder about it.
1 That sounds like a lot of work. | It's a full-time job. I should put it on my resume.
f Just say you were joking. | For four months? About a dog?

# what you said to your mom|slamming the car door|the ride back to school
> Hey, I'm {me}. Have you been home lately?
! I called my mom. I said it. She said, "I know, honey." She'd kept a plate for me.
= Two weeks ago. It ended badly. I said something to my mom in the car, and I can't get it back.
2 Do you want to tell me what it was? | I said, "This is why Dad left." It isn't even true. I just wanted to win.
1 I've said something I couldn't get back. | It comes out so fast. And then it lives there.
d Moms forgive everything. | That's sort of the problem.
= She just drove. She drove me all the way back, two hours, and she carried my laundry up. She said, "Have a good week." That's what gets me.
2 Why does that part get you? | Because I'd have left me on the side of the road.
1 She sounds like she really loves you. | She does. That's why it's so bad.
f Send her some flowers. | I looked. They don't make that card.

# the party in October|the night you don't remember|the person in the pictures
> Hi, I'm {me}. How was your weekend?
! I stayed in on Friday. It was boring. I remember all of it.
= I've got pictures of it. I'm in them. I don't really remember being there.
2 What's it like to look at those? | Like somebody borrowed me and didn't clean me up after.
1 I'm glad you're okay. | Yeah. I think I am. I had both my shoes.
p You know that stuff will ruin your life. | There it is. I was waiting for that.
= I said something to a girl on my floor that night. I don't know what. She won't look at me. I say sorry to her in my head every morning.
2 Have you been able to ask her? | I'm scared she'll tell me. Right now it could still be something small.
1 Not knowing sounds hard. | It could be anything. I keep filling it in.
d She'll get over it. | You didn't see her face. I didn't, either, I guess.

# stealing from your boss|the forty dollars|the envelope
> Hey, I'm {me}. Have you ever had a job you really hated?
! I mailed the forty dollars. No name on it. Then I mailed another letter with my name on it.
= I had one I loved, actually. A hardware store. The owner taught me to cut keys. I took forty dollars out of the drawer once.
2 Did he ever find out? | He counted it twice. Then he looked right at me and said, "I must have miscounted."
1 I took something once, too. | Does yours still bother you?
d It's only forty bucks. | He gave me a hundred for graduation.
= He knew. I'm sure he knew. He let me keep working there, and he never locked the drawer. I'd have felt better if he locked the drawer.
2 Why do you think he left it open? | I don't know. I've been trying to figure that out for two years.
1 That would bother me, too. | It was open every single day. Just open.
f Pay him back, and you're even. | I tried to picture it. It doesn't come out even.

# the friend you dropped|walking past her|the back way to class
> Hi, I'm {me}. What was high school like for you?
! I took the regular way to class. She was there. I said hi. She said it back.
= Good, once I got in with the right people. I had to drop somebody to do it. She goes here, too. That's my luck.
2 What was she like? | Funny. Weird. She made me a birthday cake shaped like a shoe.
1 I've traded a friend for a table, too. | It was a really good table. It wasn't worth it.
a That was a rotten thing to do. | Yep. I've got no argument.
= I take a long way to class so I won't pass her. She waved once. She's not even mad. I pretended to look for something in my bag.
2 What would you say to her if you could? | "You didn't do anything. It was me." And then I'd run.
1 I think I'd take the long way, too. | It adds nine minutes. I've been late since August.
d That was high school. Everybody was awful. | She wasn't.

# the search history|the thing you do at night|clearing it every morning
> Hey, I'm {me}. Is there anything you'd change about yourself if you could?
! I told one friend about it. A real one. He said, "Okay. Me, too."
= Yeah, one thing. I'm not going to say it out loud. It's a thing I do at night, and I hate it, and I do it again.
2 You don't have to say it. How long has it been? | Since I was thirteen. I've quit about four hundred times.
1 I've got things I hate and still do. | Really? You don't look like it. I guess I don't, either.
p You need to stop that. It's poison. | Wow, thanks. I hadn't thought of that.
= In the morning I clear it all, and I go be a nice person. People say, "You're so nice." And I think, you wouldn't say that at one in the morning.
2 Does anybody know about it? | Nobody. You're the first, and I didn't even tell you.
1 Being two people is lonely. | That's it. They like the morning one.
f There are apps that block that stuff. | I know how to get around all of them. I set them up.

# the dog you were supposed to watch|the open gate|your little brother's face
> Hi, I'm {me}. Did you have any pets growing up?
! I told my brother it was me. He said he knew. He was eight. He's known the whole time.
= We had a dog. Biscuit. I'm the one who left the gate open. I've never told anybody that.
2 What did you tell them? | I said it must have been the wind. Everybody said, "Oh, that wind."
1 I'm so sorry. How old were you? | Thirteen. Old enough to close a gate.
d That happens to lots of dogs. | It happened to mine.
= My little brother put up signs. He drew them. I helped him tape them up. I helped him, and I didn't say anything.
2 What was that like, holding the tape? | I was hoping he'd look at me and just know, so I wouldn't have to say it.
1 You were a kid, and you were scared. | I was. I'm not a kid now, though, and I still haven't said it.
a You should have told him the truth. | I know. That's kind of the whole story.

@Q
# the stars app|the size of it|feeling like a dot
> Hey, I'm {me}. Do you ever think about the big questions, or is that just me?
! I went out and looked up again. I felt small, but it was a better small.
= I've got an app that shows you the stars. I looked at it for an hour last night, and then I couldn't do my homework. What's homework to a star?
2 What did it make you feel? | Small. Like a dot on a dot. It was sort of nice, and then it wasn't.
1 I get that way outside at night. | Right? And then you go back in, and there's a quiz.
d Ha. I've used that excuse, too. | I wasn't making an excuse.
= So either all that is there for nothing, and we're a rounding error, or it's there on purpose. I can't decide which one's scarier.
2 What makes "on purpose" scary? | Then somebody's got a purpose. And I'm just here eating cereal.
1 I've gone back and forth on that, too. | How do people go to brunch?
a It obviously didn't come from nothing. | "Obviously" isn't an answer. I'm in a science class.

# the debate you won|the debate club|your closing argument
> Hi, I'm {me}. What do you like to argue about?
! I lost an argument on purpose. Well, I asked a question and listened. It felt like losing.
= Anything. I did debate for four years. I once argued that God isn't real, and then I had to switch sides and argue that he is.
2 Which side did you do better on? | I won both. That's what bothers me.
1 I'd be scared to debate you. | You should be. I made a kid cry once.
a So you'll just say anything to win? | That's the sport, yeah.
= After you win both sides, you start to think there aren't any sides. There's just whoever talks faster. I don't like that. I'd like something to be true when I'm not talking.
2 What do you wish was true? | That people matter. I can argue it. I'd like it to just be so.
1 I'd want that, too. | Finally. Somebody who isn't taking notes.
f You should read some good books on it. | I've read them. They argue faster than me.

# the frog in biology|the frog|what you're made of
> Hey, I'm {me}. Learn anything good in class lately?
! I looked at my hand for a while today. I'm still not over it.
= We cut up a frog. Everybody was grossed out. I thought it was the most beautiful thing I've ever seen, and I had nobody to tell.
2 What was beautiful about it? | It's all folded up in there, and it all fits. Like somebody packed it who really loved packing.
1 Tell me. I like a good frog story. | Its heart was the size of a pea. It had a whole job.
d Gross! | Yeah, that's what everybody said.
= But then the professor said it's just parts. And I'm just parts. And I thought about my little cousin, and I thought, no, she isn't.
2 What makes her more than parts? | If she got hurt, I wouldn't say, "Oh, the parts." I'd run.
1 I don't think she is, either. | I can't prove it, though. There's no lab for it.
a Science can't explain everything, you know. | I like science. I'm not mad at science.

# your list of bad things|the news|the list you keep
> Hi, I'm {me}. What do you wish you could ask God, if he'd answer?
! I added something good to the list. It's not a very long list, that side.
= I've got a list. In my phone. Every time I read something awful in the news, I write it down, and I write, "Explain this one."
2 How long is it? | Two hundred and six. I started it in ninth grade.
1 I've got a few I'd put on there. | Go ahead. There's room.
d The news is always bad. Turn it off! | It's still happening when it's off.
= I don't do it to be mean. I think I started it because I thought somebody was going to answer. You don't write to somebody you think isn't there.
2 Do you still think somebody might answer? | Some days. I still number them. So I guess I do.
1 That sounds like a kind of prayer. | Don't tell anyone. I've got a reputation.
a God has a reason for all of it. | For number forty? I don't think you want to say that.

# all the religions|the world religions final|the chart
> Hey, I'm {me}. Did you grow up with any kind of faith?
! I found one that didn't fit in my chart. You know which one.
= None. So I took a class on all of them. I made a chart. I got an A, and I'm more confused than before.
2 What was on the chart? | What each one wants you to do. Pray like this, eat like that, be like this.
1 I'd like to see that chart. | It's color-coded. You'd need a table.
a They can't all be right, you know. | Thanks. That was the first slide.
= They've all got a ladder. Different rungs, but it's always a ladder. And I'm sitting at the bottom of eleven ladders thinking, I don't like heights.
2 What would you want instead of a ladder? | For somebody to come down, I guess. That'd be new.
1 I'm no good at ladders, either. | People make it look easy. They post about their rungs.
d They're all about being nice, basically. | They're really not. I've got a chart.

# the coincidence|missing the bus|five minutes
> Hi, I'm {me}. Has anything ever happened to you that you couldn't explain?
! I'm keeping track now. That's three things this week. I'm not saying anything. I'm just counting.
= Yes, and it bugs me. I missed a bus once, and I was so mad, and then the bus got hit. I was five minutes late to it.
2 What did you do when you found out? | I sat down on the curb. I said thank you. I don't know who to.
1 Wow. I'm glad you missed it. | Me, too. I've never been glad to be late since.
d Lucky! | That's the word everybody uses. I don't think I like it.
= But there were people on it. That's the thing. So if somebody made me late, why didn't they make everybody late? I can't be special. I was late because I couldn't find a sock.
2 That's a heavy thing to be left with. What do you do with it? | I feel like I owe somebody something. I don't know what it is.
1 I don't know the answer to that. | Good. Everybody else tells me one.
f Try not to think about it too much. | I've tried. It's been three years. I still have the sock.

# your robot friend|asking the computer|the box that says sorry
> Hey, I'm {me}. Who do you talk to when you've got a real question?
! I asked a person today. It took longer. They made a face I liked.
= You're going to laugh. I ask the computer. I asked it last night if there's a God. It gave me five bullet points.
2 What did you want it to say? | Yes or no. Or "Why do you ask?" It didn't ask me why.
1 I won't laugh. I ask it things, too. | It's always there, and it's never busy. That's sort of sad, though.
d Never trust those things! | I don't trust it. It just picks up.
= So why do you ask? That's what I said to myself after. I was sitting there at one in the morning, asking myself what I was asking.
2 What did you come up with? | I think I wanted to know if anybody's home. In the universe. Bullet points didn't cover it.
1 I've had those nights. | They're quiet, aren't they?
a You should have asked a real person. | Nobody's awake. Or they are, and they're asking it, too.

# the museum|the old painting|crying at a painting
> Hi, I'm {me}. What's the last thing that really moved you?
! I went back and looked at it on my phone. It's not the same, but it's still something.
= A painting. I went on a trip and saw this old painting of a woman holding a baby, and I cried in front of a tour group.
2 What was it about her face? | She looked like she knew what was going to happen, and she was holding him anyway.
1 I've cried at stranger things. | Like what? No, don't tell me. I'll feel normal.
d I don't really get art. | I don't, either. That's why it was weird.
= I don't believe any of it. I'm not anything. But somebody painted that five hundred years ago, and it got me right here. Why would a made-up thing do that?
2 What do you think it was touching? | Something I don't have a word for. Like being homesick for a place I've never been.
1 I've wondered about that, too. | It followed me around all day. In the gift shop, even.
a Maybe it's not made up. | Maybe. You said that pretty fast.

# the funeral|what they said at the funeral|"a better place"
> Hey, I'm {me}. Do you think there's anything after this life?
! I asked my aunt what she believes. She told me the whole thing. We burned the rice.
= I went to a funeral this summer. Everybody kept saying, "He's in a better place." And I thought, how do you know? Who checked?
2 Who was it? | My uncle Ray. He taught me to whistle.
1 I've thought that at a funeral, too. | You can't say it, though. Everybody's holding a plate.
d People just say that to be nice. | I know. I wanted it to be more than nice.
= I wanted it to be true so badly that I didn't trust it. Do you know what I mean? If you want something that much, you'd believe anything.
2 What would help you trust it? | Somebody who went and came back, I guess. That's not a lot to ask.
1 I know just what you mean. | Good. I thought I was being cold.
a Wanting it doesn't make it false. | It doesn't make it true, either.

# the simulation|the video about the simulation|the glitch
> Hi, I'm {me}. What's the strangest thing you've been thinking about lately?
! I hugged my mom, and I thought, nope. That's not a program.
= That none of this is real. There's a video. It says we're all in a computer, and somebody's running it.
2 Do you believe it? | On Tuesdays. The rest of the time, I've got laundry.
1 I went down that hole once. | Did you come out? I'm still in there.
d Those videos are so dumb. | It had six million views.
= But listen. If somebody made it, then somebody made it. I got to the end of the video, and I'd just gone the long way around to God. I was so annoyed.
2 What would you want to know about whoever made it? | If they like us. Or if we're just on in the background.
1 Ha! I like that you got there yourself. | It was forty minutes, with ads.
a So you do believe in God, then. | I believe in a guy with a laptop. Let's not get carried away.

@F
# two houses|the two bedrooms|the bag that stays packed
> Hey, I'm {me}. Where's home for you?
! I unpacked the bag. All the way. I put it under the bed.
= Which one? I've got two. Mom's on weekdays, Dad's on weekends. I've got two toothbrushes and no idea which one's mine.
2 When did it turn into two? | I was ten. They sat us on the couch. The couch went to my dad.
1 Two of everything sounds nice and isn't. | Yes. That. Everybody says, "Two Christmases!"
d Two Christmases, though! | I knew you'd say that.
= I still keep a bag packed. I live here, and I've got a bag by the door, like somebody's going to honk. I don't know who I think is coming.
2 What would it take to unpack it? | A place where nobody's going to sit me down on a couch, I think.
1 I'd probably keep one, too. | It's got one sock in it and a granola bar.
f You should talk to a counselor. | I did. She told me to unpack it.

# your dad's chair|the chair at the table|setting four plates
> Hi, I'm {me}. What's your family like?
! We moved the chair to the window. My mom sits in it now. It's better.
= Loud. Good. There's four of us. Three of us. I still say four. My dad died two years ago.
2 I'm sorry. What was he like? | He whistled. All the time. Badly. The house is so quiet now.
1 I'm so sorry. I'd still say four. | Thank you. People usually go, "Oh," and look at their shoes.
d He's in a better place now. | Everybody says that. I liked him in this place.
= Nobody sits in his chair. Nobody ever said not to. My little cousin sat in it at Thanksgiving, and the whole table just stopped.
2 What did you want to do? | I wanted to yell. And then I wanted her to stay there. Both. At the same time.
1 I can picture how quiet that got. | You could hear the gravy.
f It's good to start using it again. | It's not on a schedule.

# the hospital waiting room|the vending machine|the surgery that didn't work
> Hey, I'm {me}. Is there anything I could pray about for you?
! She laughed on the phone. A real one. I'm not saying it was the praying. I'm just telling you.
= That's a loaded one. I prayed once. For my mom. In a hospital, next to a vending machine. It didn't go my way.
2 What happened? | The surgery didn't work. She's still here. She's just not the same person.
1 I'm sorry. That's a hard place to pray. | It hummed the whole time. I can't stand that sound now.
a God always answers, just not how we want. | Please don't do that one.
= I didn't ask for a lot. I asked for one thing. I was really polite about it. And I haven't talked to him since. I figured we were done.
2 What would you say now, if you did talk to him? | "Where were you?" I think that's it. Just that.
1 I'd have stopped talking, too. | Thanks. I thought you'd argue.
f You should try praying again. | You first.

# the church that split|the parking lot meeting|the hymnals in the trash
> Hi, I'm {me}. Have you ever been part of a church?
! I drove past the building. I didn't speed up this time.
= I was, until they had a fight about it. My family's church split in half. In a parking lot. I was twelve. There was yelling.
2 What do you remember about that day? | My Sunday school teacher yelled at my dad. She used to give me gum.
1 That's awful for a twelve-year-old. | I sat in the van with my brother and turned up the radio.
d Every church has some drama. | It wasn't drama. It was my whole life.
= Those people taught me "love one another." We had a song about it, with hand motions. And then they wouldn't look at each other at the grocery store.
2 What did that do to how you see God? | I guess I thought if he couldn't get them to get along, what's he actually doing?
1 I'd have a hard time with that song. | I still know the motions. I hate that.
a You can't judge God by people. | They're who he sent, though.

# your brother in jail|the visiting room|telling people he's traveling
> Hey, I'm {me}. Do you have a big family?
! I went to see him. He asked what you were like. I said, "Kind of nosy." He laughed.
= One brother. He's traveling. That's what I tell people. He's in jail. I don't know why I just told you that.
2 What's it like when you go see him? | He makes jokes the whole time. Then I get to the car, and I can't start it.
1 Thanks for telling me. I'll be careful with it. | Okay. Thank you. Nobody here knows.
p What did he do? | See, this is why I say he's traveling.
= We had the same house, the same parents, the same bunk bed. He was on top. I don't get why I'm the one who's out here.
2 Do you feel bad about being out here? | Every time I eat something good.
1 I'd ask that question, too. | There's no answer. I just got the bottom bunk.
d He made his choices, and you made yours. | You make it sound so neat.

# the adoption papers|the folder|the name on the first page
> Hi, I'm {me}. What's something most people don't know about you?
! I asked my mom to show me the folder. We read it together. She cried more than I did.
= I'm adopted. I don't mind people knowing. What they don't know is that there's a folder, and I've never opened it.
2 What do you think is in there? | A name. A reason. I don't know which one scares me more.
1 I'd have a hard time opening it, too. | It's blue. It's just a blue folder. It's not a bomb.
f You should open it. You'll feel better. | Will I? You sound pretty sure.
= I love my mom and dad. They picked me. Everybody says so. But you only get picked if somebody else put you down first. I think about that.
2 What do you wish you could ask? | Did you look at me first? That's all. I just want to know if she looked.
1 I think I'd wonder about that, too. | I'm fine! I'm just also not.
d But you got a great family out of it! | I did. That's not the part I'm talking about.

# being the translator|the bank letters|your mom's phone calls
> Hey, I'm {me}. What's your family doing this weekend?
! I told my mom I was tired. In her language. I'd never said it. She said, "Me, too, my heart."
= Calling me, probably. I translate for my parents. I've been on the phone with the bank since I was nine.
2 What was that like at nine? | I had a very serious phone voice. They used to call me sir. Or ma'am. Never kid.
1 That's a lot of grown-up stuff for a kid. | I knew what a mortgage was before I knew how to ride a bike.
d That's such a great skill, though. | Everybody says that. It's on my resume.
= They came all this way for me. So I can't be tired, and I can't be sad, and I really can't fail. What would I even say? "Thanks for crossing an ocean. I'm bored"?
2 Who looks after you? | Huh. I look after me. I'm good at it. I've got the voice for it.
1 That's a huge thing to be somebody's reason. | It is. They don't mean it to be. It just is.
f You need to put yourself first sometimes. | You've never met my grandmother.

# the man at church|the man in the front row|nobody believing you
> Hi, I'm {me}. How do you feel when somebody brings up God?
! I told one more person. She believed me before I was finished.
= Honestly? My stomach hurts. There was a man at our church. He hurt somebody I love. He sat in the front row.
2 I'm so sorry. Did anybody do anything? | They asked us to pray for him. For him.
1 That's evil. I'm so sorry. | Thank you for calling it that. Nobody would call it that.
a Not all churches are like that. | I didn't say they were. I said ours was.
= And people say God sees everything. So he saw that. That's supposed to make me feel better, and I've never once figured out how.
2 What do you wish he'd done? | Stood up. In front of everybody. I wish somebody had just stood up.
1 I don't have a quick answer for that. | Good. If you did, I'd leave.
f You need to forgive so you can heal. | No. Don't. Don't do that.

# your best friend's baby|the baby shower|being the one who left
> Hey, I'm {me}. What's going on in your world lately?
! She put the baby on the phone. It breathed at me. I'm in love.
= My best friend from home had a baby. She's nineteen. I'm over here with a meal plan, and she's got a person.
2 How's she doing? | She says she's great. She texts me at three in the morning, so I don't know.
1 Wow. That's a big change for you both. | We used to split a milkshake. That was, like, a year ago.
d That's what happens when you're not careful. | She's my best friend. Watch it.
= We said we'd get out of there together. I got out. She held up the little shoes on the phone, and I said, "So cute!" and I felt like I'd left her on the side of a road.
2 What do you wish you could do for her? | Be there at three in the morning. I'm four hours away with a chemistry book.
1 I think I'd feel that, too. | I bought a tiny hat. That's all I've done. A hat.
f Go visit her on the weekend. | I don't have a car. I've got a hat.

# the inhaler|your little sister's breathing|the ambulance
> Hi, I'm {me}. What scares you the most?
! She ran a mile. A whole mile! She sent a video. She looked so mad.
= That's not a small question. My little sister's asthma. I used to sleep on her floor and listen.
2 What were you listening for? | The next one. You hear one breath, and you wait for the next one.
1 She's lucky you were on that floor. | I'm not on it now, though. That's the thing.
d They've got really good medicine now. | I know. I've read every label.
= Now I'm at college, and my phone rings, and my whole body goes. Nobody's on the floor. I can't be here and there. I'm not big enough.
2 What do you do with that at night? | I say her name. I don't know who I'm saying it to. I just say it till I fall asleep.
1 I'd be scared of my phone, too. | I've got it on the loudest setting. People hate me in class.
f Worrying won't help her. | You sound like my dad. He's awake, too.

@B
# the perfect parking spot|parking on Spring Street|the good spot
> Hey, I'm {me}. How's your day going so far?
! I found another good spot. I sat in it and thought about what you said. It was a very short sit.
= Amazing, honestly. I got a parking spot. Right in front. I might not move the car until May.
2 What would make it an even better day? | Nothing. This is it. This is the top. Is that sad?
1 That's a real win around here. | Thank you! Nobody else gets it!
d Ha. Must be nice. | It is nice. That's what I'm saying.
= I told three people about the spot. And then I kind of ran out. I thought, okay, so that's what I've got. A spot. What did I want to happen?
2 What did you want to happen? | I don't know. I got what I wanted, and it lasted until about lunch.
1 I've run out of a good day before. | It's like when a song ends and you're just in a car.
f Set some bigger goals. | I didn't have a goal. I had a parking spot.

# the weekend|living for the weekend|Sunday at four
> Hi, I'm {me}. What are you looking forward to?
! It was Sunday at four, and I was okay. I noticed. I looked at the clock and everything.
= Friday. It's always Friday. Ask me on Saturday, and it's still Friday, I just missed it.
2 What happens on Friday? | The same thing as last Friday, but I've got a different shirt.
1 I've lived from Friday to Friday, too. | It goes fast, doesn't it? I'm going to be forty.
d Same! Weekends are the best. | Yeah. They're all right.
= There's this thing that happens on Sunday, about four o'clock. It gets really quiet, and I feel like I forgot something. I check my pockets. It's not in my pockets.
2 What do you think you forgot? | I don't know. That's what bugs me. It's something big. It's not my keys.
1 I know that four o'clock. | You do? I thought it was just me and the laundry.
f That's just the homework you put off. | I did my homework. I checked.

# the money plan|being rich by thirty|the boat
> Hey, I'm {me}. What would your perfect life look like?
! I asked my uncle if the boat made him happy. He said, "Which one?"
= A boat. A big one. I'm going to make a lot of money, and I'm going to be so relaxed.
2 Who's on the boat with you? | Huh. I've never put anybody on it. It's just me and a really nice chair.
1 I'd come out on the boat. | You can come. Bring snacks.
p You can't take it with you, you know. | I'm nineteen. I haven't even got it yet.
= My uncle's got one. A real one. He's in the driveway cleaning it every weekend. I don't think I've ever seen it wet.
2 What's he like, your uncle? | Rich. Tired. He calls me to talk about the boat, and then he doesn't hang up.
1 That's kind of a sad boat. | It's a beautiful boat! And yeah. It's so sad.
d At least he's got one. | That's what I used to say.

# the show you're watching|season nine|"Are you still watching?"
> Hi, I'm {me}. Seen anything good lately?
! It asked if I was still watching. I said no. I went outside, and it was still light out.
= I'm on season nine of a show I don't like. I need to know what happens, and nothing's happened since season four.
2 What keeps you going? | It knows when I'm done with one, and it starts the next one. Nobody asks me anything.
1 I've finished some very bad shows. | Then you understand the commitment.
d You're wasting your life! | Okay, Mom.
= Then the screen goes black, and it says, "Are you still watching?" And I can see my own face in it. That's the part of the show I hate.
2 What do you see when that happens? | Somebody lying down who's not tired. I don't know who asked for that.
1 I hate that screen, too. | They should warn you. "This next part is you."
f Delete the app. | I did. I know the password by heart.

# being a good person|the shopping cart|the good person test
> Hey, I'm {me}. Can I ask, do you think you're a good person?
! I left a cart in the lot the other day. In the rain. I went back for it. I was mad the whole way.
= Yeah, I do! I put my shopping cart back. Every time. You can tell everything about a person by the cart.
2 Has the cart ever let you down? | Once. My ex put the cart back, and then, well. So it's not a perfect system.
1 I put mine back when it's not raining. | Honest. I respect that. I'm keeping an eye on you.
a Nobody's good enough for God, though. | Whoa. I'm just talking about carts.
= I do think about it, though. I do the nice thing, and I look around a little to see if anybody saw. So was it for the cart, or was it for me?
2 What do you think? | Some of both. More me. That's kind of ruined the cart for me.
1 I look around, too. | Everybody does! There's a whole parking lot of us!
d You're overthinking a shopping cart. | Probably. I've got a long walk back from it.

# your backup plan|not picking|the fence
> Hi, I'm {me}. How'd you end up here at school?
! I picked something. It was a sandwich, but I didn't ask anybody first.
= I got into four places, and I couldn't choose, so I let my dog pick. I put the hats on the floor.
2 How do you feel about the dog's choice? | He went for the one that smelled like bacon. So, about the same as everybody.
1 That's better than how I picked. | He was very sure of himself. I was jealous.
a You can't make decisions like that. | It worked out! I think! I can't tell!
= I do that with everything. I don't pick. People ask what I believe, and I say, "Oh, I'm open." I've been open since eighth grade. Nothing's come in.
2 What are you afraid of, if you pick? | Being wrong. If I stand on the fence, I can see both yards.
1 I like to keep my options open, too. | It's drafty, though. Isn't it?
d Being open-minded is great. | Is it? It feels like a house with no doors.

# your grandpa's farm|the farm|the tomato
> Hey, I'm {me}. Are you a city person or a country person?
! My grandpa mailed me a tomato. It didn't make it. I loved it so much.
= Country. My grandpa's got a farm. He gets up at four and says good morning to the dirt. I'm a lot more normal than that.
2 What does he say to the dirt? | "Well, let's see what you've got." Every day. Like it's a friend.
1 I think I'd like your grandpa. | Everybody does. He'd give you a tomato in, like, a minute.
d Four in the morning? No, thanks. | It's not for everybody.
= He says grace over one tomato. One. Standing up, in the kitchen, with his hat off. I've got everything, and I don't think I've ever been that happy about anything.
2 What do you think he's got? | I don't know. He knows who to thank. I just say "nice" and keep eating.
1 One tomato. I love that. | He cries sometimes. Over the tomato! He's a big guy!
f You should be more grateful. | I know. It says so on a mug I have.

# the gym at six|the mirror|the guy who's never done
> Hi, I'm {me}. What do you do to relax?
! I skipped a day. I ate a waffle. Nobody came to get me.
= I lift. Six in the morning, every day. It's not relaxing, but afterward I'm allowed to relax.
2 Who's allowing it? | Me. I'm the boss. I'm a pretty bad boss, now that I think about it.
1 Six in the morning! I'm impressed. | It's just me and an old guy named Walt. Walt's a machine.
d I should really get to the gym. | That's what everybody says to me. Every time.
= I got to the number I wanted. I'd been trying for a year. I looked in the mirror, and I waited to feel it. And I thought, okay, ten more pounds.
2 What did you think you'd feel? | Done. I wanted to feel done. I don't think Walt's ever felt it, and he's seventy.
1 It moved on you, didn't it? | It moved! I was right there, and it moved!
f You need to learn to love yourself. | That's written on the mirror. It's a sticker.

# the closet full of shoes|the packages|the new pair
> Hey, I'm {me}. I like your style. Where do you shop?
! I sent a pair back. I wrote "changed my mind" on the form. I really did.
= Thank you! Everywhere. I've got a package coming. I've always got a package coming. The guy at the desk knows my birthday.
2 What's the best part of getting one? | The day before. When it says, "Arriving tomorrow." That's the best day.
1 I love getting mail, too. | It's like somebody remembered you! It's you, but still.
p Do you really need all that? | No. Do you need to say it like that?
= Then I open it, and I'm so happy, for about as long as it takes to fold the box. And then I'm on my phone again. I'm not even looking for shoes. I don't know what I'm looking for.
2 If it came in a box, what would it be? | Something that's still good the next day.
1 I know that fold-the-box feeling. | It's so quick! You could time it!
d Retail therapy! It works. | It works until about dinner.

# not needing anything|your list of nothing|the quiet when it's fine
> Hi, I'm {me}. If you could ask for one thing, anything, what would it be?
! I thought of something to ask for. It took me two days. I'm not telling you yet.
= Nothing. I'm good. I've thought about it. My family's nice, my grades are fine, I had a good breakfast. I'm so boring.
2 Do you ever wish you weren't? | Sometimes I think I'm supposed to be going through something. Everybody's got a story.
1 That sounds like a really good life. | It is! I feel bad about it!
d Must be nice. | It is nice. People say it like I stole it.
= Here's the thing, though. If it's all this good, and I still lie there at night and think, "Is this it?" then I don't have an excuse. There's nothing left to fix.
2 What do you do with "Is this it?" | I roll over. I've never said it to anybody. It sounds so spoiled.
1 I don't think that's spoiled. | No? It feels like complaining about dessert.
f Try volunteering somewhere. | I do. On Tuesdays. They're very nice. See? It's fine.

@H
# the Christmas play|being a sheep|the line you forgot
> Hey, I'm {me}. Did your family go to church at all?
! I remembered the line. It was "Don't be afraid." I'd been trying to think of it for ten years.
= Christmas and Easter. I was a sheep in the play. Four years in a row. I never got promoted.
2 What do you remember about being a sheep? | It was hot in there. I could see the baby through the ear hole. It was a real baby one year.
1 I was a tree once. | So you know. It's lonely back there.
d Everybody was a sheep once. | I was a good one, though.
= One year I got to be the angel. I had one line. I got up there and looked at everybody, and it was gone. My mom was mouthing it at me from the third row.
2 What did it feel like up there? | Bright. And I thought, I've got something really important to say, and I don't know what it is. I still get that.
1 I'd have run. | I waved. The angel of the Lord waved at them.
f You should go again this Christmas. | Maybe. I don't fit in the sheep anymore.

# the offering envelope|the quarter|the man with the candy
> Hi, I'm {me}. What's your best memory from when you were little?
! I found out his name. The candy man. It was Harold. I sent a card.
= There was a man at church who gave me a butterscotch every Sunday. I went for the butterscotch. I still think of God and I taste butterscotch.
2 What was he like? | Old. He had huge hands. He'd say, "There's my friend," like he'd been waiting all week.
1 That's a great way to think of God. | I never told anybody that. It sounds silly.
d Free candy! That'd get me, too. | It wasn't just the candy.
= Then we moved, and we didn't find another church, and nobody was waiting for me anywhere on Sundays. It just stopped. I didn't quit. I just never had another butterscotch.
2 Do you miss it? | I didn't think so. Then I smelled it on somebody on the bus, and I almost followed them off.
1 Things just stop like that sometimes. | Nobody even decided. That's what's odd about it.
f There are lots of churches in town. | I know. I walk past them. I look at the doors.

# your confirmation name|picking a saint|the cake
> Hey, I'm {me}. Do you have a middle name? I collect them.
! I looked up my saint. It turns out he was a mess for years first. I like him more now.
= I've got two! One's from confirmation. You pick a saint. I picked mine because he had a sword.
2 Did you ever find out who he was? | No. I wrote a whole page on him, too. I copied it. In church class.
1 A sword's a pretty good reason. | I was thirteen. It was a really good sword.
a You're supposed to take that seriously. | I was thirteen!
= There was a cake with my name on it, and everybody clapped, and my aunt said, "Now you're an adult in the church." I haven't been back. I thought it was a graduation.
2 What did you think you were graduating from? | God, I guess. Isn't that terrible? I thought, great, I passed.
1 I think a lot of people felt that way. | There should've been smaller cake.
f You could always go back. | I know where it is. That's not the hard part.

# the summer mission trip|the house you painted|crying on the bus
> Hi, I'm {me}. When was the last time you felt really close to God?
! I messaged one of the kids from the trip. He's sixteen now. He remembered my name.
= Oh, wow. You just go right for it. A mission trip, when I was sixteen. We painted a house. I cried on the bus home, and I said I'd never be the same.
2 What was it that got to you? | The lady whose house it was made us lunch. She had nothing. She made us so much lunch.
1 I've had a bus ride like that. | Everybody was crying. It was a very wet bus.
d Those trips are such a rush. | Yeah, that's what I decided it was. A rush.
= I was the same in about nine days. I counted. I yelled at my brother about a charger. I've been kind of embarrassed about it ever since, like I'd told God a big lie.
2 Have you ever told him that? | No. I've sort of been avoiding him. Like when you owe somebody money.
1 Nine days is longer than I'd have lasted. | Ha. Thanks. It was a really good nine days.
p You've got to stay on fire for him. | Yeah. They said that on the bus.

# praying before exams|the deal you made|only praying in October
> Hey, I'm {me}. Do you ever pray?
! I prayed, and I didn't ask for anything. It was so short. I didn't know what else to say!
= Before exams. I'm very religious in October and December.
2 What do you say? | "Hey, it's me. I know. I know. But listen." Every time.
1 I've prayed some last-minute ones, too. | They're the most honest ones. I was sweating.
a God isn't a vending machine. | Wow. I didn't say he was.
= I made a deal with him once. I said, "If I pass this, I'll come back." I passed. I got a B! And I walked right out of there and got tacos.
2 Did you ever think about that deal again? | Every time I have tacos. I think he's got it written down somewhere.
1 I've broken a few of those deals. | What'd you get for yours? I got tacos.
d Everybody makes that deal. | I bet they do. I wonder if anybody ever paid.

# your parents' question|Sunday phone calls|what you had for lunch
> Hi, I'm {me}. Do your parents ask you a lot of questions?
! I told my mom I hadn't been going. She said, "I know, honey." How do they always know?
= One. Every Sunday, one o'clock. "Did you go to church?" And I say, "It was good." I look up the sermon so I've got something to say.
2 What do you think she's really asking? | If I'm okay, probably. And I'm telling her what the sermon was about.
1 That's a lot of homework for a lie. | I take notes! I take better notes than people who go!
a You're lying to your own mother. | Yes. I got there before you did.
= Here's what's dumb. Some of them are good. I had one last week about a lost sheep, and I sat there on my bed and got all choked up. For research.
2 What got you about the sheep? | That he went out and looked. I thought he'd just wait and be mad.
1 I like that one, too. | It's a really dumb sheep. I felt for it.
d Hey, watching online counts! | I was watching so I could lie. I don't think it counts.

# youth group leader|the lock-in|the kids who looked up to you
> Hey, I'm {me}. Were you a leader of anything in high school?
! One of those kids texted me. I told her the truth. She said, "Okay. That helps, actually."
= I led a small group at my church. Ninth graders. They thought I had it all figured out. I had a guitar.
2 Did you feel like you did? | No. I'd look stuff up in the parking lot, and then go in and say it with my eyes closed.
1 I bet they loved you. | They made me a shirt. I can't throw it out, and I can't wear it.
d The guitar always works. | It does. That's kind of the problem.
= Then I got here, and nobody knew I was that person. So I just wasn't. It took one weekend. If it was real, wouldn't it take longer than a weekend?
2 What do you think was real about it? | Those kids. I really cared about those kids. The rest of it, I'm not sure.
1 I've asked myself that, too. | You have? You've got the look of somebody who hasn't.
f Get plugged in here, and it'll come back. | "Plugged in." I used to say that to people.

# the Bible verse on your wall|the verse from your grandmother|reading past the poster
> Hi, I'm {me}. Do you have any favorite quotes or anything?
! I read the page before the verse, too. It's a whole letter. Nobody told me it was a letter.
= There's one on my wall. It's a Bible verse. My grandmother stitched it. I've seen it every day for years, and I couldn't tell you what it says.
2 What do you remember of it? | "I can do all things." And then the frame covers the end.
1 I've got things on my wall I don't see, too. | It's got a little bird on it. I know the bird really well.
a That one's about suffering, you know. | I did not know that. Thanks for that.
= She gave it to me the day I left. She said, "Don't just hang it up." I hung it up. I hung it up that night. I even used a level.
2 What do you think she meant? | That it's supposed to do something. And I made it a decoration. I think I'm sort of like that, too.
1 She sounds like somebody I'd listen to. | You don't have a choice with her. She's four foot ten.
f You should read a verse a day. | There's an app. It sends me a picture of a mountain.

# giving something up for Lent|the chocolate|the forty days
> Hey, I'm {me}. What's the hardest thing you've ever given up?
! I had some chocolate and said thank you for it. Out loud. My roommate was worried.
= Chocolate! For Lent! Every year! I'm not sure I even believe in it, and I've never once cheated. Isn't that strange?
2 Why do you think you keep doing it? | It's the one thing I do for God that I can count. Forty days. Done. Check.
1 I'd have cheated by lunch. | You've got to hide it from yourself. I've got a system.
d Dark chocolate doesn't count, though. | It counts! I've looked into it!
= On Easter I eat a whole rabbit. The ears, everything. And I feel so good, and then it's Monday, and I don't think about him again until next year. Do you think he likes the chocolate thing?
2 What do you hope he thinks of it? | I hope he thinks it's sweet. I'm scared he's going, "That's it? Chocolate?"
1 I've wondered that about things I do. | He's never said. I leave him room to say something.
a He wants your heart, not your candy. | See, I don't know how to give that one up.

# the ring from your grandparents|fifty-one years|the promise in the ring
> Hi, I'm {me}. That's a neat ring. Does it have a story?
! I told my grandpa I was wearing it. He said, "Good. It gets lonely in a drawer."
= It was my grandmother's. They were married fifty-one years. They prayed together every single night. I could hear them through the wall.
2 What did you hear? | Just the sound of it. Two voices, and then "Amen," and then he'd turn off the light.
1 Fifty-one years. That's beautiful. | They argued about the thermostat for all of it.
d People don't do that anymore. | I know. That's what I'm scared of.
= I've never prayed with anybody in my life. I wear the ring, and people say, "Oh, is it religious?" And I say, "No, it's my grandma's." But it kind of is. It was the most religious thing I ever heard.
2 What do you think they had? | Somebody else in the room. I used to think there was a third person in there.
1 I'd want what they had. | Me, too. I don't know where you'd even buy it.
f You'll find the right person someday. | I'm not talking about dating. I'm talking about the wall.

@W
# the prayer list|your prayer list|the first name on it
> Hey, I'm {me}. What have you been praying about, if you pray?
! I talked to the first name on my list. I crossed out "pray for" and wrote "keep going."
= I do! I've got a list. It's on a sticky note inside my phone case. It's falling apart. I've prayed for the same name since August.
2 Whose name is it? | Somebody I sit by. We share notes. They've got no idea they're in my phone case.
1 I've got a list like that, too. | You do? I thought it was an old lady thing.
d Aw, a sticky note! | It's a very serious sticky note.
= The thing is, I talk to God about them every day, and I've never talked to them about God. Not one word. That seems backward, doesn't it?
2 What do you think is in the way? | They like me. I'd like them to keep liking me. It's not any deeper than that.
1 I've had it backward, too. | How'd you turn it around? I'd really like to know.
p You need to be bolder. | I know. I've got that on a different sticky note.

# the cross in the cup holder|driving everybody around|the back seat question
> Hi, I'm {me}. What do you do when you're not in class?
! Somebody asked about the cross again. I pulled over and told them. I pulled over!
= I drive people places. I've got the only car. There's a little wooden cross in my cup holder, and people move it to put their drinks in.
2 Does anybody ever ask about it? | One person did. I said, "Oh, that's my grandma's." It's not. It's mine.
1 You're a good friend to have. | I'm a taxi with a cross in it.
d Free rides! I'll remember that. | Everybody does.
= They asked, and I had them for eleven whole minutes. It was raining. Nobody was going anywhere. And I turned on the radio.
2 What were you afraid of? | That it'd get quiet, and I'd be stuck in the quiet with them. And I'm driving.
1 I've turned on the radio, too. | It was a commercial for mattresses. I turned it up.
a You lied about the cross, though. | I did. I lied about a cross. I know how that sounds.

# leading worship back home|the guitar under your bed|humming in the kitchen
> Hey, I'm {me}. Do you play anything? You were tapping on that pretty well.
! I got the guitar out. Somebody came to the door, and I kept playing. It was a hymn, too.
= Guitar. I used to play at church every week. It's under my bed now. There's a sock on it.
2 What made you put it away? | I only know church songs. I didn't want anybody to ask what I was playing.
1 I'd love to hear you play. | You'd be the first one here.
f You should join the worship band! | I might. That's not really what's bugging me, though.
= I hum, though. I can't help it. And my neighbor came in the kitchen and said, "That's pretty. What is it?" And I said, "It's from a movie." A movie!
2 What was it really? | "It Is Well." There's no movie. Now they want to watch the movie.
1 Oh, no. I'd have panicked, too. | I made up a plot and everything.
d That's hilarious. | It is. And then I went and lay down, and it wasn't.

# the only Christian on the team|the group chat you muted|what they think you think
> Hi, I'm {me}. How'd you get to know people when you came here?
! I told them why I leave early. One guy said, "Huh. Can I come with you?" I almost fell over.
= My club, mostly. They're my best friends. I love Jesus, and they know it, I think. It's never come up. I just leave parties at eleven.
2 What do they think that's about? | That I'm really into sleep.
1 I've been the one who leaves early. | You find a coat, and you just walk backward.
p You're supposed to be a light, you know. | I'm a light with a bedtime.
= One of them told me I'm "the good one." I hated it. If I'm just good, then they think it's me. It isn't me. I'd be a nightmare. It's him.
2 What do you wish they knew? | What I was like before. And who got to me. I've never told them there was a before.
1 I'd hate that, too. | Right? It sounds like a compliment, and it's sort of a lie.
d Hey, at least they like you! | They like somebody who doesn't exist.

# your baptism picture|the picture on your shelf|the wet hair
> Hey, I'm {me}. What's the best day you've ever had?
! I told them what the picture was. They looked at it for a really long time.
= Easy. The day I got baptized. I was seventeen. It was in a lake. There's a picture of it on my shelf. I look like a wet cat, and I'm so happy.
2 What made you decide to do it? | I'd figured out it was all true. I couldn't sit still. I'd have done it in a sink.
1 I love that. A wet, happy cat. | My dad's crying in the back of it. You can see his elbow.
d A lake? Wasn't it cold? | It was June. That's your question?
= People come by my room and say, "Fun! Were you at the beach?" And I say, "Yep!" It's the best day of my life, and I tell everybody I was at the beach.
2 What would you tell them, if you could do it over? | "That's the day I started." And then I'd have to know what comes next.
1 I've said "yep" to get out of things. | It's such a small word, and it takes up all the room.
a You're hiding your baptism? | When you put it that way. Yeah. In a frame.

# praying over your food|grace at lunch|scratching your forehead
> Hi, I'm {me}. Do you eat with people much around here?
! I prayed at lunch. Eyes shut. I opened them, and somebody had waited for me to start.
= I do, and I've got a bad habit. I pray before I eat, and I pretend I'm scratching my forehead. I've done it since the first week.
2 What do you think would happen if you just prayed? | Somebody'd say, "Oh, sorry!" and it'd be weird. That's the whole nightmare.
1 I've done the fake sneeze one. | There's a sneeze one? You're a pro.
d Ha! That's so sneaky. | God's probably not that impressed.
= The other day the person across from me said, "Are you okay? You do that every day." They'd noticed. They were worried about me! They thought I had headaches!
2 What did you say? | "Allergies." I told them I was allergic. To lunch, I guess.
1 That's a kind thing to notice, though. | It is. They're really kind. I can't stop thinking about it.
f Just say grace out loud next time. | You make it sound so easy, with your sneeze.

# your brother who doesn't believe|the calls with your brother|"Does it work?"
> Hey, I'm {me}. Who's on your mind today?
! I called my brother. I got the whole thing out. He said, "Say the last part again."
= My brother. I'm a Christian, and he isn't. We used to share a room. I'd pray with a flashlight, and he'd throw a pillow at me.
2 What's he like now? | Tired. He works nights. He calls me on his break, and he's never got anything to say. He just calls.
1 I've got family I pray for, too. | Then you know. It's different when it's your own.
d Brothers are the worst. | He's not. That's why it matters.
= Last week he said, "That stuff you do. Does it work?" He meant praying. My own brother. And I said, "Sometimes!" Like it's a coupon!
2 What do you wish you'd told him? | That it isn't a thing that works. It's a person. And he'd like you. He'd like my brother so much.
1 I'd have choked on that one, too. | I've replayed it about ninety times.
a You had one job! | I know. I say that to myself on the stairs.

# the study that fell apart|the empty lounge|one person showing up
> Hi, I'm {me}. Have you tried to start anything on campus?
! They came back. The one person. They said, "So where were we?" I'd saved the place.
= A Bible study. I made a poster. I drew a lamb on it. Everybody thought it was a dog. One person came, and they thought it was for the dog.
2 What did you do when they came? | I said, "It's not really about a dog," and they said, "That's okay," and they stayed.
1 I'd have come for the dog, too. | It was a good lamb! It had wool!
f You should use a better poster. | Yes. I've been told that. By a lot of people.
= They stayed the whole hour. They asked what it was about. And I'd planned six weeks, with handouts, and I couldn't say it in a sentence. I gave them a handout.
2 What was it like when they left? | They said, "Thanks!" and folded it up. I think they really wanted to know. I think I had them, and I gave them homework.
1 I love a handout, too. | They're so safe! They've got margins!
d At least somebody came! | That's what I keep saying. It was that one I let go.

# working the front desk|the front desk|two in the morning
> Hey, I'm {me}. Have you got a job on campus?
! They came down again. I closed my book. I said it. We both forgot about the package.
= I work the desk in my hall. Late. I read my Bible under the counter. It's really quiet, and then somebody comes down who can't sleep.
2 What do they want, when they come down? | They say they're looking for a package. At two in the morning. Nobody's looking for a package.
1 That sounds like a good spot to be in. | It is. I don't think I got it by accident.
d Easy money, though, right? | It's eight dollars and a lot of crying.
= There's one who comes every week. They told me they feel like nobody'd miss them. I got them help, a real person, that same night. They're okay. But I never told them who'd miss them.
2 You did the right thing first. What do you want to say now? | That God would. That he'd come looking. I had that in my hand, under the counter.
1 I'm really glad you were there. | Me, too. I shook for an hour after.
p You should've shared the gospel then. | They needed a person to call. I'd do that part the same way.

# your old friend from church|the friend who quit|the song that came on
> Hi, I'm {me}. Is there anybody you wish you were still close to?
! I called my friend. We didn't fix anything. But they laughed at the same part of the song.
= Yes. We grew up at church together. We both came here. I still believe it, and they don't. They told me in a parking lot. I said, "Oh. Okay."
2 What did they say happened? | They said it never got in. All those years, and it never got in. And I just stood there.
1 I'd have said "okay," too. | It's what you say. It's the wrong thing, and it's what you say.
a You should have fought for them. | I know that. I was holding my keys.
= We had the same songs. One came on in a store, and we both knew it, and we both looked at the cereal. I miss them. I don't know how to tell somebody something they've already heard a thousand times.
2 What do you think they never heard? | That it's for them. I think they heard it like the weather. Every week, for somebody else.
1 That's a hard one. I don't know, either. | Thanks for not pretending. Everybody's got a book for me.
f Send them a good sermon. | They've had six hundred sermons. I counted once.`;
const TALK_TURN=`@L
# being seen|leaving first|the open chair
= Do you think God even notices stuff like that? Like {k}? There's a lot of people. I wouldn't notice me.
2g He notices. God made you, and he loves you. |
d There are eight billion of us. Who knows? | Yeah. That's about what I figured.
f Just remember you're not alone! | That's on a mug in the dining hall.
= If he sees me, then he sees all of it. I ghost people. I leave before anybody can leave me. I'd be lying if I said I was just unlucky.
2g We've all walked out on him, too. That's sin. |
d Oh, you're being too hard on yourself. | I'm not, though. I finally said a true one.
p Then you need to stop doing that. | Yeah. I've tried stopping.
= So I'm lonely, and I'm also the one who left. That's not great. Does he just save me a chair and hope?
2g He came after you. Jesus died for you and rose again. |
f Try showing up to church on Sunday. | And sit in the back and leave early? I know how I am.
d Pretty much, yeah. | Huh. Okay. That's sort of sad for both of us.

# somebody knowing you|the locked part|being let in
= I'll tell you the truth. I'd like somebody to know me. All the way. And I'd hate it. Does that make any sense?
2g It does. God knows you all the way, and he loves you. |
d Nobody really knows anybody. | Well. That's the saddest thing I've heard today.
f You should try writing in a journal. | I've got one. It's got a lock on it.
= He knows me all the way? Even the stuff I'd never say? Then I'd think he'd keep some distance.
2g Our sin does put a distance there. It's true for all of us. |
d Everybody's got secrets. It's fine. | You didn't ask what mine were.
a He's God. You can't hide from him. | That's not a comfort. You see that, right?
= There it is. That's what I thought. So he knows me, he loves me, and he's still over there. Who's supposed to cross that?
2g Jesus did. He died for our sin, and he's alive. |
p You are. You need to get right with him. | I don't know how to do that. I can't even wave right.
d That's what church is for. | A building's supposed to cross it?

# being picked|the wall you put up|who takes it down
= Can I say something dumb? I've been hoping for years that somebody would just pick me. Not because they need a fourth person. Just pick me.
2g It's not dumb. God made you, and he wants you. |
d You've got to pick yourself first! | You got that off a pillow.
f Have you tried any of the clubs? | They need a fourth person.
= Then why don't I feel picked? If he wanted me, wouldn't I know it? It's more like there's a wall, and I can hear people on the other side.
2g There's a wall. We built it by going our own way. That's sin. |
d Feelings come and go. | This one didn't go.
a You're just not listening for him. | I listen all the time. That's most of what I do.
= Okay. I've put up a lot of that wall. I'm good at it. I don't know how to get it down from this side.
2g Jesus took it down. He died for us, and he rose. |
f One brick at a time! | That's how I built it.
p Then you'd better get started. | With what?

# the empty seat|eating by yourself|the invitation
= I keep going back to {k}. If God's real, was he there for that? Or is that just what people say?
2g He was there. He loves you, and he's never missed one. |
d I guess nobody can know for sure. | Then why'd you come over here?
a Of course he was. He's everywhere. | "Everywhere" is kind of nowhere, if you're the one sitting there.
= That's a nice thought. It really is. But I didn't ask him to come. I've never asked him to anything. I've acted like he wasn't there my whole life.
2g That's what sin is. We shut him out, and it cut us off. |
d I'm sure he understands. | Does he? I wouldn't. I'd be so hurt.
f Start saying good morning to him. | And then go back to ignoring him by lunch?
= I shut him out, and then I complained that nobody was there. That's so embarrassing. Would he even come if I asked now?
2g He already came. Jesus died for you, and he's alive. |
d It never hurts to ask. | It hurts a lot to ask, actually. That's the thing.
p You should've asked a long time ago. | Yeah. I know what I should've done.

# "I'm good"|pretending|telling the truth
= You know I say "I'm good" about forty times a day? I just told you more than I've told my own family. Why's it so easy to lie about that?
2g Maybe you think nobody wants the truth. God does. He loves you. |
d Everybody does it. It's just manners. | I guess. It doesn't feel like manners.
f Try saying how you really feel. | To who? They're already walking away.
= If he wants the truth, okay. I'm not good. And it's not all somebody else's fault. I've been kind of awful to people who tried.
2g Me, too. We've all turned from people, and from God. It's sin. |
d You seem really nice to me. | You've known me for six minutes.
p Then you owe some people an apology. | I know. It's a long list.
= It feels good to say, and it feels terrible. It's just sitting there now. What do you do with it once you've said it?
2g You give it to Jesus. He died for it, and he rose. |
d Let it go! | Where? Where does it go?
f Try to do better tomorrow. | That's what I said yesterday.

# somebody staying|people leaving|the one who stays
= Everybody goes, though. Friends, whoever. You'll go, too, in about ten minutes. Is there anybody who doesn't?
2g God doesn't. He made you, and he loves you. |
d That's just how life is. | Yeah. I was hoping you'd argue.
f You've got to learn to be okay alone. | I'm great at it. I'm a professional.
= People say that. "He'll never leave you." So why does it feel like he's in another state?
2g It isn't him who moved. We all left him. That's sin. |
d You just have to believe it. | I can't just believe things. I've tried.
a He's right here. You're just not looking. | I'm looking pretty hard.
= Huh. So I'm the one who leaves. I didn't have it that way around. If I left, why would he come looking?
2g He loves you. Jesus died to bring you back, and he rose. |
d He's nice like that. | "Nice" doesn't go out in the rain.
p You'd better go back, then. | I don't remember the way.

# your name|being forgettable|who remembers
= Do you know a guy in my class has asked my name four times? I just say it like it's new. I wonder if anybody'd notice if I went home.
2g God would. He knows your name. He made you, and loves you. |
d I'm terrible with names, too. | I guess I'll tell you mine again next week.
f Wear a name tag! | You're joking. Please be joking.
= I'd like that to be true. But I've forgotten him, too. I went years without one thought about God. That's worse than forgetting a name.
2g It's what we've all done. The Bible calls it sin. |
d He's probably used to it. | That's awful. That's an awful thing to be used to.
p Well, that needs to change. | Okay. I was already feeling bad.
= So we've both been forgotten, except he didn't do it back. That's not fair to him. What did he do about it?
2g He sent Jesus, who died for our sin and rose again. |
d He forgives and forgets, I guess. | Just like that? It didn't cost anything?
a He could have wiped us all out. | You really know how to cheer a person up.

# home|being homesick|going home
= I think I'm homesick. Except I went home last month, and I was still homesick. So what's that about?
2g Maybe it's for God. He made you, and he loves you. |
d You're just tired. Get some sleep. | I slept eleven hours. I was homesick in the dream.
f Put some pictures up in your room. | I've got so many pictures up.
= For God? I hadn't thought of that. If that's home, then I moved out a long time ago. I didn't even leave a note.
2g We all moved out. That's what sin is, leaving him. |
d You can still visit! | I don't think you visit God. Do you?
p You'd better get back there. | You sound like my mother.
= So how do you go home when you're the one who slammed the door? I'd stand on the porch all night.
2g The door's open. Jesus died to open it, and he's alive. |
f You just need to knock. | And say what? "It's me, the one who slammed it"?
d Everybody slams doors. | Yes, but it was me, and it was that door.

# the mask|what's under it|taking it off
= Sometimes I think if people knew what I was really like, they'd be polite about it, and then they'd stop texting. Do you ever think that?
2g I have. But God knows us, and he still loves us. |
d Nah. People like you! | They like the trailer. They haven't seen the movie.
f Be yourself! It's that easy. | Which one?
= He'd still love me? Under all this it's not a hidden treasure or anything. It's jealous. It's kind of mean. It keeps score.
2g Mine, too. It's called sin, and it keeps us from him. |
d I bet it's not that bad. | You're being polite. This is the part where you stop texting.
p You've got to deal with that. | I've been dealing with it. That's what the mask is.
= So he sees under there, and it's bad, and it does matter. I thought you'd say it doesn't matter. What happens to me, then?
2g Jesus took it for you. He died for it, and he rose. |
d Don't worry about it too much. | You just said it matters!
f Work on being kinder. | That'd just be a nicer mask.

# somebody asking|not asking for help|letting somebody in
= Nobody's asked me anything real in about a month. Did God send you, or do you just do this?
2g Some of both. He made you, and he really loves you. |
d I just do this. | Oh. Okay. Well, you're good at it.
a Everything happens for a reason. | I hate that one. Sorry. I do.
= If he loves me, he's got a funny way of getting hold of me. I guess I don't pick up. I've been doing fine on my own. I tell everybody that.
2g That's the trouble. We all go without him. It's sin. |
d You're strong. I can tell. | I'm so sick of being strong.
f Next time, pick up! | You make it sound like there's a ringtone.
= It isn't fine, though. I'm just used to it. I don't know how to need somebody. What would I even have to do?
2g Nothing. Jesus did it. He died for you and rose again. |
f Read your Bible, pray, go to church. | So, homework.
p You have to surrender. | That's a scary word to say to somebody you just met.

@P
# being enough|the bar that keeps moving|who sets the bar
= Do you know what I think about? If I got it all right, every bit of it, who'd be the one to say, "Good, you can sit down now"?
2g God could. He loved you before you did a thing. |
d You would! Be proud of yourself! | I'm the one who won't let me sit.
f Take a break on the weekends. | I've got it scheduled. I'm behind on it.
= Before I did anything? That doesn't make sense. Nothing works like that. I've missed so many things I meant to do. He'd have to be blind.
2g He sees it. We've all fallen short of him. That's sin. |
d You're doing better than most people. | That's what I tell myself. It wears off.
a God doesn't grade like that. | Then what's all the "holy" stuff about?
= So there is a bar. I knew it. And I'm under it. Okay, so what's the plan? How much do I have to make up?
2g None. Jesus met it for you. He died, and he rose. |
f Start with small steps. | I've been taking small steps since I was six.
d Nobody's perfect! | Then why's everybody so tired?

# putting it down|carrying it yourself|somebody else's hands
= Can I ask you a real one? What if I'm working this hard so I don't have to find out if anybody'd love me without it?
2g God does. He loves you without any of it. |
d You're overthinking it. | I overthink professionally.
f You should talk to somebody about that. | I thought I was.
= Without any of it. That makes me kind of mad, actually. Then what did I do all this for? I've been running my own life pretty hard, you know.
2g That's it. We run it without him. The Bible calls it sin. |
d Hey, hard work pays off. | It pays off everybody but me.
p That's pride, you know. | Wow. Okay. You could have eased into that.
= I didn't think of it as sin. I thought it was being responsible. If that's what's wrong with me, I can't even fix it by working on it. That's what I do with everything.
2g You can't fix it. Jesus died for it, and he's alive. |
f You can work on working less. | I'd make a spreadsheet.
d Then don't worry about it. | You've never met me.

# falling behind|the race|the finish
= I feel like everybody got a map, and I was in the bathroom. Even with God. Some people just seem to be ahead. Is there a way to be ahead with God?
2g No ahead. He made you, and he loves you like you are. |
f Read a chapter every morning. | See, those are the people who are ahead.
d Everybody goes at their own pace. | That's what they say to the person in last.
= I'd like to believe that. But I've cut some people off to get where I am. I've been nice about it, but I did it. I'd do it again.
2g I've done it, too. That's sin, and it cuts us off from God. |
d It's a tough world. You had to. | I didn't, though. I just wanted to win.
p You need to make that right. | I don't even know their names.
= So I've been running really fast in the wrong direction. That's perfect. Do I have to run all the way back?
2g No. Jesus came to you. He died for you and rose. |
f Yep. One day at a time. | I was afraid of that.
d It's never too late! | It feels a little late.

# the report card|God's red pen|the grade
= I think God's a teacher I had once. Mrs. Pell. She never yelled. She'd just write "See me" at the top. I've been waiting for "See me."
2g He does want to see you. Because he loves you. |
d Ha! We all had one of those. | Did yours follow you to college?
a God's nothing like that. | You didn't have Mrs. Pell.
= Because he loves me? Nobody's ever written that at the top. What about all the red, though? There's a lot of red on mine. And I'm not just talking about school.
2g The red's real. We've all sinned, and it keeps us from him. |
d I'm sure it's not that much. | You haven't turned it over.
f Ask for extra credit! | I've been doing extra credit my whole life.
= See? You said it was love, but there's still the red. So he loves me, and I still fail. How's that work?
2g Jesus took your grade. He died for it, and he rose. |
d He grades on a curve. | So I just need to be better than somebody?
p You've got to study harder. | You didn't just say that.

# being needed|stopping|resting
= If I stopped, if I just didn't do any of it for a week, do you think there'd be a person left? I'm not sure who'd be sitting here.
2g You would. God made you, and he loves that person. |
d Sure! A well-rested one! | I'm being serious.
f Try it for one week. | I've got a thing on Thursday.
= I'd like to meet that person. I've stepped on them a lot. I've stepped on other people, too. When I'm stressed, I'm not nice. Ask my roommate.
2g I'm like that, too. It's sin, and it's between us and God. |
d Everybody snaps when they're stressed. | I threw a stapler.
p You should apologize to your roommate. | I did. It was about the fifth time.
= The more I look at it, the worse it gets. This is why I stay busy. If I sit still, I've got to look at this. What do I do with it?
2g Let Jesus have it. He died for it, and he's alive. |
d Stay busy, I guess! | That's not funny. It's kind of funny. It's not funny.
f Make a list of what to work on. | I've got a list. It's got a list.

# earning it|the free thing|what it cost
= {k}. I'm still thinking about it. I've got to earn everything. I'd earn the weather if I could. Is there one thing in the world you don't have to earn?
2g God's love. He made you, and he loves you already. |
d Free samples! | I walk past twice so they won't think I'm greedy.
a Heaven, if you believe the right things. | That sounds like earning it with extra steps.
= I don't trust free stuff. There's always a catch. And if he really knew me, he'd find it. I'm not as good as I look on paper.
2g None of us are. We've all sinned, and it separates us. |
d Nobody is! It's fine! | People keep saying it's fine.
p Then you'd better get honest about it. | I'm trying. That's what this was.
= Okay, so there's the catch. I knew it. I owe something, and I can't pay it. I hate owing people.
2g Jesus paid it all. He died for you, and he rose. |
f You can pay it back by doing good. | How much good? I need a number.
d Don't think of it as owing. | What should I think of it as?

# losing it all|holding on tight|letting go
= What scares me is I could lose it all in, like, a day. One bad day. And then who am I? I'm asking you. I really don't know.
2g You're somebody God made and loves. A bad day can't undo it. |
d You won't lose it. You've got this! | "You've got this." What if I don't?
f Always have a backup plan. | I've got three. I'm scared of those, too.
= I'd like to be somebody like that. But I hold on to all of it so tight. I don't think there's room for God in there. I've told him so. Not in words.
2g We all have. Choosing our way over his is sin. |
d You've just got a lot going on. | Everybody lets me off so easy.
a You can't serve two masters. | Is that a quote? It feels like a quote.
= So I didn't just get busy. I picked. I picked the other stuff. Every time. Would he even want me now, with my hands full?
2g He does. Jesus died for you like that, and he rose. |
f Put something down first. | I don't know how! That's what I'm saying!
p Not until you change. | That's what I thought.

# the applause|who it was for|being quiet
= Do you ever do something great, and nobody sees it, and it's like it didn't happen? I'd like to not need somebody to see it. I don't know how you get there.
2g God sees you. He loves you when nobody's clapping. |
d I'd just post it. | I did. I got nine likes. I counted.
f Do things for yourself, not for others. | I tried that. I clapped for myself. It was sad.
= That's nice, but then he sees why I did it. It wasn't great, on the inside. I help people so they'll say I'm helpful. He'd see that, wouldn't he?
2g He does. Even our good stuff has sin in it. Mine, too. |
d At least you're still helping! | That's what I say. It doesn't fix it.
a Your motives have to be pure. | Whose are? Are yours?
= Even the good stuff. Wow. Then I've got nothing. I was going to say, "Well, I volunteer." What do I bring him?
2g Nothing. Jesus brought it all. He died for us and rose. |
d Your best! That's all he asks. | You just said my best's got sin in it.
f Volunteer for the right reasons. | I'll put "right reasons" on the form.

# the inspection|hiding the mess|the closet
= My mom used to check my room, and I'd shove it all in the closet. I think that's how I do God. Room looks great. Don't open that.
2g He knows about the closet. He still loves you. |
d Out of sight, out of mind! | It's not out of my mind, though.
f You could clean it out. | It's not really about a closet.
= He knows? It's bad in there. It's not socks. There's stuff I did that I've never told a person. And I walk around looking so clean.
2g We've all got one. It's sin, and it keeps us from God. |
d Everybody's got some skeletons. | You say that like it's a decoration.
p You need to confess it. | To you? No, thank you.
= I've been leaning on that door for years. I'm so tired of leaning on it. If I let go, it's all going to come out. And then what?
2g Then Jesus takes it. He died for all of it, and he rose. |
f Take it a little at a time. | It won't come out a little at a time.
d It's probably not as bad as you think. | It is, though. I put it there.

# Sunday off|the seventh day|"it is finished"
= Didn't God rest? In the story? He made everything and sat down. I've never sat down. I don't think I'm mad at him. I think I'm jealous.
2g He made you to rest with him. He loves you. |
d He'd earned it! | So had I. I thought.
a That's one of the commandments, you know. | Great. Now I'm failing at resting.
= With him. I thought it was, do all this, and then I'll love you. That's how I treat people, too. I make them earn it. I'm awful to work with.
2g That's how sin works in us. It broke us off from him. |
d You just have high standards. | That's what I put on my application.
f Try being nicer to them. | I've got it on a sticky note.
= Okay, well, it's broken, then. And I'd usually say, "I'll fix it, I'll stay late." You're going to tell me I can't, aren't you?
2g Jesus fixed it. He said, "It is finished," died, and rose. |
f Stay late, and pray about it. | That's what I'd have done.
d You can do anything you try at! | I'm so tired of that one.

@G
# being forgiven|what you deserve|paying for it
= Do you think a person can do something like that and still be okay? With God, I mean. If there is one. I've never asked anybody.
2g I do. He knows about it, and he still loves you. |
d Oh, sure. You're a good person. | I just told you I'm not.
p Only if you're really sorry. | How sorry? I've been sorry for a long time.
= He loves me knowing about {k}? I don't. I'd need him to be mad first. If he's not mad, then it didn't matter, and it did.
2g It matters. It's sin, and it cuts us off from him. |
d He's not mad at anybody. | Then he's not paying attention.
a He is mad. Read the Old Testament. | Okay. Thanks. I feel much better.
= Good. I mean, not good. But thank you for not saying it's fine. So somebody's got to pay for it, right? That's how it works.
2g Somebody did. Jesus died for it, and he rose. |
f You make it up by doing good. | I've been trying. It doesn't come out even.
d Karma works itself out. | It hasn't come for me yet. I keep waiting.

# the stain|scrubbing at it|coming clean
= I feel like it's on me. Like people could see it if the light was right. Do you ever feel like that?
2g Yes. And I found out God sees it, and he loves me. You, too. |
d You look fine to me! | That's what's so creepy about it.
f Have you tried forgiving yourself? | Every night. I don't think I'm the one who can.
= I don't see how he could look at it. I can't. I turn the mirror off, basically. Isn't God supposed to be, like, really clean?
2g He is. That's why sin puts us so far from him. |
d You're thinking of church ladies. | Ha. No. I meant God.
a He can't be around sin at all. | Then he can't be around me. That's what I said.
= Then I'm stuck. He's clean, and I'm this. I can scrub all I want. I've been scrubbing for years.
2g Jesus washes it off. He died for it, and he's alive. |
f You've got to want it more. | You think I don't want it?
d Time heals everything. | It's just older. It's not cleaner.

# the jury|being guilty|the verdict
= I go to court in my head. Every night. I'm the lawyer, and I'm the judge, and I'm the guy. I always lose. What does God say, do you think?
2g He'd say he made you, and he loves you. |
d You should watch less TV. | It's a really good show, though. I'm in it.
f Try some breathing exercises. | I did. I breathed, and then I was guilty.
= Loves me. Okay. But is it, "I love you, not guilty"? Because that's not true. I was there. I'd be the witness, too.
2g You're right. We're all guilty. Sin separates us from God. |
d You're innocent till proven guilty! | I've got the proof. I'm the proof.
p Then you know what you've got to do. | I really don't. That's why it goes all night.
= Finally. Somebody said it. Guilty. It's almost a relief. So what's the sentence? I've been waiting for it for a long time.
2g Jesus took it. He died in your place, and he rose. |
f Community service! | I know you're kidding, but I've done that, too.
d There isn't one. You're fine! | You can't say guilty and then say fine.

# starting over|the same mistake|a new heart
= Everybody says, "Learn from it and move on." I did learn from it. Then I did it again. What do you do with somebody like that?
2g God loves somebody like that. He made you. |
d Third time's the charm! | It was more like the thirtieth.
f You need somebody to keep you on track. | I've had somebody. I lied to them.
= I'd like to be loved like that. I just don't get it. It's like something in me is bent. I aim straight, and it goes left.
2g It's bent in all of us. It's sin, and it bends us from God. |
d You're just human. | I know. That's what's wrong.
p You're choosing to do it. | Yes! And I hate it! Both of those!
= So it's not only what I did. It's me. Okay. That's worse. You can say sorry for what you did. What do you do about what you are?
2g Jesus died for you and rose, to make you new. |
f Build better habits. | I've read the book. I've read it twice.
d Just love who you are. | You haven't been listening.

# the apology|saying sorry to God|the answer
= If I said sorry to God, would it be weird? I don't really know him. It'd be like apologizing to somebody's dad.
2g He wouldn't find it weird. He made you, and he loves you. |
d Couldn't hurt! | It'd hurt a little.
f Just say a quick one before bed. | A quick one? For that?
= Why's it his business, though? It wasn't him I did it to. Is that rude? I just want to know why I feel like it was.
2g He made them, too. Hurting them is sin against him. |
d You're right. It's between you and them. | Then why do I feel him looking at me?
a Everything's his business. | Okay. I was asking a real question.
= That makes sense. I hate that it makes sense. If I said sorry, what does he say back? "It's okay"? It isn't okay.
2g He says, "I paid for it." Jesus died and rose for you. |
d He says, "It's okay." | It's not, though. I just said that.
p He says, "Go and don't do it again." | I'd do it again by Friday.

# keeping it quiet|the secret|the light
= I feel sick, and I also feel better. I don't tell people that stuff. Doesn't it change how you look at me?
2g No. God knows it, too, and he loves you. I've got my own. |
d I've heard way worse. | It's not a contest. It was a lot, for me.
p A little. But I'm glad you told me. | Okay. Well. Thanks for being honest.
= What've you got? No, don't tell me. It's just, I thought people like you didn't have any. I thought that's how you got in.
2g We've all got it. Sin keeps every one of us from God. |
d Oh, I'm pretty good now. | Yeah. That's what I thought.
a You don't have to be perfect to go to church. | I wasn't asking about church.
= So nobody gets in. That's what you're telling me. Nobody. Then who's in there? I'm honestly asking.
2g Anybody Jesus brings. He died for our sin and rose. |
d People who try their best, I think. | Then I'm out.
f People who repent every day. | I'd miss a day. I'd miss a lot of days.

# punishing yourself|the penalty|being let off
= I don't let myself have nice things after. I'll skip lunch or something. Like I'm paying it down. Is that crazy?
2g It isn't crazy. But God loves you. He doesn't want that. |
d Lunch is important! | I know. That's why I skip it.
f You should be kinder to yourself. | I don't deserve kinder. That's the point.
= I'd rather he wanted it. At least I'd know how much. I can't stand it just hanging there. It's real, isn't it? I'm not making it up?
2g It's real. It's sin, and it's come between us and him. |
d You're making it bigger than it is. | I might be. I don't think so.
a Of course it's real. You did it. | Yep. Okay. Thanks.
= Then it's got to go somewhere. That's all I know. It can't just go away because somebody's nice. Where does it go?
2g It went on Jesus. He died for it, and he's alive. |
d You just let go of it. | I let go, and it's still there.
f Give some money to charity. | I did that. I gave forty dollars. I felt worse.

# being like him|the family thing|a different father
= My biggest fear is that it's just who I am. That it was always going to come out. Do you think people are stuck being what they are?
2g No. God made you, and he loves you too much for that. |
d People never really change. | That's what I was afraid you'd say.
f You can be anything you want! | I wanted to be better than this.
= He made me? Then I've messed it up pretty badly. He must look at me and think, what happened to that one?
2g It happened to all of us. We turned from him. That's sin. |
d I'm sure he's proud of you. | For what? Did you hear what I told you?
p You can't blame it on him. | I'm not! I'm blaming it on me!
= All of us. That helps, somehow, and it doesn't. We're all in the hole. Is anybody not in the hole?
2g Jesus wasn't. He came down in it, died for us, and rose. |
f We climb out together. | On what? We're all at the bottom.
d Nope! Welcome to the club. | It's a terrible club.

# the good side|the scale|balancing it out
= I try to do nice stuff to balance it. I hold a lot of doors. How many doors do you think it takes?
2g You don't need to hold doors. God loves you now. |
d You're way ahead, I bet. | You don't know what's on the other side.
f Doing good always helps. | It helps for about a minute.
= Now? With it all lopsided? I don't buy that. If I were him, I'd want the thing to balance. Fair's fair.
2g You're right. It doesn't balance. Our sin's too heavy. |
d Good thing you're not him! | Yeah, I'd be tough.
a God isn't fair. He's good. | That's a neat line. I don't know what it means.
= Oh. I thought you'd say it did balance. So I could hold doors till I'm ninety, and it's still tipped. That's awful. Then why hold any?
2g Jesus evened it. He died for all of it, and he rose. |
d It's still polite! | Okay. That's true. It wasn't my question.
f You hold them out of love, not guilt. | I've got a lot of guilt. It's strong. It's great for doors.

# the person you hurt|two people|making it right
= What about the other person, though? It's not only about me feeling better. They still got hurt. Does God care about that?
2g So much. He loves them, and he loves you. |
d You've got to focus on your own healing. | That sounds really selfish out loud.
f You could write them a letter. | I've written nine.
= Both of us? That's awkward. If I were them, I wouldn't want him loving me. I'd want him on my side.
2g He is. What you did was sin. It hurt them, and him. |
d There's two sides to everything. | No. There was one side on this one.
a He doesn't take sides. | He should! I would!
= Okay. That's good. I needed him to be mad about it. I'd think less of him if he wasn't. So how can he be mad for them and still love me?
2g He took it himself. Jesus died for it, and he rose. |
d It's a mystery. | You were doing so well.
p He can't, till you make it right. | I can't make it right. That's the whole thing.

@Q
# whether anybody's there|the evidence|somebody writing back
= So say there's somebody there. I'm just saying it. What would he want with us? I'd have lost interest by now.
2g He made us because he loves us. He wants to know you. |
d Nobody can really answer that. | I didn't ask nobody. I asked you.
a It's all in the Bible, if you'd read it. | You didn't ask if I'd read it.
= He wants to know me. That's a big claim for this part of the day. If it's true, why's it this hard to find him? I've been looking. Politely.
2g We're cut off from him. We've all gone our own way. It's sin. |
d Maybe you're looking too hard. | First I'm not looking, and now it's too hard.
f You just need to have faith. | That's what people say when they run out.
= That's a theory, at least. The line's cut, and it's on our end. I can work with that. So how would you ever fix it from here?
2g You can't. He came here. Jesus died for us and rose. |
d You keep searching, I guess. | Forever? With a cut line?
f Pray harder. | On the cut line?

# the maker|the thing being broken|who comes to fix it
= Here's what I can't get around. People are amazing, and people are terrible. Sometimes it's the same person before lunch. Which one's the real one?
2g The amazing part's real. God made us, and he loves us. |
d It's just brain chemicals. | I'm not sure you'd say that to a chemical.
a We're all terrible, deep down. | You must be fun at parties.
= I like that. But then what happened? You can't hand me something beautiful with a big crack in it and not say a word about the crack.
2g The crack's sin. We turned from him, and it broke things. |
d Nobody's perfect. | That's not an explanation. That's a mug.
p You've got one, too, you know. | I know. I was getting there.
= Okay, the crack's us. I'll give you that. I've seen me. Did he just leave it broken? That's what I'd be mad about.
2g He didn't. Jesus came, died for it, and rose again. |
d He's letting us figure it out. | We're not figuring it out! Have you been outside?
f He wants us to fix it. | With what? We're the crack.

# proof|wanting it to be true|the one thing you'd check
= If you had to pick one thing, just one, what makes you think any of this is true? Don't give me ten. I've got a list of ten already.
2g He loves me. I met a God who loves people. You, too. |
d I just feel it, you know? | I feel lots of things. I felt like a taco earlier.
a There's more proof than you think. | That's not a thing. That's a trailer for a thing.
= That's not proof, but it's a better answer than I usually get. I'll be honest, I think part of me doesn't want it to be true. Then I'd have to listen to him.
2g Thanks for saying that. We all do that. It's called sin. |
d At least you're honest! | Is that a yes, or a pat on the head?
p So it's not about proof at all. | Some of it is! I said part!
= So I'm not neutral. That's annoying. I've been telling everybody I'm neutral. Okay, if it all hangs on one thing, what's the thing?
2g Jesus. He died for our sins, and he walked out alive. |
d Love. It's all about love. | You had me, and then you said that.
f Going to church and seeing for yourself. | That's a place. I asked for a thing.

# the size of God|being small|God getting small
= If God's as big as you'd need to be to make all this, I don't see why he'd bother with one person's stuff. {k}? Really? He's got galaxies.
2g He's that big, and he loves you that much. Both. |
d Yeah, it does seem like a lot. | So you don't know, either.
a You can't put God in a box. | I'm trying to get him out of one!
= That's either the best thing I ever heard or it's just nice. If he's that big and that good, then what about me? I'm not that good. I'd be scared to meet him.
2g That makes sense. Our sin does keep us from him. |
d Don't be scared! He's chill. | He made volcanoes.
f You could try being a better person. | Compared to who? Him?
= So the closer you get to who he really is, the worse it looks for us. That's what I always suspected. How's that good news?
2g He got small. Jesus lived here, died for us, and rose. |
d You've just got to stay positive. | About what?
p It's bad news, if you don't change. | I noticed.

# suffering|the "why"|God getting hurt
= You haven't told me about the bad stuff yet. Everybody skips it. If there's a God, why's it like this? You can say you don't know.
2g I don't know all of it. I know he loves us, and he hates it. |
d Everything happens for a reason. | I'd like you to go say that in a hospital.
a Without bad, you can't have good. | I'd have been okay with a little less good.
= Thanks for not making something up. He hates it. Okay. Then why doesn't he just get rid of whoever's doing it?
2g That'd be all of us. Sin's in me, too, not just out there. |
d He will, one day. Wait and see. | People can't wait. They're in it.
p He gave us free will. Blame that. | That's what they wrote on the board in class, too.
= Oh. Ouch. So if he cleaned it up, I'd be gone, too. I never thought of it that way. Then what's he supposed to do?
2g He took it on himself. Jesus died for us and rose. |
d Give us time to be nicer. | We've had a lot of time.
f Send good people to help. | He'd better send better ones.

# all those opinions|the map|the one who came back
= Everybody's got a version. My friends have one, the internet's got nine thousand. How do you know yours isn't just the one you got?
2g Good question. For me, it's that God loves us first. |
d They're all pretty much the same. | They're really not. Have you read them?
a Because it's the truth. | They all say that. Word for word.
= First. Before I do anything? That is different. I'll give you that. So why would I need to be fixed, if he already loves me?
2g Because we broke it off with him. That's what sin is. |
d You don't! You're great! | Then why'd you come over here?
p Because you're a sinner. | You could've bought me a coffee first.
= So he loves us, and we broke it off, and he still loves us. It's kind of a sad story. How does your version end?
2g He comes for us. Jesus dies for our sin, and he rises. |
f It ends however you choose. | That's how all the other ones end.
d Nobody knows how it ends. | That's a bad thing to find out this far in.

# meaning|making your own|the author
= People tell me to make my own meaning. I tried. I made some. It was fine. It fell over as soon as I leaned on it. What do you lean on?
2g God. He made me on purpose, and he loves me. You, too. |
d My friends. Coffee, mostly. | That's what I've got. I came to you for more.
f Try some new hobbies. | I've got a ukulele. I've got a bread thing.
= On purpose. I really want that. But if there's a purpose, then I've ignored it for about nineteen years. That's got to count for something.
2g It does. Going our own way is sin. It cuts us off from him. |
d You're still young! | So it only counts when I'm old?
p It does count. He's keeping track. | Great. Somebody's got a clipboard.
= I'm oddly glad it counts. If it didn't count, I'd be back to the bread. But how do you get back into a story you walked out of?
2g The author came and got us. Jesus died for us and rose. |
f You just turn the page! | You practiced that one.
d You write a new one. | I did. That's the one that fell over.

# listening|the quiet|God talking
= Suppose he's real. Why's he so quiet? I'd say something. I'd at least clear my throat.
2g I think he's saying he loves you. He made all this to say it. |
d He works in mysterious ways. | That's what you say when a bus is late.
a He's not quiet. You're just loud. | Okay. Well, I'll stop talking, then.
= Maybe. I did get kind of choked up at a tree once. But if he's talking, I'm not getting it. It's like a call with bad signal.
2g It's sin that broke the line. We all hung up on him. |
d It might just be a nice tree. | That's what I went with, too.
f Try being still for ten minutes a day. | I fell asleep. I've got a crease on my face.
= We hung up. Huh. That's not where I thought you were going. So did he call back? Or is that it?
2g He came in person. Jesus died for us, and he's alive. |
d He's waiting for you to call. | With what phone? You said we broke the line!
p He's been calling. You won't answer. | You don't know that. You just met me.

# dying|what happens after|somebody who came back
= Can I ask you the big one? I don't like to say it out loud. What if you just stop? You just go out, like a lamp. What if that's all?
2g I don't think it is. God loves you. He made you to last. |
d Then you wouldn't know, I guess! | That's what's scary. Not what's comforting.
a Then you'd better be ready. | See, that's why people don't ask.
= I feel like I was made to last. I'm so offended by dying. Doesn't it feel wrong? Like it's not supposed to be here?
2g It's not. It came in with sin, when we left him. |
d It's all part of life. | It's the opposite of life! That's the definition!
f Live every day like it's your last. | I'd never do laundry.
= That's the first time anybody's agreed with me. It's not supposed to be here. So who's going to do something about it?
2g Jesus did. He died for our sin, and he got up again. |
d Scientists are working on it. | They're not working on it for me.
f We live on in the ones we love. | I'd rather live on in me.

# being wrong|the risk|walking out on it
= What if you're wrong? I'm not being mean. You're out here telling people. Aren't you scared you made it up?
2g I've asked that. But I couldn't make up a God who loves me. |
d Then I had some nice talks. | That's kind of a shrug, isn't it?
a I'm not wrong. | That's what the last guy said. About something else.
= That's fair. I'd have made up a softer one. Does yours have any hard parts? If it's all soft, I won't believe you.
2g He says I'm a sinner, and I can't get to him on my own. |
d Not really. It's all love. | I knew it. Thanks anyway.
p Hell's a hard part. | Wow. Straight to it.
= Okay, that's a hard part. Nobody'd make that up to feel better. So what's the soft part that goes with it?
2g Jesus came for sinners. He died for us, and he rose. |
d You get to be happy! | I know some very sad Christians.
f You get a great community. | I've got a bowling league.

@F
# where he was|being angry at God|him crying
= So where was he for that? I'm asking you, since you brought him up. And I'd like you not to give me a pamphlet.
2g No pamphlet. I think he was there, and he loves you. |
a He's got a plan. You'll see it one day. | I'd rather not have been in the plan.
d I don't really know. Tough one. | Yeah. Okay. It is.
= If he was there, he could have done something. That's what I can't get past. You don't stand there. Who stands there?
2g I don't know why. I know he hates it. Sin broke all this. |
d Well, God helps those who help themselves. | I was a kid.
f You need to let go of the anger. | It's the only thing holding me up some days.
= You really don't know. That's better than most people. So it's broken, and he hates it. And he just hates it from up there?
2g No. He came. Jesus died in the middle of it, and rose. |
d He's watching over you, though. | Watching. That's the word I've got a problem with.
p You have to trust him anyway. | I don't have to do anything.

# being loved right|the kind of love you know|trying it again
= When people say God's a father, or a family, or whatever it is, I sort of leave the room. In my head. {k} is what I think of. Is yours different?
2g He is. He made you, and he loves you, and he stays. |
d It's just a figure of speech. | Then they should pick another one.
a You can't blame God for your family. | I didn't. I told you why I leave the room.
= He stays. You say that so easily. I don't trust people who stay, either. I wait for it. I've been rotten to people who were good to me.
2g That's in all of us. It's sin, and we do it to God, too. |
d You've got good reason to. | Maybe. It's still me doing it.
f You should see somebody about that. | I'm seeing you.
= I do it to God? I guess I do. I'm waiting for him to leave, so I left. So we're both standing in the driveway. Who goes first?
2g He did. Jesus died to bring you home, and he rose. |
p You do. You've got to take the first step. | I knew it'd be me. It's always me.
d Somebody's got to! | That's not an answer, that's a stalemate.

# anger|the good kind of mad|what he did about it
= Is it okay to be mad at him? I've never asked that out loud. I feel like the ceiling's going to do something.
2g It's okay. He loves you. He can hear it. |
d I guess! I wouldn't risk it. | Oh. Okay. I'll keep my voice down.
a You shouldn't be. He's God. | Then I'll just be mad and lie about it.
= Okay. I'm mad. Ceiling's still there. I'm mad about all of it. I'm mad at people. I'm mad at how I've been, too, since it happened.
2g He's angry at it, too. What they did, what we do. It's sin. |
d Breathe! It's okay! | I am breathing. I'm mad and I'm breathing.
f Go for a run. That helps me. | I'm going to run right out of here.
= I didn't know he got mad about it. I like him better. So what did he do with it? When I'm mad, I just slam things.
2g He put it on himself. Jesus died for our sin and rose. |
d He counts to ten, I guess. | You're kidding. I know you're kidding.
p He'll judge everyone in the end. | Including me, though. Right? That's how that goes.

# the wound|carrying hurt|healing
= I'm not sad all the time. I want you to know that. I'm pretty fun. It's just there, like a bad knee. Does God do anything about a bad knee?
2g He cares about it. He loves you, all of you. Knee, too. |
d Time heals all wounds! | It's been a lot of time.
f Have you tried being thankful? | For the knee?
= Nobody ever loved the knee before. But I'll tell you something. I've used it. I've said, "You don't know what I've been through," to get out of things. I'm not all innocent.
2g Me, either. We get hurt, and we hurt. It's sin, both ways. |
d Everybody does that. You're fine. | You keep telling me I'm fine. Nobody's asking the knee.
p You can't use that as an excuse forever. | I just said that! I said it first!
= Both ways. Huh. So I need somebody to fix what was done to me, and also what I did. That's a lot of fixing. Who does both?
2g Jesus. He was hurt for us, died for our sin, and rose. |
f A counselor, for the first part. | She's good. She said she can't do the second part.
d You just learn to live with it. | I know how to do that. I was asking about something else.

# family names|breaking the chain|a new family
= I worry I'll do it, too. Whatever's wrong with my family, I've got the same nose, so I've probably got that. Do you think God looks at families like that?
2g He looks at you. He made you, and he loves you. |
d It's all in the genes! | That's what I'm afraid of.
f Just decide to be different. | My dad decided that. He told me so.
= I'd like to be looked at like just me. But "just me" isn't so great, either. I've already said some things in that voice. You know? Their voice. It came out of me.
2g It's in all of us, way back. It's sin. It cuts us off. |
d That's normal. We all turn into our parents. | You say that like it's cute.
p You've got to break the cycle. | How? You say it like there's a lever.
= Way back. So it's older than my family. That's a relief, and it's awful. How do you get out of a family like that? The whole human one?
2g Jesus joined it. He died for it, rose, and brings us in his. |
f Work hard, and move away. | I did move away. It came with me.
d You don't. You laugh about it. | We do laugh. It's a lot of laughing.

# praying again|the unanswered one|what you'd say
= If I talked to him again, I don't think I'd be polite. Do you think he only wants the nice ones? The nice prayers?
2g No. He loves you. He'd want the real one. |
d I'd keep it nice, just in case. | In case of what? He gets worse?
f There's a good list of prayers online. | I don't want a list. I want him to say something.
= The real one's pretty bad. It starts with "How could you?" And then, I don't know, it sort of turns around, and it's about me. I've walked by people who needed me, too.
2g We all have. That's sin. It's why he feels so far away. |
d Don't blame yourself! | I'm not. I'm just noticing.
a At least you see it now. | You sound like my aunt.
= So he's far, and it's not just that he left. I always thought he left. If it was us, does he even want to come back?
2g He came back for you. Jesus died for us and rose. |
d I'm sure he does. | You're sure? You don't look sure.
p He's waiting on you. | I waited on him. In a hallway. Ask him how that went.

# somebody strong|holding it all|being held
= I hold everything together. If I put it down, somebody gets hurt. Who does God think is going to hold it, if I don't?
2g Him. He loves you, and he loves them more than you do. |
d You're so strong! | I know. Everybody claps, and nobody grabs an end.
f Ask your family for help. | I'm who they ask.
= More than I do? He'd better. I don't let anybody else touch it. I wouldn't let God, either. I'd say, "No, you'll do it wrong."
2g We all take his place like that. It's sin. It shuts him out. |
d That's just called being responsible. | It's got a good name. It's still killing me.
p You're not in control, you know. | Don't say that to somebody holding this much.
= I've got his job. That's what you're saying. And I'm bad at it. And I'm so tired. What if I gave it back, and he's mad I took it?
2g He isn't. Jesus paid for that. He died for us and rose. |
f Give back a little at a time. | I'd keep the good parts.
d He'd probably understand. | "Probably" is a scary word at three in the morning.

# the grave|saying goodbye|seeing somebody again
= I'll just say it. I think about {k}, and I want to know if it ever gets put right. Not better. Right. Does it?
2g I believe it does. God loves us too much to leave it. |
d You learn to live with it. | That's "better." I said "right."
a It all balances out in the end. | It doesn't, though. I've done the math.
= I want that so much. But if he puts everything right, he's got to get to me sooner or later. I'm part of what's wrong with some people's stories.
2g So am I. That's sin. None of us are on the right side. |
d You? No way. | You've known me for nine minutes.
p Then you should go fix that. | I would. Some of it's not around to fix.
= So we need it put right, and we need to not get wiped out while he does it. That's a tricky one. Has anybody told him?
2g It's why Jesus came. He died in our place, and he rose. |
d Ha! Good one! | I wasn't joking.
f We've all got to do our part. | My part's what's wrong with it.

# trust|people who say "God"|a different God
= People have said God's name at me my whole life, right before they did something lousy. How's yours not the same one?
2g He isn't like them. He loves you. He never used you. |
d People are just messed up. | Yes. I know. I've met them.
a You're judging God by bad people. | I'm judging the people who said they knew him.
= Never used me. That got me a little. But I'm not going to pretend I'm better than them. I've used people. I got good at it. I learned from experts.
2g Thank you for saying that. It's sin. It's in me, too. |
d You were just surviving. | That's what I tell myself. It works, mostly.
p You need to forgive them, then. | We were almost having a nice talk.
= You, too? You're supposed to be the one with the answers. So it's them, and it's me, and it's you. What kind of God goes near any of that?
2g One who'd die for it. Jesus did, and he's alive. |
d A patient one! | Patient's not enough. Somebody did things.
f You've got to find the right church. | I'm not talking about a building.

# questions kids ask|being a kid about it|a real answer
= When I was little, I asked, "Does God know my address?" And everybody laughed. I still kind of want to know.
2g He does. He made you, and he loves you. No joke. |
d Ha! That's so cute! | See? Everybody laughed.
a He knows everything. | I didn't ask what he knows. I asked if he knows where I live.
= Okay. Thanks for not laughing. If he's got my address, then he knows we don't talk. I moved a couple times. I never sent him the new one.
2g That's all of us. We left him. It's what sin is. |
d Ha, I'm sure he found it. | You think? He hasn't been by.
f Send him a prayer! | With my new address on it?
= I left, and then I was sad he didn't visit. I was a dumb kid. I'm still doing it. Would he come over now? The place is a mess.
2g He came. Jesus died for the mess, and he rose. |
f Clean up first! | It'd take years.
d Everybody's place is a mess. | It's not about the place.

@B
# wanting more|being full|the thing you were made for
= Do you ever think we're supposed to want something bigger than this? I don't mean a bigger truck. I don't know what I mean.
2g I do. I think God made you for himself. He loves you. |
d A bigger truck would be nice. | It would, though. For a week.
f You should travel! | I went to Spain. I was still there when I got there.
= For himself? Huh. I've never thought about God wanting something. I don't really think about him at all. I don't hate him. I just forget he's there.
2g That's the thing. We all leave him out. That's sin. |
d Most people don't, really. | So it's fine if it's a lot of us?
p You'll wish you had when it's too late. | That went dark fast.
= That's it? That's sin? I thought it was robbing a bank. I leave him out every day. I did it this morning. What's he do about somebody like that?
2g He came looking. Jesus died for you, and he's alive. |
d Nothing. He's pretty easygoing. | So it doesn't matter, then. You sort of had me.
f Put him on your calendar! | "Ten o'clock: God."

# the good life|saying thank you|who to thank
= I've got it good, and I know it. It feels like somebody left a big present on my porch, and there's no card. Who do you thank?
2g God. He made all of it, and he loves you. |
d Your parents! | I did. They said, "Don't thank us, we got lucky."
f Keep a gratitude journal. | I'd just write "tacos" every day.
= If it was him, that's a little embarrassing. I've had the present for years. I've been playing with it on the porch and not one word.
2g We all do that. We take the gift and leave him. It's sin. |
d He won't mind! | I'd mind. I'd mind so much.
p That's pretty selfish, you know. | Yeah. I sort of just said that.
= Now I feel bad about the porch. I'm not a bad guy. Or whatever. I'm just rude, I guess. For a whole life. What do you do about that? Send a card?
2g He already forgave it at the cross. Jesus died and rose. |
f Say thank you more often. | "Thanks for everything, sorry about the nineteen years"?
d Better late than never! | That's what it says on the card.

# being fine|under the fine|needing somebody
= I don't really need God, though. I'm not trying to be rude. I'm fine. What would I even need him for?
2g Maybe he's not a tool. He made you, and he loves you. |
d If you're fine, you're fine. | Okay. That was easy.
p You'll need him one day. Trust me. | That sounds like a threat from a dentist.
= Not a tool. I like that. I do that with people, too. I call when I need a ride. I guess I'd do that to God. I kind of do.
2g I've done that. It's sin, and it's put us far from him. |
d Everybody likes a ride! | I'm trying to have a moment here.
a He's the one who gives you breath, you know. | Okay, now I'm thinking about breathing.
= So I'm not fine. I'm just comfortable. Those are two different things, aren't they? That's really annoying. How far off am I?
2g Too far to walk. So Jesus came. He died for you and rose. |
f Not far! Just turn it around. | I don't know which way I'm facing.
d Comfortable's not so bad. | It isn't! That's what's wrong with it!

# distraction|the noise|turning it off
= I've usually got something playing. I'm scared of when it's off. What do you hear when it's quiet?
2g Sometimes I remember that God made me, and he loves me. |
d The fridge, mostly. | Mine's got a hum, too.
f White noise. There's an app. | That's just quiet that's plugged in.
= I hear, "You should be doing something with your life." In my own voice. Then I turn on a video of a guy fixing a clock. I know I'm hiding. I just don't know who from.
2g From God, maybe. We all hide. That's what sin does. |
d Those clock videos are great, though. | They are. He's so gentle with the clock.
p You're wasting your life, then. | That's what the voice says!
= That's a weird feeling. Like when you're a kid behind the curtain and your feet are showing. He could see me the whole time?
2g Yes. And he came anyway. Jesus died for you, and he rose. |
d Ha! He's not that nosy. | Isn't he? Isn't that sort of the point of him?
f Come out when you're ready. | I've been "almost ready" for a while.

# later|putting it off|today
= I figure I'll do God when I'm old. I'll have a porch, I'll have time. Is that bad? Why'd you do it when you're young?
2g I found out he loves me. I didn't want to wait on that. |
d That's a good plan, honestly. | Is it? You're the first one to say so.
p You might not get old. | Oh, good. I was having a nice day.
= I always thought of it as giving something up. Like flossing. You make it sound like I'm the one missing out. I guess I've been telling him "later" for years.
2g We all do. "Later" is just "no" with manners. It's sin. |
d You've got loads of time! | People do keep telling me that.
f Start small. Five minutes a day. | See? Flossing.
= "No" with manners. I'm going to be mad about that all day. I've been very polite to him. So what did he do, sit and wait?
2g No, he came. Jesus died for our "no," and he's alive. |
d Yep. He's really patient. | I'd hoped you'd say something better than that.
p He won't wait forever. | There's the flossing again.

# winning|getting everything|losing yourself
= If I got everything on my list, I think I'd just write another list. Is there anything that's just, like, enough?
2g God is. He made you to know him. He loves you. |
d A nap. | That's top five. You're not wrong.
f Shorter lists! | I tried a sticky note. I wrote on the back.
= I don't think he's ever been on the list. Not once. I've had "waffle maker" on there. That's bad, isn't it? That's him under a waffle maker.
2g We put everything above him. It's sin. It breaks us off. |
d Waffles are pretty good, though. | You're so easy to talk to, and you're no help.
a That's called idolatry. | It's called a waffle maker.
= So I swapped him for a waffle maker, and I'm not even full. That'd be funny if it wasn't me. Would he take me back after that?
2g He would. Jesus died so you could come back. He rose! |
f Sure, if you get rid of the waffle maker. | I can't tell if you're joking.
d He'd laugh about it. | I hope so. I don't think that's all he'd do.

# good people|the real test|the one good person
= My thinking's always been, be nice, don't kill anybody, you'll be fine. If there's a God, he'd be okay with that. Wouldn't he?
2g I think he wants more than okay. He loves you. |
d Sounds good to me! | Really? I thought you were selling something.
a That's not what the Bible says. | I figured. What does it say, then? You just stopped.
= More than okay. Like how? I don't love God. I'm nice to him, like you're nice to a neighbor. I wave. Is that what you mean?
2g Yes. We wave at the one who made us. That's what sin is. |
d Waving's good! | It's a pretty small wave, though.
p That won't get you into heaven. | See, I had a feeling that was coming.
= I thought sin was the big stuff. If it's the wave, I'm in so much trouble. I've got nothing but the wave. What would make up for that?
2g Nothing we do. Jesus did it. He died for us, and he rose. |
f Wave bigger! | You're enjoying this.
d Being sorry about it, maybe. | I'm a little sorry. Is a little enough?

# who's driving|being in charge|handing over the keys
= I like running my own life, though. I'm pretty good at it. If I let God in, isn't he just going to tell me what to do?
2g He might. But he made you, and he loves you. |
d Nah, you can still do what you want. | Then what's the point of him?
p Well, yeah. He's God. You're not. | That's a tough sell.
= My mom loves me, and she still reorganized my whole room. I don't like people touching my stuff. Even good people. I guess that's my whole problem with God.
2g Mine, too. We want to be in charge. The Bible calls it sin. |
d I hate it when people do that. | Thank you! It took me a week to find my socks!
a It's not your stuff. It's his. | I'd like to see a receipt.
= That's really it, though. I want to be in charge, and I'm not even doing a good job. There's stuff all over the road. What does he do, just take the wheel?
2g He died for the wreck we made. Jesus did, and he rose. |
f You have to hand it to him. | I'm holding on pretty tight.
d Like the song! | I knew you were going to say that.

# somebody else's faith|watching a believer|having it yourself
= I know one person who really believes it. I mean really. And I don't get it, and I also can't stop looking. What've they got?
2g I think they know God loves them. He loves you, too. |
d Some people are just like that. | I don't think they are. They used to be a mess.
f You should ask them! | I'd have to admit I've been looking.
= I'd feel like a fake, though. They're good at it. I've spent my whole life not caring. You can't walk in off the street and care.
2g None of us came in caring. We turned away. It's sin. |
d Fake it till you make it! | I just said I'd feel like a fake.
p You'd better start caring. | That's not how caring works.
= Even them? Huh. Then how'd they get from there to here? Because they're different. I knew them before. Something happened.
2g Someone did. Jesus died for them, and you, and he's alive. |
d They grew up, probably. | It was over a summer.
f They worked on themselves. | I've worked on myself. I don't look like that.

# the end of the day|the last page|what lasts
= Here's a weird one. I helped clean out an old guy's garage. He'd saved everything. And nobody wanted any of it. What's going to be left of mine?
2g You will. God made you to last, and he loves you. |
d You can't take it with you! | We took it to the dump. Three trips.
f Leave a good legacy. | He had a legacy. It was all in jars.
= I haven't done anything about that. The part that lasts. I've been working on the garage. I didn't even know there was another part.
2g We all pick the garage over God. It's sin. It costs us him. |
d You're young! Enjoy the garage! | I sort of want you to take this seriously.
a Store up treasures in heaven. | Is that like the jars?
= It costs us him. And I'd have traded it for jars. I don't want to be ninety and find that out. Can you trade back?
2g Yes. Jesus paid for it. He died for us, and he's alive. |
f Yes! Go do some good things. | So, better jars.
d I wouldn't think about it so much. | You weren't at the dump.

@H
# his voice|the rules|the person behind them
= I know the stories. I could tell you Noah right now, with the voices. But it was always about somebody else. Is it supposed to be about me?
2g It is. God made you, and he loves you. You, by name. |
d They're just stories with good morals. | That's what I decided, too. It's kind of flat, though.
f Read them again! They're great! | I know how they end. The boat's fine.
= By name. Nobody ever told me that part, or they did, and I was coloring. If it's about me, then I've been ignoring him with a crayon in my hand for years.
2g Ha. Me, too. We all turned away. That's the sin part. |
d You were just a kid. | I'm not one now, and I've still got the crayon.
a They must have taught you wrong. | They were nice people. I wasn't listening.
= I knew there was a sin part. I thought it was about lying to your mom. So I turned away from him. From him. That feels a lot worse than a rule.
2g It is. And Jesus came for you. He died, and he rose. |
f Start going again, and you'll feel better. | I'm not trying to feel better. I'm trying to get this.
d Don't feel bad! It's all covered! | By what? You skipped the good part.

# growing up in it|borrowed faith|your own
= I think it was my family's thing, and I was standing next to it. Can you be next to God your whole life and not know him?
2g Yes. I was. But he loves you, and he wants you to know him. |
d Being close counts! | In horseshoes. I don't think it counts here.
p Yes, and lots of people go to hell that way. | Wow. You don't warm up at all, do you?
= That's scary, and it kind of explains everything. I know a lot about him. I know his birthday. I've never told him one real thing.
2g That's how sin works. It keeps us polite and far away. |
d I bet you know more than you think. | I know all the facts! That's what I'm telling you!
f Tell him one tonight. | You make it sound like brushing my teeth.
= Polite and far away. That's me. That's a photo of me. I thought I was fine because I wasn't mad at him. How do you get close, then?
2g Jesus brings you. He died for our sin, and he's alive. |
f Get involved! Join a group! | I've been in groups since I was four.
d You just feel it one day. | I've been waiting to. It's been a while.

# going back|being gone too long|the father running
= I'd feel so dumb going back. It's been years. I'd walk in, and he'd be like, "Oh, look who it is." Wouldn't you?
2g I'd worry about that. But he loves you. He's missed you. |
d God doesn't hold grudges. | Everybody I know does.
f Just slip in the back. | And slip right back out. I know me.
= Missed me? I wasn't lost. I knew right where he was. I just had stuff to do. That's worse, isn't it? It wasn't an accident.
2g It's what we all did. We left on purpose. It's sin. |
d Everybody takes a break in college. | It didn't feel like a break. It felt like leaving.
a At least you know you were wrong. | Yep. Got that part.
= On purpose. That's hard to hear, and it's true. So I'd be coming home, and he'd know I picked everything else first. What would he even say to me?
2g He'd run to you. Jesus died to bring you home, and rose. |
p "It's about time." | That's exactly what I'm scared of.
d He'd say, "Hey, long time!" | That's what I'd say to a dentist.

# the feeling|chasing it|him, not the feeling
= I used to feel something. In my chest. And then I didn't, and I figured he'd left. Did you ever have it stop?
2g Yes. But he didn't stop loving me, and he hasn't with you. |
d Feelings are overrated. | It was the only one I had.
f Play some worship music. That helps! | I know all the words. I sing them, and I think about lunch.
= So he can be there when I don't feel it? Nobody said that. I thought it was my fault. Some of it was my fault, though. I did some stuff I knew he'd hate.
2g That's honest. It's sin, and it does come between us. |
d God doesn't care about that stuff. | He'd better. I do.
p There's your problem. | I know. I said it so you wouldn't have to.
= So it wasn't all in my head. There was something in the way, and it was me. Can you get that feeling back, or is it a one-time thing?
2g You get him. Jesus died to clear the way, and he's alive. |
f Go on another retreat. | I've got the T-shirts from four of them.
d It comes and goes! | That's not very comforting for the "goes."

# keeping the rules|the list in your head|the reason for them
= I had a list. Don't drink, don't swear, sit up straight. I did it for years, and one day I just got tired. Is that what God's like? A list?
2g No. He's a Father who made you, and he loves you. |
d Pretty much. But it's a good list! | Okay. That's what I thought. Thanks.
a The rules are there for a reason. | Everybody says that. Nobody says the reason.
= I'd have liked to hear that at twelve. But if it's love, then I didn't just break some rules. I broke somebody's heart. Is that how it works?
2g That's just how it works. That's what sin is. |
d Oh, I wouldn't say that. | I'd rather you did. The rules part didn't bother me.
p You need to get back to the rules. | I did them for eleven years. I'm telling you, it wasn't that.
= That hits me different. You can't pay a fine for that. I don't even know how I'd say sorry. What did he do when I left?
2g He came after you. Jesus died for you, and he rose. |
f He waits for you to start over. | With the list?
d He's got a lot of other people. | Huh. So he didn't notice.

# counting as a Christian|the box on the form|being born into it
= When there's a form, I check "Christian." I don't even think about it. My hand just does it. What are you supposed to do to be one?
2g It starts with him. God made you, and he loves you. |
d If you check it, you're one! | That's a great deal. It can't be that good.
a You have to be born again. | I've heard that. I don't know what it means. I don't think you do, either.
= Okay, so he starts it. That's not how I had it. I thought you get born, and your grandma's one, so you're one. What did I miss?
2g That we've all sinned. Nobody's born close to him. |
d Not much! You're good! | You're the second person to tell me I'm good. I don't feel good.
p Everything, it sounds like. | Well. Okay. I'll take my form back.
= Not even my grandma? She'd say so, too, actually. She'd say, "Oh, honey, especially me." So how did she get close, if she wasn't born there?
2g Jesus. She trusts that he died for her and rose. You can. |
f She went to church a lot. | She'd laugh at you for that. She really would.
d Grandmas get a pass. | She'd like you. She'd tell you you're wrong.

# God being far|old photographs|him being near
= When I was a kid, I thought God lived in the building. We'd drive by, and I'd wave. I don't know where he lives now. Do you?
2g Closer than that. He made you, and he loves you right here. |
d In your heart! | You got that off a bumper sticker.
a He's everywhere. You should know that. | I know it. I don't know what it means.
= Right here? I'd have cleaned up. No, really. There's stuff going on right here that I wouldn't want him seeing. I liked it better when he lived in the building.
2g Most of us do. It's easier to sin with him over there. |
d He's seen it all before. | You make him sound like a night nurse.
f You could clean it up now. | I've got a real mess and a small broom.
= That's what I did. I kept him in the building. I've got the key, and I never let him out. I can't believe I'm saying this. How do you let him out?
2g He's out. Jesus died for our sin, and the grave's empty. |
f Invite him in. | In where? He's in the building, or he's in here?
d He never needed a key. | I know. It was a picture. I was picturing it.

# being a disappointment|what he's thinking|the look on his face
= I think God's just a little let down by me. He's not mad. He's like my coach. He just sighs. Do you ever get the sigh?
2g I used to think so. But he loves you. No sigh. |
d Oh, everybody lets him down. | So it's a really big sigh.
f Do something to make him proud! | That's what I did for Coach. I still got the sigh.
= No sigh? But I've earned it. I've said, "This time I mean it," so many times. I didn't mean it, or I did, and it didn't take.
2g It never takes by trying. Sin's got us all, and we can't. |
d Practice makes perfect. | It doesn't, though. I've practiced this one a lot.
p You have to really mean it. | I did! I was crying! In a gym!
= We can't. Well, that would've been good to know at the gym. So all that trying, and I was never going to get there. Then how does anybody?
2g Jesus got there for us. He died for our sin, and he rose. |
d Some people are just better at it. | I knew it. I knew they were.
f Don't give up! Keep trying! | You just said we can't!

# asking the question|having doubts|the scars
= Can you believe it and also not believe it? In the same afternoon? I don't tell people at home that. They'd make a casserole.
2g Yes. God loves you in the middle of it. |
d You've just got to pick one. | I pick one every hour.
a Doubt comes from the devil. | See, that's what the casserole says.
= Then why do I feel so guilty about it? I think it's more than doubt. I think some days I just don't want him around, and I call it doubt. It sounds smarter.
2g Wow. I do that, too. It's sin. It pulls us from him. |
d You're too hard on yourself. | I'm finally being just hard enough.
f Read up on it. There are good books. | I've read them. I underlined them.
= Yeah. That's the word. I've got some honest questions, and I've also got a big "leave me alone." And he hears both. What does he do with somebody like that?
2g He shows you his hands. Jesus died for you, and he rose. |
d Waits for you to grow out of it. | Do people? My uncle's sixty.
p He'll only put up with it for so long. | Then I should hurry up and pretend, I guess.

# the thing you forgot|remembering|the bread
= I miss it. I didn't know I missed it till you asked. I don't think it's the singing I miss. What do you think it is?
2g Maybe it's him. He made you, and he loves you. |
d The snacks. It's always the snacks. | They were good snacks. It's not the snacks.
f You can get it back! Come on Thursday! | You move fast.
= Him. I never thought you could miss God. I thought you could only skip him. If I miss him, why did I stay away this long?
2g I think it's sin. We want him, and we run from him. |
d Life gets busy. | It does. I had time for a whole show about cakes, though.
p You had better things to do, I guess. | Wow. I guess I did.
= Both at once. That's it. That's just what it feels like. I'm standing here with my shoes on, and I can't go in and I can't leave. What gets you through the door?
2g Jesus is the door. He died for us, and he's alive. Come in. |
f You just walk through it. | I've been trying to for years. My legs don't work.
d Somebody inviting you, usually. | You're close. I think it's more than that.

@W
# starting|what they'd ask|the good part
= I don't want to do it like a speech. I want to do it like me. If it's just the two of us, what would I even say first?
2g "God made you, and he loves you. I should've told you." |
f Tell them about our meeting. | I want to tell them about him. Then the meeting.
d Whatever feels right! | "Yep" feels right. That's how I got here.
= That's short. I could say it before I lost my nerve. And they'd look at me and go, "Okay. If he loves me, why don't I feel it?"
2g "I didn't, either. We've all left him. That's sin." |
a "You need more faith." | They haven't got any yet. That's a mean thing to need more of.
d "You will!" | I can't promise that. They'd know I made it up.
= "We." That's good. I'd be in it with them. I'd be standing there with my heart going, and I'd have to get to the good part before somebody walked in.
2g "So Jesus came. He died for us, and he's alive." |
d "Anyway, that's what I think." | I do that! I always say "anyway"!
f "Here, I wrote it down for you." | In my handwriting? They'd need a pharmacist.

# practicing|the hard middle|the end of it
= Can you be them for a second? I'll be me. You're sitting there. You've got a sandwich. Okay. I'm coming over. What's my line?
2g "Can I tell you something? God loves you. He made you." |
d "Nice sandwich!" | I'd get stuck there. I'd talk about the sandwich for an hour.
p "Do you know where you're going when you die?" | You'd choke on the sandwich.
= Okay. You're chewing. You look kind of interested. You say, "I'm not really a God person." What do I do with that?
2g "Me, either. I ran from him. The Bible calls it sin." |
d "Oh, okay! Never mind!" | That's my best one. I'm so fast at that one.
a "Everybody's a God person. Romans 1." | You'd put down the sandwich, and not in a good way.
= Ha! "Me, either." They'd laugh. Then they'd say, "So what happened?" They would. They'd really ask. And I'd have to have the end.
2g "Jesus came after me. He died for me and got up again." |
f "I started going to church." | That's what I did. It's not what happened.
d "Long story!" | It's not, though! It's a really short story!

# getting it wrong|the part you skip|saying his name
= What if I get it wrong, though? What if I'm their one shot, and I mix up the order or something? What's the very first thing they need to know?
2g That God loves them. He made them. Start right there. |
a You'd better get it right, then. | Oh, good. I feel much worse.
d There's no wrong way! | There's got to be a wrong way. I've done most of them.
= Okay. Loves you. Made you. I can do that in an elevator. I always skip the next part. I go from "he loves you" right to "so, yeah." What am I skipping?
2g Sin. We walked away from him, and it cut us off. |
d Nothing! That's the main thing! | Then why'd Jesus have to come? I'm skipping something.
f You could give them a verse there. | I'd still have to say what it means.
= Because it's awkward! It feels like I'm insulting them. But if I say it about me first, I guess I'm just telling the truth. And then I can't leave them there. What gets them out?
2g Jesus. He died for that sin, and he rose. Say his name. |
d Doing better, one day at a time. | That's how I'd say it if I got nervous. It isn't true, though.
p They've got to repent. | Of course. But to who? I've got to tell them who.

# the listening part|what they carry|somebody who comes
= I think I talk when I'm nervous. I'd run right over them. If I listened first, I mean really listened, what would I be listening for?
2g What hurts. Then, "God sees that, and he loves you." |
d A good place to jump in! | Like jump rope? I'm bad at jump rope.
f Whether they're open or not. | I don't think people come with a sign.
= That'd get them. They've got a lot going on. They'd say, "If he sees it, he knows I made half of it myself." They're honest like that.
2g "So did I. We've all turned from him. It's sin." |
d "Don't say that! You're great!" | That's what everybody tells them. That's why they stopped talking.
a "Well, sin has consequences." | I'd like them to still speak to me.
= I'd be sitting there in it with them, then. Not up on something. I like that so much better. And when it gets quiet, what do I put in the quiet?
2g "Jesus came for that half, too. He died, and he rose." |
d "It'll be okay." | I've said that. I didn't know if it would be.
f "You should come on Thursday." | That's a good second thing. It's a bad first thing.

# telling your own story|before and after|who did it
= Somebody told me to just tell my story. I don't think I've got one. I grew up nice. Nobody rescued me from a gang. Where does it even start?
2g It starts with him. He made you, and loved you first. |
d Make it a little more exciting. | I'd have to invent the gang.
f Read somebody else's for ideas. | It's supposed to be mine!
= Huh. So it's his story, and I'm in it. Okay. Then the next bit's me being nice. I was so nice. And I didn't care about him at all. Do I say that?
2g Yes! That's sin, too. Nice people walk away from God. |
d I'd leave that out. | That's the only true part so far.
a You weren't that nice, I bet. | I ironed my jeans. I was very nice.
= That's my before, then. Nice, and a long way off. I never saw it like that. That's kind of a good story. So what's the middle? What's the part that changed it?
2g Jesus. He died for the nice ones, too, and he's alive. |
d You got more serious about it. | I did. After. Something got to me first.
f You made a decision! | I did, but I decided about somebody.

# when they say no|doing it scared|leaving it with God
= They might say no. They might say, "Please don't ever do that again." And I'd still see them every day. Is it worth it?
2g I think so. God loves them more than you do. Tell them that. |
d They won't say no! | You don't know them. They say no to dessert.
p Are you ashamed of him? | No. I'm scared. It's a different thing. It feels the same in your stomach.
= More than I do? That helps. It isn't all on me, then. So say they don't say no. Say they put down their fork and say, "Loves me? He doesn't know me." Then what?
2g "He does. All of it. Even the sin that cuts us off." |
d "Sure he does!" | They'd pick the fork back up.
a "The Bible says he does." | They'd say, "Who asked it?"
= They'd go white. They've got something. I don't know what it is, but I've seen it go by. I wouldn't want to leave them sitting there with it. What comes next?
2g "Jesus died for it. He rose. You don't have to keep it." |
f "Want to talk to our staff guy?" | They'd want me. I'm the one with the other fork.
d "Everybody's got something." | That's a door closing. I've heard that door.

# words you don't need|saying it plain|not saying "saved"
= All my words are church words. I say "blessed" about parking. If I couldn't use any of them, how would I say it?
2g "God made you, and he loves you." No church words in it. |
d Just say it how you'd say it at home. | At home I'd say "covenant." I've said it at breakfast.
f There's a list of words to avoid. | Is "covenant" on it?
= Okay. That's clean. Now do "sin." That one's a real church word. They hear "sin," and they think of chocolate cake. What do I say instead?
2g "We all went our own way and left him." Then say sin. |
d Say "mistakes." | I leave my umbrella places. That's a mistake.
a Say sin. It's in the Bible. | I will. I just want them to know what I mean.
= "Left him." I felt that. I didn't even need the cake. Last one. "Atonement." Don't laugh. How do you say the biggest thing in the world in regular words?
2g "Jesus died for us, so we can come back. He's alive." |
d "He was a really good example." | That isn't smaller words. It's a smaller Jesus.
f You could draw them a picture. | You haven't seen my lamb.

# asking a question|waiting for them|the open door
= What if I just asked them something? I like questions. I don't like speeches. What's a good question that gets me there?
2g "What do you think God thinks of you?" He loves them. |
a "Do you know you're a sinner?" | That's a question the way a slap's a high five.
d "How's your day?" | I've asked them that two hundred times.
= Oh, that's good. I'd want to know the answer. I bet they'd say, "Disappointed." Everybody does. And they'd be sort of right and sort of not. How do I say that?
2g "He loves you. And we've left him. Both are true." |
d "No, he's not! He's happy with you!" | They'd be nice about it. They wouldn't believe me.
p "Well, are you living for him?" | They'd go find another table.
= Both. And then I wait. I hate waiting. I count in my head. I'd get to about four. And they'd say, "So which one wins?"
2g "Love. Jesus died for our sin, and he rose." |
d "It depends on you!" | Oh, that's a terrible thing to tell a person.
f "Come and find out on Thursday!" | Like a TV show? I'd be so mad.`;
const TALK_FOUND=`@found
> Hey, I'm {me}. What's that book you've got there?
! I read a psalm with Priya. Out loud. In the laundry room. Over the dryers.
= Oh! It's a Bible. I put it inside a chemistry book. I don't know why I told you. I guess you've got one of those faces.
2 What makes you hide it? | I don't want to be the Bible person. I want to be a person, and also that.
1 I've turned mine face down before. | Oh, good. I thought I was the only one.
a You shouldn't be ashamed of it. | I'm not! I'm just shy about it!
= The girl who does laundry when I do, Priya, she saw it once. She said, "Is it any good?" And I said, "It's okay." It's okay! The Bible! I said it's okay!
2 What do you wish you'd said? | "It's why I got out of bed today." That's the truth. I went with "okay."
1 I'd have said something like that. | We should start a club for it.
d At least she asked! | She did ask. That's what keeps me up.
= She'll be there on Wednesday. Same dryer. If she asks again, I want to be ready. How do I start, so I don't sound like a commercial?
2g "It says God made you, and he loves you. It's really good." |
f Bring her a Bible with a bow on it. | That's a commercial.
d You'll think of something! | I'll think of "okay." We've been over this.
= I can say that. I can say that over a dryer. And then she'd say, "Why would I need a book to tell me that?" She's quick.
2g "Because we've all walked away from him. I did, too." |
a Tell her the Bible's the word of God. | She'd fold her towel and go.
d Say, "Just read it, you'll see." | It's really long, though.
= She'd stop folding for that. I know she would. She's had a hard year. Then I'd have to tell her how it ends, and I always cry at this part.
2g Cry. "Jesus died to get us back, and he's alive." |
f Practice until you don't cry. | I've been practicing since I was nine.
d You could stop there for that week. | And leave her there with the towels?

@found
> Hi, I'm {me}. Do you know a good place to be quiet around here?
! I asked the guys on my team if I could pray before the game. Two of them took their hats off.
= There's a bench behind the chapel. I go there to pray. I'm not weird. I mean, I might be. I play club soccer, too.
2 What do you pray about there? | My team, mostly. I go down the roster. It takes the whole bench.
1 I like a good bench. | It's a really good one. It's got a bird.
d You should get out more. | I play club soccer! I just said that!
= None of them know. We've been to nine games. They think I go to the library. I pray for a guy's knee, and then I hand him some ice, and I never say it.
2 What would happen if you said it? | They might laugh. Or they might want it, and then I'd have to know what to do. That one's scarier.
1 I've handed people ice, too. | It's good ice. It's not enough, though, is it?
p If you don't tell them, who will? | I know. I think about that on the bench.
= There's this one guy, Mateo. He asked me on the bus, "Why are you always so calm?" I'm not calm. I'm just prayed out. If he asks again, what's the first thing I say?
2g "God loves me, Mateo. He made you, and he loves you, too." |
d Tell him it's yoga. | I can't even touch my toes.
f Tell him to come to church with you. | He asked me a question. I'd like to answer it.
= He'd go quiet at that. He would. His dad's not around. And he'd say, "Man, you don't know the stuff I've done." I can hear him say it.
2g "I've done stuff, too. It's sin, and it cuts us off." |
d "Nobody's perfect, man!" | That's what everybody on the bus says to him.
a "God knows. You can't hide from him." | On a bus? He'd get off the bus.
= Yeah. I'd tell him mine. I've got some. He's never heard that from me, he thinks I'm the calm one. And then he's looking at me, and the bus is almost there. What's the last thing?
2g "Jesus died for it. All of it. And he rose again." |
f "We'll talk more later." | We've got about two stops. I don't want to say "later."
d "Good game, though." | Oh, no. That's what I'd really say.

@found
> Hey, I'm {me}. How'd your summer go?
! I told Dana I was a Christian. She said, "I know. I was waiting for you to say it."
= Good! I worked at a camp. I prayed with kids every night. I was on fire, honestly. Then I came back here, and I haven't said the word "Jesus" out loud since.
2 What's different here? | At camp, it's normal. Here I feel like I'd be breaking a window.
1 It's easier when everybody's doing it. | So much easier. We had a bell for it.
p You can't just turn it off, you know. | I didn't mean to. I looked down, and it was off.
= I live with three people. They're great. We talk about everything. Dana told me about her parents splitting up, at two in the morning, and I made her toast. I could have said something. I made toast.
2 What did you want to say? | That I know somebody who doesn't leave. It was right there. I put jam on it.
1 Toast is a pretty good start. | It was good toast. I just wanted to give her more than that.
a That was your chance, and you missed it. | I know. I know it was. I can't look at the toaster.
= She's still up at two, most nights. I'm going to get another chance, I think. I don't want to give a talk. She's in pajamas. What do I say, in pajamas?
2g "Dana, God sees you. He made you, and he loves you." |
f Ask her to come to our Thursday meeting. | It's two in the morning.
d Just be there for her. | I've been there. I've been there since August.
= She'd say, "Then why's everything like this?" That's how she talks. She wants the real thing. I can't tell her it's all fine.
2g "It's broken. We all left him. That's sin, and I did it." |
d "It'll all work out." | She threw a sock at the last person who said that.
f "Pray about it." | She doesn't know how. She'd just look at me.
= I'd be telling her I'm broken, too. I've never told her that. I think she thinks I've got it all worked out, because of the toast. And then how do I finish it?
2g "Jesus came for us. He died for it, and he's alive." |
d "Anyway, want more toast?" | You're making fun of me. I deserve that.
p "You need to accept him tonight." | She's in pajamas!

@found
> Hi, I'm {me}. Can I ask you a big question? What do you live for?
! I wrote my grandpa and told him about you. He wrote back in all capital letters.
= Jesus. Sorry. That came out really fast. I never get asked that. I've been waiting for somebody to ask me that for two years.
2 Two years! Where have you been? | Third row, on the left, in every class I've got. Nobody asks.
1 Best answer I've had all day. | It's the only one I've got!
d Oh, cool, me, too. | You say that like I said "pizza."
= My grandpa came to Christ because a guy sat next to him at a bus station. A stranger. The guy missed his bus. And that's why there's a me who knows Jesus. A bus.
2 Do you ever think about that guy? | All the time. He never knew. He just thought he'd missed his bus.
1 I got told by somebody, too. | So you've got a bus guy! Everybody's got a bus guy!
d God would've found another way. | Maybe. He used that one, though.
= So I'm sitting there in the third row, and I think, I'm somebody's bus guy, and I'm looking at my notes. If I just turned to the person next to me, how would I start it?
2g "Can I tell you something? God made you, and he loves you." |
f Leave a tract on their desk. | He didn't leave my grandpa a pamphlet. He missed his bus.
d Wait for a sign. | I think you might be the sign.
= Okay. And they'd take out one earbud. That's good. One's good. And they'd say, "Sure. I'm a pretty good person." Everybody in there says that.
2g "I thought so, too. But I'd left God out. That's sin." |
a "No, you're not. Nobody is." | They'd put the earbud back.
d "I'm sure you are!" | And that'd be the end of it. That's a dead end.
= That's nice, because it's about me first. I can say that. Both earbuds, now. Class is about to start. I've got maybe one sentence. What did the bus guy say, do you think?
2g "Jesus died for you, and he rose. That's how he loves you." |
d Probably talked about the weather first. | He missed his bus! He didn't have time for weather!
f "Do you want to get coffee sometime?" | I'd like to do that, too. After my one sentence.`;
const TALK_MORE2=`@J
= So he's asking me something, isn't he? This isn't just information.
2g He is. He's asking if you'll trust him. Will you? |
d No, no. I just wanted to share it. | Oh. I could've sworn there was a question in there.
p Yes, and you need to answer. | You don't have to lean in like that.
= I keep waiting for the part where I have to do something. What do I do?
2g Trust him. You can tell him that right now. Want to? |
f Go to church, read, pray, tithe. | There it is.
d Nothing, really. Go live your life! | That can't be it.
= Nobody's ever told it to me like that. In order. I thought I knew this one.
2g Now that you do, do you want to say yes to him? |
d Well, now you can say you've heard it. | That's a funny place to stop.
a I don't know how you missed it. | Thanks.
= If I said yes to this, what would be different when I woke up tomorrow?
2g You'd be his. Forgiven, for good. Do you want that? |
f You'd have to quit some things. | I figured. Which ones?
d You'd feel amazing! | Every day? I don't believe that.
= What if I say yes, and then I mess it up by the weekend?
2g He died for the weekend, too. Do you want to trust him? |
f Then you'd need to start over. | I'm so tired of starting over.
d You won't! I believe in you! | You really shouldn't.
= That's a lot better than what I thought you were going to say.
2g It's better than I thought, too. Do you want him? |
d Ha! What did you think I'd say? | Something about dancing.
p So there's no reason to say no. | I hadn't said no.
= I want to say something smart, and I don't have anything. He did that for me?
2g For you. Do you want to tell him yes? |
d For everybody, really. | Oh. Right. For everybody.
p And what have you done for him? | Nothing. That was why I asked.
= I've got a knot in my stomach. Is that normal? Is that what this is?
2g I had it, too. Do you want to talk to him about it? |
d Probably lunch. | Yeah. Could be lunch.
p That's God telling you to say yes. | How do you know? You can't see my stomach.
= Do I have to understand all of it first? Because I've got maybe half.
2g Half's fine. Do you want to trust him with that half? |
f You should study up before you decide. | How long does that take?
d Nobody gets it all. Don't worry about it. | I wasn't worried. I was asking if I could start.
= So it's a gift. I'm bad at gifts. I always say, "Oh, you shouldn't have."
2g He wanted to. Will you take it? |
d Me, too. They're so awkward. | Yeah. Okay. Never mind, I guess.
p You can't turn down a gift from God. | Then it's not much of a gift.
= Why are you telling me this? You don't get anything out of it. Do you?
2g No. I just want you to have him. Do you want him? |
d I get to meet nice people! | Oh. That's it?
a It's my job as a Christian. | You were doing so well.
= That's either the truest thing in the world or somebody's really good at stories.
2g I think it's true. If it is, would you want him? |
a It's true. Look it up. | I wanted you to tell me.
d It's a great story either way! | It isn't, though. Not if it's not true.
= I could say yes, and nobody would even know. It'd just be me and him.
2g He'd know. Would you like to tell him? |
p You'd have to tell people, though. | Can I do one thing at a time?
d Sure! Keep it to yourself! | Okay. Huh. That feels off.
= Give me a second. I'm not being weird. I just need a second.
2g Take your time. When you're ready, do you want to trust him? |
d No worries, I've got to run anyway. | Now? You've got to run now?
p Don't wait too long. | I said a second.
= He's alive. You said that like it's nothing. Like he's down the street.
2g He's nearer than that. Do you want to talk to him? |
d You know what I mean. | I don't think I do.
a Of course he is. That's Easter. | I know Easter! I didn't know it was for Tuesdays!
= I think I'd be giving up being in charge. I don't love that part.
2g It's scary. He's good at it, though. Would you trust him? |
d You can still be mostly in charge. | Mostly? That's not what you said before.
p It was never yours to begin with. | You're not helping your guy.
= It's funny. I got up this morning, and this wasn't on my list at all.
2g It may have been on his. Do you want to say yes to him? |
d Ha! Mine, either! | I thought you did this all the time.
f You could put it on tomorrow's. | I know what happens to things on tomorrow's.
= My whole family's going to ask what got into me. What would I tell them?
2g You could tell them who. Do you want to trust him? |
f Don't tell them yet. | Is it that bad?
d Say you made a friend! | That's true. It's not all of it, though.
= So it's not about being good enough, and it's not about being too bad. What's left?
2g Just him. Do you want to trust him? |
d Being yourself! | You were so close.
f Doing your best from here on. | That's being good enough again. You went in a circle.
= I feel like I've been standing outside something for years, and you just said it's open.
2g It's open. Do you want to go in? |
d I've got more to tell you some other day. | You're going to leave me on the step?
p So quit standing there. | You could say that nicer.
= Is it the same for everybody? There's no special version for people like me?
2g It's the same. Jesus, for all of us. Do you want him? |
d Everybody finds their own way. | That's not what you've been saying at all.
f You might need a few extra steps. | I knew it.
= If it's true, it changes everything, and if it's not, it's nothing. There's no middle.
2g You see it. If it's true, do you want him? |
d You can take the good parts, though! | You just heard me say there's no middle.
a It's true, so it changes everything. | You say it like you're closing a door.
= I heard that whole thing, and I'm still here. I usually leave.
2g I'm glad you stayed. Do you want to trust him? |
d I noticed! You're a good listener. | That's all? Okay.
p That's because God's got you now. | That makes me want to leave.
= I wish I'd known this last year. I had a really bad last year.
2g He was there, too. Do you want him for this one? |
d This year will be better! | You can't promise that.
f You should've come to one of our meetings! | Last year? I didn't know you.
= So what happens if I say no? I'm not saying no. I just want to know what you'd do.
2g I'd still be your friend. But do you want to say yes? |
p You'd be separated from God forever. | You waited for me to ask, I'll give you that.
d Nothing! It's all good. | Then I don't get why you told me.
= Do people really just decide this? In the middle of a regular day?
2g I did. Do you want to? |
f It's better to do it in a church. | I haven't got a church on me.
d Some do! People are wild. | Okay. I thought you'd be more for it.

@W
= I say "saved" at home, and nobody blinks. I'd have to say it like a person here.
2g You just heard it like a person. Would you try it with me? |
d Yeah, don't say "saved." | Then what do I say?
f We've got a vocabulary sheet. | Of course you do.
= I think I could do that. I think I could do it badly, and it'd still be true.
2g That's all any of us do. Do you want to go do it with me? |
p You have to do it. It's a command. | I was about to say yes on my own.
d You'd be great! | You don't know that. That's nice, though.
= There's one person I keep thinking of. The whole time you were talking. Same face.
2g Let's pray for them, and go together. Would you? |
f Send them a link. | A link? After all that?
d Aw, that's sweet. | It's not sweet. I'm scared for them.
= What if they ask me something, and I just stand there?
2g Then you say, "I don't know, let's find out." Will you try? |
a You should know the answers by now. | That's what I'm afraid they'll say.
d They won't ask. People don't. | Then what am I practicing for?
= Can I tell you something? I'd stopped. I hadn't told anybody I'd stopped.
2g I'm glad you told me. Do you want to start again, with us? |
p You need to get right with God first. | I know. I thought that's what this was.
d It happens! | It happened to me, though.
= You do this every day? Walk up to people? And you're still, like, a normal person?
2g Mostly normal. Do you want to come see what it's like? |
d Ha! It's not for everybody. | Oh. Okay. I was sort of asking.
f You'd need some training. | How much training did the fishermen get?
= I came here thinking I was the only one. I ate lunch thinking that. Today.
2g You're not. Do you want to be in this with us? |
d There are tons of Christians here. | Where? I've been looking!
f You should've checked the club list. | I did. I walked by the table twice.
= If my whole floor heard that, I don't know what'd happen. I'd like to find out.
2g Me, too. Do you want to go door by door with me? |
f Put up a flyer. | They've got a flyer for lost AirPods on top of the last flyer.
d Good luck with that! | You're not coming?

@S
= Hold on, there's a bee. There's a bee. Is it gone? Okay. Sorry. What was I saying?
2 You were telling me about {t}. | Right. Yeah. You were really listening.
1 I'm scared of them, too. | Then we'd have both run. That'd be a short talk.
d Ha! You should've seen your face. | Great. Thanks.
= Can I ask what you'd be doing right now, if you weren't talking to me?
2 Nothing better. What about you? | Pretending to read. This is a lot better than that.
1 Eating, probably. | I've got half a granola bar. It's a little squished.
p Talking to somebody else about God. | So I'm in a line. I see.
= Somebody I know is looking right at us. Don't turn around. Okay, you turned around.
2 Sorry! Who is it? | Somebody from class. They'll ask me about it later. I'll say you're my cousin.
1 I'm terrible at that. | You really are. You waved.
d Who cares what they think? | Me. I care.
= It's starting to smell like somebody's popcorn, and I can't think. Are you hungry? I'm always hungry.
2 What's your favorite thing to eat here? | The grilled cheese. I'd fight somebody for it.
1 I'm always hungry, too. | We're going to be good friends or go broke.
a Try to focus. This is important. | I am focused. On two things.
= You've got a good face for this. You don't look shocked. Do you practice that?
2 Nope. I just like hearing it. What else? | See, that. That's what I mean. You said "what else."
1 I've done dumber things, that's all. | Someday I want to hear about those.
d Oh, nothing shocks me. | I wasn't trying to shock you.
= Wait, is this for a class? Are you going to write a paper about me?
2 No paper. I just wanted to know you. Is that okay? | Yeah. It's okay. It's kind of nice.
1 If I did, you'd get an A. | I'd take an A in something.
d No, it's for our club's survey numbers. | Oh. So I'm a number.
= I just realized I've been holding this empty cup the whole time. I've been sipping it.
2 I saw. I didn't want to interrupt you. | You let me drink air for ten minutes!
1 I've done that for a whole meeting. | It's a good cup. It's a good prop.
d Yeah, I was wondering about that. | You could've said something.
= My little brother asks questions like you do. He just waits. He's seven.
2 What does he ask you? | "Are you sad, or is that your regular face?" He's brutal.
1 I'll take that as a compliment. | It is one. He's the smartest person I know.
d Ha! So I'm a seven-year-old? | I was being nice.
= I should tell you I might cry, and it doesn't mean anything. My eyes just do it.
2 That's fine by me. Do you need a minute? | No. Keep going. If you stop, I'll really do it.
1 Mine do that at commercials. | The one with the dog? Don't even talk to me about the one with the dog.
f Think of something funny. | It doesn't work like that.
= What did you think I'd say, when you walked up? Honestly.
2 I didn't know. That's why I asked. | Huh. People usually think they know.
1 I thought you'd say, "No, thanks." | I almost did! I had it all ready!
a I figured you weren't a believer. | You figured? From what? My backpack?
= Is it okay if we walk? I think better when I'm walking. We can go in a circle.
2 Sure. Which way do you usually go? | Around that tree and back. The tree knows everything.
1 I'm the same way. | Then let's go. Slowly. I'm not dressed for it.
d I'd rather stay here, if that's okay. | Oh. Sure. Okay.
= I've told you all this stuff, and I don't know one thing about you. What's one thing?
2 I used to be scared to talk to anybody. Were you ever? | Every day. I'd never have guessed that about you.
1 I can't whistle. | At all? Okay. I trust you now.
d Oh, I'm not that interesting. | That's not one thing.
= My laptop's at two percent, and my outlet's over there, and I don't want to move. What a day.
2 Do you want to go plug it in and keep talking? | Would you? It's a good outlet. It's got a chair.
1 I live at two percent. | It's no way to live!
f You should charge it at night. | Thank you. I'd never thought of electricity.
= I thought this would be a lot weirder. I had an excuse ready and everything.
2 What was the excuse? | A dentist. I was going to look at my watch. I don't have a watch.
1 I get nervous before I say hi. | You do? You walked over like you owned the place.
d Most people say that. | Most people? How many people?
= Do you think everybody's got something like this? They all look so normal, walking by.
2 I think so. What made you wonder? | You're the first person I told, and you didn't look surprised.
1 I've got mine. | Yeah. I guess you would. You just look so okay.
a Some people have it a lot worse. | I know that. I didn't say they didn't.
= Sorry, I had to answer that. It was my mom. She sent a picture of a squash.
2 Is it a good squash? | It's a really good squash. She's so proud of it.
1 My family sends me things like that, too. | I've got a whole folder. It's mostly squash.
d Anyway, back to what I was saying. | What you were saying? I thought I was talking.
= You know, my horoscope said I'd meet somebody today. I don't believe in it. I just read it every day.
2 What were you hoping it'd be? | Somebody tall. No offense. This is good, too.
1 I read my fortune cookies out loud. | You've got to! It's the rules!
a You shouldn't mess with horoscopes. | It's next to the crossword. Calm down.
= I'm supposed to be at a thing right now. I'm not going to the thing.
2 Is that okay? What's the thing? | A meeting about planning a meeting. They'll be fine.
1 I love not going to a thing. | It's the best feeling in the world.
f You should go. I can wait. | You're supposed to say, "Stay."
= Do you ever say something, and then hear it, and think, oh, wow, is that what I think?
2 Yes. Did you just do that? | About a minute ago. I'm still looking at it.
1 That's half of why I talk. | It's cheaper than thinking.
d Ha, no. I think before I talk. | Good for you.
= It's so loud over there. What are they doing? Is that a trombone?
2 I think it is. Do you want to move? | No, I kind of like it. It's like a movie with the wrong music.
1 I played a trombone once. For a day. | They took it away from you, didn't they?
d I can't hear myself think. | I was asking about the trombone.
= I'm going to ask you something, and you can say no. Are you happy? Like, as a person?
2 Not every day. But yes. What about you? | I'm thinking about it. Nobody ever says "not every day."
1 I'm happy right now. | That's a good answer. I'm sort of happy right now, too.
d Always! God is good! | Always? Okay. Now I don't believe you.
= Look at that dog. Look at him. He's having the best day of anybody here.
2 What do you think he knows that we don't? | That somebody's got him. He's just walking. He's not even looking at the leash.
1 I'd like to be that dog. | He doesn't have a test. He's never had one.
d Cute. So, anyway. | You're not a dog person, are you?
= I'm glad you're not one of those people who just nods. I had a friend who just nodded.
2 What did you want your friend to say? | Anything! "That's dumb." I'd have taken "That's dumb."
1 I'll tell you if I'm lost. | Good. Raise your hand.
d I nod a lot, too, actually. | You're doing it right now. Now I can't stop seeing it.
= Do you smell that? It's going to rain. I love that smell. I don't know why I'm telling you.
2 What does it make you think of? | Being about six. On a porch. Not in trouble yet.
1 I love it, too. | It's the best one. It's better than bread.
d I hope not. I didn't bring a coat. | You'd be a lot of fun at my house.`;
const TALK_END2=`@decision
= Okay. Yes. I'm saying yes. Do I say it to you, or do I say it to him?
2 To him. I'll be right here. | They shut their eyes, open one to check on you, and shut it again. It's short and it's real.
1 I was shaking when I did it. | "I'm shaking," they say, and laugh, and then they pray.
d Either way! Congrats! | "Oh. Okay," they say, and pray by themselves, very quietly.
= I didn't think I'd say yes when I got up this morning. But yes. I want him.
2 Tell him that, just like that. | "I want you," they say, out loud, to God. Then they look surprised.
1 I'm so glad. Let's pray together. | You pray, and they pray, and nobody's in a hurry.
f Great! Here's a list of what to do next. | They take the list. "Can we pray first?" they say.
= It's quiet in here. In me, I mean. I think that's a yes.
2 Do you want to tell him so? | They do. It takes about four words.
1 I remember that quiet. | "Is it always like that?" they ask. You tell them the truth, and then you pray.
d Good! Quiet is good! | "It's more than quiet," they say, and they pray.
= I want to be forgiven. I want it so much I can't stand here right. Can I just ask him?
2 That's all it is. Ask him. | They ask. You can hear them mean it.
1 He loves to say yes to that. | "He does?" They ask him, and then they wipe their face on a sleeve.
p Are you sure you mean it? | "Yes," they say, a little hurt, and they pray anyway.
= I don't have any more questions. I've got, like, nine more questions. But yes.
2 Bring all nine. What do you want to tell him? | "Yes," they say to God. "And I've got nine questions."
1 I still have some, too. | "Good," they say. Then they bow their head like they've seen it done in a movie.
a The questions will go away. | "I hope not," they say. "I like them." And they pray.
@interest
= Would you be around later this week? I don't want to do this in one sitting. It's too big.
2 Any day you want. What's still in the way? | I just need to walk around with it. Then I'll have more questions.
1 I had to come back to it, too. | How many times? Never mind. Tell me when we meet.
p Don't put it off too long. | I'm not. I asked you to meet.
= I'm not saying yes. I'm saying don't go away.
2 I won't. When do you want to talk? | Soon. Before I talk myself out of it.
1 I'll save you a seat. | Okay. Next to the outlet, please.
d Okay! Think it over! | That sort of sounds like you're going away.
= What would I read, if I wanted to read about him? Him, not about people talking about him.
2 John. Do you want to read it with me? | Yeah. I'd do that. I'd have a lot to say.
1 I started with John. It's short. | Short's good. Let's start there.
f All of it! Start at page one! | That's a really big book.
= I've got to be honest. I like it more than I believe it. Can you do anything with that?
2 I'd love to. What do you like about it? | That he came. I want to hear more about the part where he came.
1 I liked it before I believed it, too. | Yeah? How long did that take? Tell me when we meet.
a You have to believe it, not like it. | I know the difference. That's why I said it.
= My friend's going to want to hear this. Can I bring somebody next time?
2 Please do. What's your friend like? | Loud. You'll like them. They'll ask you everything.
1 Two's better than one. | Okay. I'll warn them. I'll warn you, too.
f Let's stick with just you for now. | Oh. Okay. I guess.
= I feel like you just opened a window, and I'm not sure if I want it open. Don't close it.
2 I'll leave it. What came in? | Air, I think. I don't know. Ask me again in a couple of days.
1 It's a little cold at first. | It is! It's nice, though.
d Ha. Okay. Whatever works. | I was being kind of serious.
@nominal
= I've been wearing the jersey and I've never played. That's what this is. Can we talk about that?
2 I'd love to. What made you see it? | You said "trust him," and I thought, I've never once done that.
1 I wore it for years. | You're the first person who's ever said that to me.
a A lot of so-called Christians are like that. | I'm standing right here.
= I know I'm supposed to say I already did this. I don't think I did. Is that bad?
2 It's honest. What do you want to do about it? | Go slow, and do it for real this time.
1 I had to figure that out, too. | Really? Okay. Then I want to hear how.
d I'm sure you did! | I just told you I don't think so.
= I've got the whole thing memorized, and I think today's the first time I heard it.
2 What did you hear? | That it's for me. I had it down as general.
1 It snuck up on me, too. | It's sneaky! It's been right there!
f Memorize some more! | I've got plenty memorized.
@no
= I can tell you really believe that. I don't. But I can tell.
2 Thanks for hearing me out. What doesn't fit? | The part where I'd need it. I'll think about that.
1 I'm glad we talked. | Me, too. I mean it.
p You'll see it one day. | That's not very nice, you know.
= It's a no. I don't want you to walk away thinking it's a maybe.
2 Thank you for telling me straight. | You're taking it really well.
1 I'd rather have an honest no. | Then we're good. Have a good day, okay?
a Then you didn't really understand it. | I did, though. That's sort of the thing.
= I've got a religion already. It's my family's, and it's mine. But I liked hearing yours.
2 I'd love to hear about yours sometime. | You would? Okay. You asked for it.
1 Thanks for letting me tell you. | Thanks for not being pushy about it.
a But only one can be true. | And here we were, having a nice time.
= I'd have to be a different person to say yes to that. I kind of like this one.
2 I like this one, too. Can I still say hi? | You'd better. I know your face now.
1 I felt that way for a long time. | Huh. And then you didn't? Don't tell me. Next time.
p You won't like this one forever. | Wow. Okay. Bye.
= I'm too tired to decide anything that big. I can't pick a cereal.
2 No rush at all. Are you getting any rest? | Not really. Thanks for asking that, though.
1 I've had weeks like that. | Then you get it. See you around.
p You can't put God behind cereal. | I can put a lot of things behind cereal. Watch me.
= If you're right, I'm in trouble. I don't think you're right. I hope you're not.
2 What do you hope is true? | That it's all okay in the end, somehow. I should probably think about why.
1 I'm glad you told me that. | Yeah. I'm going to go sit down for a bit.
p You are in trouble. | Great talk.
= It's not him I've got a problem with. It's everybody who'd clap if I said yes.
2 Who'd be clapping? | My whole hometown. I'd never hear the end of it.
1 Nobody's clapping here. | Ha. Okay. That helps. It's still a no today.
d Who cares what they think? | I do. I just told you.
= That's the best version of it I've ever heard. I'm still going to pass.
2 What was different about it? | You didn't make it about what I do wrong. You said it about both of us.
1 I had a good time talking to you. | I did, too. Isn't that weird?
a If it's the best version, why pass? | I don't have to defend it.
= I don't have a reason. I just know it's a no right now. Is that allowed?
2 Of course. Thanks for listening to all of it. | Thanks for not asking me for a reason.
1 I've had a no like that. | What happened to it? You know what, never mind. Bye!
a You should at least have a reason. | See, now I've got one.
= I think if I said yes, I'd be doing it because you're nice. That's not a good reason.
2 That's really wise. What would be a good one? | If I thought it was true. So I'll think about if it's true.
1 I'd rather you didn't do it for me. | Good. Then we're still friends.
d Whatever gets you there! | No. I don't think that's how it works.
@found
= I gave my life to him when I was twelve, and I've never once been useful. Is there something I can do?
2 There's so much. Who do you already know here? | My whole hall. I know everybody's name. I just don't know what to say.
1 I felt that way, too. | And then somebody gave you something to do? Give me something to do.
p It's about time you got started. | Yeah. I guess I deserve that.
= I've been praying for one Christian friend. One! I was going to stop asking on Friday.
2 What have you been hoping you'd do together? | Pray, mostly. Out loud. With another voice in the room.
1 I'm so glad you didn't stop. | Me, too! It's only Wednesday or whatever!
d There's lots of us around! | Where were you all in September?

@no
= I keep looking for the reason to say yes, and it's not there yet. It might be later. It's not now.
2 What would you want to be sure of first? | If he's really there. I'd need to start with that one.
1 I looked for a long time, too. | Okay. So I'm not just slow. Thanks.
p Later might not come. | Somebody told me that about a couch sale.
= I'm good. I mean it this time. But thank you for the walk-through.
2 I'm glad you let me. How are you leaving this? | Curious. A little. Don't make a big thing of it.
1 Thanks for your time. I liked meeting you. | You, too. You're not what I expected.
a You're not good, though. That was my point. | Annnd we're done.
= You make it sound like he'd be glad to see me. I don't think I believe that part.
2 What makes that part hard? | Nobody's face ever looks like that when I come in.
1 I had trouble with that part, too. | Did you get over it? Don't answer. I'll think about it.
p It doesn't matter if you believe it. | It sort of matters to me.
= If I'm honest, I stopped listening at the part about the grave. I don't do graves.
2 Thanks for telling me. Is it a sad thing for you? | Yeah. It's a sad thing. Maybe another time.
1 I'm sorry. I didn't know. | You couldn't have. It's all right.
f You should face it sometime. | I'm going to go now.
= I like where I am. I know that's not deep. I just like it here.
2 What do you like best about it? | It's mine. I guess that's what you were talking about, huh. Still a no.
1 I get that. It's hard to leave a good spot. | It is! Thank you for not making it a thing.
p It won't last. | You sound like my financial aid office.
= I'd want to talk to my grandfather first. He's the one who decides that stuff for us.
2 What do you think he'd say? | He'd ask who you are, and then he'd ask if you ate.
1 That makes sense to me. | He'd like you. He'd still say no.
a It's your decision, not his. | You don't know my family.
= I followed all of it. I could say it back to you. I just don't feel it.
2 Would you want to, if you could? | Huh. I don't know. I'll let you know.
1 I couldn't feel it at first, either. | Okay. I'm glad it's not just me.
d Feelings aren't everything. | They're a pretty big part of my day, though.
= I think you're wrong, and I think you're nice. I can think both, right?
2 You sure can. What do you think I've got wrong? | That there's somebody up there keeping up with all this. I think it's just us.
1 I'd take both. | Then we're even. See you around.
a I'm not wrong, though. | You're a little less nice now.
= Can I say no without you being sad? You've got a sad face about it. Kind of.
2 You can. I'm really glad we talked. Are you okay? | Yeah. I'm okay. That's a much better face.
1 I'm a little sad. I still like you. | That's honest. I still like you, too.
p It should make you sad. | I'm going to go be sad over there, then.
= I've been told a lot of things that'd fix me. This was the nicest one. I'm still going to pass.
2 What were the others? | Vitamins. A guy with a pyramid. You're way ahead of the pyramid guy.
1 I don't think you're a project. | Oh. Okay. Nobody's ever said that. Thanks.
a This one really works, though. | So did the vitamins.
= Not today. And you don't have to come find me tomorrow. I'll find you if I want to.
2 I'd like that. I'm usually around here. | Okay. I might. I might not. But okay.
1 That's fair. It was good to meet you. | It was. Surprisingly.
p I'll be praying you do. | You can do that. I can't stop you.
= I think I'd need to see it work on somebody I know. Up close. For a while.
2 What would you be looking for? | If they're the same person when they're tired.
1 That's how I'd do it, too. | So I'm watching you now. No pressure.
a You're supposed to have faith without seeing. | Then I don't have it.
= Everything in me wants to argue, and I'm out of arguments, and it's still a no. Weird, right?
2 Not weird. What do you think that's about? | I don't know. I'm going to be mad about it on the bus.
1 I've been out of arguments before. | It's a funny place to be. Anyway. Bye.
p Then you know it's true. | I know I'm late.
= I don't want to be a different kind of person at home and a different one here. So, no.
2 What would they think at home? | They'd laugh. And then they'd stop, and that'd be worse.
1 That's a hard spot to be in. | It is. Thanks for seeing it.
d They'd get used to it! | You've never been to dinner at my house.
= I got a little scared in the middle there, because I almost said yes. I'm going to say no.
2 What was the scary part? | How much I liked it. I don't trust things I like that much.
1 It scared me, too. | Yeah? Good. I mean, not good. You know.
p That was God. You just told him no. | Then he and I can talk about it. Alone.
= I'd rather have questions than an answer that big. I don't have anywhere to put it.
2 What's the biggest question? | Why me. If I ever get to that one, I'll come find you.
1 It's a big one to carry home. | Right? I've got a really small room.
d Questions are good, too! | They are. I was hoping you'd fight for it a little more.
= You asked me straight, so I'll tell you straight. No. But I'm not mad that you asked.
2 I'm glad. Is there anything I could've said better? | No. You said it fine. It's not about how you said it.
1 I'd rather ask and hear no. | Same. I respect it. Have a good one.
a I think you'll regret it. | I regret most things. Get in line.
= I think that's for people who've already tried everything else. I've still got a few things to try.
2 Which one's next? | Moving to a city. Ask me how it goes.
1 I tried a few first, too. | How many did you get through? No, let me find out.
p None of them will work. | Probably not. I'd like to see for myself.

@interest
= I've got to go in a minute, and I don't want that to be the end of it. Is it the end of it?
2 Not even close. When can we pick it up? | Tomorrow? Is tomorrow weird? Let's say tomorrow.
1 No way. I've got more to ask you, too. | Good. You ask, then I ask.
d It's up to you! | I just asked, though. I'm saying I want to.
= I think I want him to be real. I didn't want that this morning. What do I do with that?
2 Hold on to it. Want to look at him with me? | Yeah. I'd like to see him up close.
1 That's right where I started. | Really? Then you know what's next. Tell me next time.
p You could just decide right now. | I could. I want to look first.
= Which part's the part I'm supposed to start with? If I only do one thing before I see you again.
2 Read one page about him. Which story sounds good? | One where he talks to somebody like me.
1 I'd start by saying hi to him. | Just hi? I can do hi. I'll tell you how it goes.
f All of it. I'll send you a plan. | One thing. I said one thing.
= I don't know if I'm interested in God, or if I just like that somebody asked. Can it be both?
2 It can be both. Do you want to find out? | Yes. Let's find out. And you can keep asking.
1 It was both for me. | Okay. That makes me feel better about it.
d Whatever brings you in! | I'd kind of like to know which one, though.
= I've got a no in one hand and a yes in the other. I'd like to put them both down and get a sandwich with you.
2 I'd love that. What's in the no? | I'll tell you over the sandwich. It's a big no. It's not bigger than the yes.
1 I'm always up for a sandwich. | Good. Bring your Bible. And napkins.
p You can't hold both forever. | I just want to hold them till lunch.

@found
= I came to college thinking I'd keep my head down and not lose it. My faith, I mean. I never thought about giving it to anybody.
2 What changed just now? | I said it out loud, and nothing fell on me. I'd like to do it again.
1 I had that same plan. | How long did yours last? Mine lasted until today.
d Well, not losing it is good, too! | It is. I think I'd like more than that, though.
= My small group back home had matching mugs. I miss it so much. Do you have anything like that? It doesn't have to have mugs.
2 We're building it now. What did you love about it? | They asked me how I really was. And then they'd wait. I'd do that for somebody.
1 No mugs yet. Come help us start. | I'm in. I'll look into mugs.
f You should start one yourself. | By myself? That's the part I've been stuck on.
= I'm a pretty new Christian. Eleven months. Is that long enough to be any use to anybody?
2 More than enough. What do you remember about before? | All of it. I guess I'm the only one around here who does.
1 I started when I was brand new, too. | Yeah? What'd you know? Never mind. I know that much, too.
a You should get grounded first. | I've been getting grounded. I'm in the ground.
= I've got a whole bunch of friends who'd listen to me and wouldn't listen to you. No offense. What do I do with that?
2 None taken. Who's the first one? | Somebody who fixes bikes. They ask me stuff. I always say I've got to go.
1 That's worth more than anything I've got. | Then you'd better show me how to use it.
p Don't waste it. | That's what I'm trying not to do.
= I thought you were going to ask me for money. Then I thought you were going to ask me to hand out flyers. What are you asking me?
2 To do this with me. What do you think? | I think I've been waiting for a real job.
1 I'd love for us to do this together. | That's a lot better than flyers.
d Flyers might come later! | Ugh. Okay. For Jesus.
= Could we pray for the people I live by? Right now? I've never done it with anybody, and I've got the whole thing in my head like a map.
2 Yes. Walk me down it. Who's behind the first door? | They tell you. It takes a long time, and they know every door.
1 I'd love that. You start. | They start. They don't stop for a while.
f Let's put it on the calendar. | "Okay," they say. "It's just that I'm right here."`;
const TALK_FOLLOW2=`@decision
= {n} has read all of John since you talked. "He keeps asking people what they want," {n} says. "Nobody ever has a good answer."
2 What would you say if he asked you? | {n} thinks about it for a long time. "To stay," {n} says.
1 I never noticed that. Show me. | {n} finds four places. You write them down.
f Great! Now start on Romans. | "Can I stay in this one for a bit?" {n} asks.
= "I told my mom," {n} says. "She was quiet, and then she said, 'Are you in some kind of trouble?'"
2 What did you tell her? | "I said I used to be." {n} grins. "She's still thinking about that."
1 My family worried, too. | "Did they stop?" {n} asks. You talk about it for a long time.
d She'll come around! | "Maybe," {n} says. "You don't know her."
= {n} is annoyed. "I got mad at a guy in line today, and then I felt bad about it. I never used to feel bad about it."
2 What do you think that is? | "Him," {n} says. "It's him, isn't it? Great. He's in line with me."
1 That happened to me, too. | "Does it stop?" {n} asks. It doesn't. You both laugh.
p Good. You should feel bad. | {n} nods, and doesn't bring it up again.
= "I tried to pray, and I fell asleep," {n} says. "In the middle of a sentence. To God."
2 What were you telling him? | "About my day," {n} says. "I got to about noon."
1 I've done that so many times. | {n} looks so relieved. "I thought he'd be offended."
f Try kneeling. It keeps you awake. | "I'll fall over," {n} says.
= {n} is wearing the same shirt as last time. "I don't feel it today. Yesterday I felt it. What if yesterday was the real one?"
2 What do you know today, even if you don't feel it? | {n} counts on one hand. "He died. He rose. He's got me." Then {n} looks at the hand for a while.
1 I have a lot of days like today. | "You do? You never said." You should have. You say it now.
d Tomorrow you'll feel it again! | "But what if I don't?" {n} says.
@interest
= {n} waves you over. "I've been arguing with you in the shower," {n} says. "You're winning, and I don't like it."
2 What was I saying? | "That he'd want me even if I was wrong about everything." {n} sighs. "You were very good."
1 I argue in the shower, too. | "Everybody's so smart in there," {n} says, and pulls out a chair for you.
a That's because it's true. | "You were nicer in the shower," {n} says.
= "Can he hear people who aren't sure he's there?" {n} asks. "Asking for me."
2 What did you say to him? | "I said, 'If you're there, hi.'" {n} goes red. "That's all of it."
1 He heard me when I wasn't sure. | {n} doesn't say anything, but writes that down.
d Sure! Why not! | "I'd like a bit more than 'why not,'" {n} says.
= {n} has been watching you. "You were nice to that lady at the counter, and she was awful. Is that part of it?"
2 What did you think when you saw it? | "That you weren't faking," {n} says. "I was sort of hoping to catch you faking."
1 I'm not always. You caught a good day. | "That's a better answer than yes," {n} says.
d Oh, I'm just like that. | "Okay," {n} says. "So it's not God. It's just you."
= "I read the part where he touches the sick guy," {n} says. "He didn't have to touch him. He could've just said it."
2 Why do you think he did? | "I bet nobody had, in years." {n} has to look at something else for a minute.
1 That part always gets me, too. | "Right?" says {n}. "Nobody warned me about that part."
f Now read the next chapter. | "I'm not done with this one," {n} says.
= {n} has a cold and came anyway. "I only want to know one thing. Is it okay if I just listen today?"
2 Sure. Do you want to hear a story he told? | You tell the one about the lost son. {n} says, "Again," like a little kid.
1 I brought you some tea. | "You brought tea," {n} says, and holds it for the whole hour.
p We've got a lot to cover, though. | {n} blows their nose and tries to keep up.
= "Okay, what about dinosaurs?" {n} says. "I'm kidding. Kind of. I've got a real one after that."
2 I'll take the real one. | "Would he be mad that it took me this long?" {n} asks. You tell {n} about the shepherd and the sheep.
1 I love dinosaurs. | You talk about dinosaurs for ten minutes. Then {n} asks the real one.
a The Bible covers dinosaurs, actually. | {n} never gets to the real one.
@found
= "I did it," {n} says. "I told somebody. My voice went really high, but I did it."
2 What did they say? | "They said, 'Tell me the rest tomorrow.' So now there's a tomorrow." {n} can't sit down.
1 Mine goes high, too! | "It was like a bird," {n} says. "It was the gospel, by a bird."
f Next time, slow down a little. | "Oh," {n} says. "Yeah. Okay."
= {n} looks tired. "I invited four people. Nobody came. I bought chips."
2 What was that like, sitting there? | "Long," {n} says. "I prayed for them, though. By name. I had time."
1 I've eaten those chips. | You eat the chips together. {n} invites a fifth person while you're there.
d Better luck next time! | "Sure," {n} says, and folds up the bag.
= "Who told the person who told you?" {n} asks. "And who told them? I've been thinking about how far back it goes."
2 How far back do you think? | "All the way," {n} says. "It has to. It goes to somebody who saw him."
1 I only know two back. Let's find out. | You text somebody, and they text somebody. You get five names deep before dinner.
d Ha! Who knows! | "I'd really like to know," {n} says.
= "I don't pray well out loud," {n} says. "I say 'just' forty times. I counted once. It was thirty-one."
2 Who are you talking to when you pray? | "Him," {n} says slowly. "I guess I was talking to the room."
1 I say "just" all the time. | "'Lord, we just,'" you both say, and you can't stop laughing, and then you pray.
f Write it down first, then. | {n} writes it down. It has eleven "justs" in it.`;
const readTalks=t=>{const out=[];let T,N;for(const l of t.split('\n')){const k=l[0],v=l.slice(2);if(!l)continue;if(k==='@')out.push(T={k:l.slice(1),n:[]});else if(k==='>')T.o=v;else if(k==='!')T.b=v;else if(k==='=')T.n.push(N={s:v,r:[]});else{const m=/^([012pdfa])(g?) (.*?) \|(?: (.*))?$/.exec(l);N.r.push({v:m[1],g:!!m[2],t:m[3],x:m[4]||''})}}return out};
const readParts=t=>{let k;return t.split('\n\n').map(b=>{const m=/^@(\w)\n/.exec(b);if(m){k=m[1];b=b.slice(m[0].length)}const i=b.indexOf('\n');return{...readTalks('@'+k+b.slice(i))[0],a:b.slice(2,i).split('|')}})};
const OPENS=readParts(TALK_OPEN),TURNS=readParts(TALK_TURN);
const CONV=readTalks(TALKS).concat(readTalks(TALK_FOUND)),ABOUT=TALK_ABOUT.split('\n').concat(["hiding the Bible in the chemistry book|the chemistry book|telling Priya it's okay|starting with Priya|what Priya would say|how it ends", "the bench behind the chapel|the bench|handing him ice|Mateo on the bus|what Mateo would say|the last thing you'd tell him", 'the toast|being on fire at camp|making Dana toast|Dana at two in the morning|what Dana would ask|finishing it', "the bus guy|what you live for|the stranger who missed his bus|being somebody's bus guy|the one earbud|your one sentence"]).map(l=>l.split('|')),POOL={},ENDS={},VISIT={};
for(const q of readTalks(TALK_MORE+'\n\n'+TALK_MORE2))(POOL[q.k]=POOL[q.k]||[]).push(...(q.n.length?q.n:[]));for(const q of readTalks(TALK_END+'\n\n'+TALK_END2))(ENDS[q.k]=ENDS[q.k]||[]).push(...q.n);for(const q of readTalks(TALK_FOLLOW+'\n\n'+TALK_FOLLOW2))(VISIT[q.k]=VISIT[q.k]||[]).push(...q.n);
/* Which themes suit which kind of student. */
const THEMES={nominal:'HBGP',catholic:'HGPF',indifferent:'BPL',curious:'QFL',busy:'PBL',guarded:'FQG',warm:'LGFP',seeker:'QLGF',found:'W'};
/* A whole talk from its number: 0 to 999 is one of the stories, and from 1000 on it is an opening and a turn. */
const story=th=>{if(th<1000)return{...CONV[th],a:ABOUT[th]};const o=OPENS[(th/1000|0)-1],t=TURNS[th%1000];return{k:o.k==='W'?'found':o.k,o:o.o,b:o.b,n:o.n.concat(t.n),a:o.a.concat(t.a)}};
