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
const readTalks=t=>{const out=[];let T,N;for(const l of t.split('\n')){const k=l[0],v=l.slice(2);if(!l)continue;if(k==='@')out.push(T={k:l.slice(1),n:[]});else if(k==='>')T.o=v;else if(k==='!')T.b=v;else if(k==='=')T.n.push(N={s:v,r:[]});else{const m=/^([012pdfa])(g?) (.*?) \|(?: (.*))?$/.exec(l);N.r.push({v:m[1],g:!!m[2],t:m[3],x:m[4]||''})}}return out};
const CONV=readTalks(TALKS),ABOUT=TALK_ABOUT.split('\n').map(l=>l.split('|')),POOL={},ENDS={},VISIT={};
for(const q of readTalks(TALK_MORE))(POOL[q.k]=POOL[q.k]||[]).push(...(q.n.length?q.n:[]));for(const q of readTalks(TALK_END))(ENDS[q.k]=ENDS[q.k]||[]).push(...q.n);for(const q of readTalks(TALK_FOLLOW))VISIT[q.k]=q.n;
