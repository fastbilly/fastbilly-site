/* Original practice questions written from the facts in the California Motorcycle Handbook
   (DL 665, rev. 2/2024) and the online California Driver's Handbook. Not DMV questions.
   Line format: page|question|right answer|wrong|wrong|why
   A leading * marks a topic that also appears on DMV's two published Class M sample tests.
   For the road-rules deck, page is a key in ROAD_PAGES. */
window.BANK = `
#gear
8*|Who has to wear a helmet on a motorcycle in California?|Every rider and every passenger|Only riders under 21|Only riders on freeways|The law covers riders and passengers of any age, on any road.
8|What kind of helmet does the law require?|One that meets the U.S. DOT standard|Any helmet with a chin strap|Any helmet sold in a store|The maker must certify that it meets federal standard FMVSS 218.
8|Where do most motorcycle collisions happen?|On short trips, under five miles|On long trips, over 50 miles|On mountain roads at night|That is why you gear up even for a quick errand.
8|How fast are most riders going when a collision happens?|Slower than 30 mph|Between 45 and 55 mph|Faster than 65 mph|At those speeds a DOT helmet can cut the number and severity of head injuries in half.
9|Compared with riding without a helmet, how much better are your odds of surviving a head injury in a DOT helmet?|Three times better|About the same|Ten times better|The handbook says this holds regardless of speed.
9|Which helmet style gives the best coverage?|Full-face with a lock-in visor|Three-quarter|Half shell|It protects the back and sides of your head best, and the visor protects your face.
9|How should a helmet fit?|Snug all the way around|Loose enough to slide off quickly|Tight only at the forehead|It also needs to be fastened, or it can come off before it protects you.
9|Where should you find the DOT lettering on a helmet?|On the back, applied by the manufacturer|On the chin strap, as a tag|Inside, on a removable sticker|Lettering that is a stick-on label or peels off easily is a warning sign.
9|What does a face shield protect that goggles do not?|Your whole face|Your eyes|Your hearing|Goggles only protect your eyes.
10*|What should good eye or face protection do?|Give a clear view to either side|Be tinted for night riding|Seal tightly so no air gets in|It should also resist punctures, be free of scratches, and let air through so it does not fog.
10*|Your bike has a windshield. Do you still need eye protection?|Yes, a windshield is not a substitute|No, a windshield does the same job|Only when it rains|Most windshields do not keep wind out of your eyes. Ordinary glasses do not either.
10|When should you not wear a tinted shield or tinted glasses?|At night or in low light|In bright sun|On the freeway|Tint cuts the light you need to see hazards.
10|Is it legal to ride with a music headset covering both ears?|No|Yes, at low volume|Yes, on city streets|Hearing protection made to cut harmful noise is allowed, as long as you can still hear sirens and horns.
10|What should a riding jacket do?|Cover your arms and fit without flapping|Hang loose for airflow|Stop at the elbows in summer|Leather or sturdy synthetic with built-in armor protects best.
10|What are the best riding shoes?|Over-the-ankle, with short heels and slip-resistant soles|Light running shoes with long laces|Open shoes in hot weather|Tuck in the laces so they cannot catch on the motorcycle.
11|Why wear a jacket, long pants and gloves in hot weather?|They help prevent dehydration and sunburn|The law requires all three|They make you heavier and more stable|Only the helmet is required by law. The rest is strongly recommended.
11|What is a real risk of riding for a long time in the cold?|Numbness that makes the bike hard to control|The tires gripping too much|The brakes locking by themselves|Cold can also cause severe chill, dehydration and fatigue. Dress in layers.
25*|What does bright or reflective clothing do for you?|Makes it easier for drivers to see you|Helps only at night|Makes you look larger than a car|Most collisions happen in broad daylight, so it matters all day.
25|Which jacket or vest colors are best for being seen?|Bright orange, red, yellow or green|Black or dark blue|Gray or silver|You are about half of the visible surface of the rider and bike.

#lic
3|Which license class lets you ride any two-wheel motorcycle?|Class M1|Class M2|Class C|M1 also covers everything that M2 covers.
3*|What is the minimum license class for a moped or motorized bicycle?|Class M2|Class C|Class A|M1 works too. A regular Class C does not cover a moped you own.
3|What can you drive with only a Class C license?|A motorcycle with a side car, or a three-wheel motorcycle|Any motorcycle under 250 cc|Any motorcycle off the freeway|Two-wheel motorcycles need an M1.
2|What engine size makes a motorcycle a "motor-driven cycle"?|Less than 150 cc|Less than 300 cc|Less than 500 cc|It may not go on freeways where signs prohibit it.
2|What is the top speed of a moped on level ground?|30 mph|45 mph|55 mph|It also has under four brake horsepower and an automatic transmission.
1|What is the most wheels a vehicle can have and still be a motorcycle?|Three|Two|Four|It also needs a seat or saddle for the rider.
5|What does a motorcycle instruction permit not allow?|Passengers, freeways or night riding|Riding on weekends|Riding on city streets|All three limits apply to every permit holder.
6|How long can you use a motorcycle training certificate (DL 389) to skip the DMV riding test?|12 months from the issue date|6 months from the issue date|It never expires|DMV may waive the skills test when you turn it in.
6|Who must take the state motorcycle safety course?|Applicants under 21|All new riders|Only riders with a past ticket|It is encouraged for riders 21 and over.
6|What happens if you look at your phone during the knowledge test?|The test is marked as failed|You lose one point|You get a new set of questions|DMV can also act against your driving privilege, and against anyone who helps you cheat.
17|Can a motorcycle use the carpool lane?|Yes, unless signs say otherwise|No, never|Only with a passenger|Enter and exit only at the marked openings. Do not cross double parallel lines.
37|What is the speed limit for a motorcycle towing a trailer?|55 mph|65 mph|45 mph|Stay in the right lane, and out of the carpool lane.
37|You are towing a trailer with your motorcycle. Can you use the carpool lane?|No|Yes, motorcycles always can|Only outside rush hour|The trailer cancels the usual motorcycle exception.
44|What is the penalty for running from a peace officer?|Up to one year in county jail|A parking ticket|A warning for a first offense|It is a misdemeanor. Causing injury or death brings state prison time.
44|When must you report a collision to DMV?|When anyone is hurt or damage is over $1,000|Only when police ask you to|Only when it was your fault|Use form SR 1. Police do not file it for you.
44|How long do you have to send DMV a collision report?|10 days|24 hours|30 days|Your license may be suspended if you do not report.
24|How should you park at the curb?|At a 45 to 90 degree angle, with a wheel or fender touching|Parallel, 18 inches away|Straight in, with the front wheel on the sidewalk|The 18-inch rule is for cars.

#bike
11|How do you know a motorcycle fits you?|Your feet reach the ground comfortably while seated|Your knees touch the handlebars|Only your toes touch the ground|Start with a bike that fits before you think about power.
11|What must a street-legal motorcycle have?|A horn, mirror, turn signals, and front and rear brakes|A windshield and a back rest|Saddlebags and a center stand|It also needs a working headlight, taillight, brake light and good tires.
13|How much riding experience did more than half of riders in collisions have?|Less than six months|One to two years|More than five years|New riders, and unfamiliar bikes, carry the most risk.
12|What should you do first on a borrowed motorcycle?|Check it over and learn the controls in a safe area|Take it on the freeway to warm it up|Ride it as you would your own|Find the signals, horn, dimmer, fuel valve and engine cut-off without looking.
12|How often should you check your tires?|Before every ride|Once a month|Once a year|Look at air pressure, wear and tread.
12|How should the throttle act when you let go?|It should snap back|It should stay where it is|It should close slowly|A throttle that hangs open needs fixing before you ride.
12|How should the clutch feel?|Tight and smooth|Loose and rough|Stiff, with no movement|Check it before you start out.
12|What should you be able to see in a well-adjusted mirror?|The lane behind you and much of the lane beside you|Mostly your own shoulder|Only the sky and the horizon|A glimpse of your arm or shoulder is fine, but the road matters most.
13|How do you check your brakes before a ride?|Try each one alone and make sure it holds the bike|Squeeze both at once while rolling fast|Look at the brake light only|Each brake should feel firm and hold the bike when fully applied.
12|How do you check the brake light?|Try both brake controls. Each should turn it on|Turn on the headlight|Flash the turn signals|One control can fail while the other still works.
13|What should you check at least once a week?|Wheels, cables, fasteners and fluid levels|Only the paint and chrome|Only the odometer|This is on top of the checks before every ride.

#ctrl
14|How should your arms be when you hold the grips?|Slightly bent|Locked straight|Tucked against your ribs|Bent arms let you press on the bars without stretching.
14|Why start with your right wrist flat?|So you do not use too much throttle by accident|So you can reach the horn|So you can look at your watch|Keep your hands level with or below your elbows.
14|Where should your knees be?|Against the gas tank|Pointed out to the sides|Above the handlebars|It helps you keep your balance in turns.
14|Where should your feet be while riding?|On the footrests, near the controls|Skimming just above the road|Pointed toe-down|Dragging your feet, or pointing your toes down, can make you lose control.
14|Which gear should you be in while stopped?|First|Neutral|Third|You may need to move out quickly.
14|What can happen if you shift down while going too fast?|The bike lurches and the rear wheel may skid|The engine shuts off safely|The front wheel lifts|Slow down enough first, then release the clutch smoothly.
14*|When is the best time to change gears for a turn?|Before the turn|At the sharpest point of the turn|It makes no difference|A sudden change in power to the rear wheel can cause a skid.
15*|You have to shift in the middle of a turn. What matters most?|Shifting smoothly|Shifting as fast as you can|Using the front brake at the same time|Only shift in a turn if you can do it smoothly.
15|How much of your stopping power comes from the front brake?|About three-quarters|About half|About one-quarter|The front brake is safe when you use it properly.
15|How should you make a normal stop?|With both brakes at the same time|With only the rear brake|With only the front brake|Using both every time builds the habit you need in an emergency.
15*|What can happen if you grab the front brake or stomp on the rear?|The brakes can lock|You stop in the shortest distance|The tires grip better|Squeeze the front and press the rear instead.
15|Why is braking harder in a turn?|Leaning uses up some of your traction|The brakes get hotter|The brake light stops working|Less traction is left for stopping, so a skid is more likely.
15|What are the four steps of a turn, in order?|Slow, look, press, roll|Look, brake, lean, shift|Press, slow, roll, look|Slow before the turn, look through it, press to lean, then roll on the throttle.
15|Where should you look in a turn?|Through the turn to where you want to go|At the front wheel|At the center line|Turn only your head, not your shoulders, and keep your eyes level.
15*|How do you make a motorcycle lean?|Press the grip in the direction of the turn|Pull the grip in the direction of the turn|Shift your feet to the other side|Press left, lean left, go left.
16|What should you do with the throttle through a turn?|Hold it steady or roll on gradually|Close it quickly|Open it all the way|This steadies the suspension and keeps the bike stable.
16|In a normal turn, how should you and the bike lean?|Together, at the same angle|You lean, the bike stays upright|The bike leans, you stay upright|The exception is a slow, tight turn.
16|In a slow, tight turn, what should lean?|Only the motorcycle|Only the rider|Neither one|Keep your body straight.
16*|What happens to your lean as you go faster or turn tighter?|You need more lean|You need less lean|Lean stays the same|Slow down before the turn so you do not run out of lean.
16|What is the friction zone?|The part of clutch travel between engaged and released|The part of the tire that touches the road|The oily strip in a lane|Riding in it gives you more control in a slow U-turn.
16|Which brake helps you control speed in a U-turn?|The rear|The front|Neither|Using the front at very low speed can tip the bike over.

#lane
16|What is the best protection you can have on the road?|Space all around you|A louder exhaust|A faster motorcycle|Space gives you time to react and room to move.
17*|Which part of the lane is best for a motorcycle?|It depends on traffic and the road|Always the left|Always the right|Choose the spot where you see best, are seen best, and have the most space.
17|Cars are on both sides of you. Which lane position is usually best?|The center|The left|The right|It keeps equal space on both sides.
17|Hazards are on your left. Where should you ride?|In the center or right of your lane|As far left as possible|On the shoulder|The handbook calls these paths 2 and 3.
17|How wide is the oily strip in the middle of a lane, at most?|About two feet|About five feet|The full lane|You can ride just beside it and still be in the center of the lane.
18|How much following distance does the Motorcycle Handbook say to keep normally?|At least two seconds|At least one second|One bike length|The Driver's Handbook tells car drivers three. On a motorcycle question, two is the handbook's normal minimum.
18|When should you leave three seconds or more?|Slippery road, heavy traffic, or a blocked view ahead|On dry, empty roads|Only when you carry a passenger|Night riding and a bike that stops slowly also call for three or more.
18|How do you measure following distance?|Count seconds after the vehicle ahead passes a fixed marker|Count the lines between you|Guess from your speedometer|If you reach the marker before "one-thousand-two," you are too close.
18|Why stop well back from the vehicle ahead?|It gives you a way out|It saves fuel|It lets cars cut in|The car ahead may back up, or one behind may come in too fast.
19|You are behind a car. Where can its driver best see you?|In the center of the lane, in the rearview mirror|At the far right edge|Right next to the rear wheel|The center also discourages others from sharing your lane.
19*|What is the best way to handle a tailgater?|Let them pass, or slow and open up space ahead|Speed up to get away|Tap your brakes hard|Speeding up just gives you a tailgater at a higher speed.
19|Before you pass, which part of your lane should you ride in?|The left|The center|The right|You see farther ahead, and oncoming drivers see you.
19|How should you go through a driver's blind spot?|As quickly as possible|Slowly, so they notice you|By riding beside them for a while|Stay within the speed limit.
19|Where should you ride while being passed?|In the center of your lane|At the edge farthest from the passing vehicle|At the edge nearest the passing vehicle|The far edge invites the driver to cut back in too early. The near edge risks a sideswipe.
20|Why can a large truck passing you be a problem?|Its wind blast can affect your control|Its lights turn off your signals|It pulls your bike into a higher gear|In the center of the lane you have the most room for error.
20|What is lane splitting?|Riding between lanes of stopped or slower traffic|Two bikes riding side by side|Changing two lanes at once|It is legal in California, but it leaves you vulnerable to doors, hands and sudden turns.
20|A car is merging from a ramp. What should you do?|Change lanes if you can, or adjust speed to make room|Hold your speed and sound the horn|Move to the right edge of your lane|Drivers on a ramp may not see you.
20|Why avoid riding next to cars and trucks?|You may be in a blind spot, with no escape|It uses more fuel|It is always illegal|Speed up or drop back to find clear space.
18|Where may a motorcyclist carry a toll transponder?|In a pocket, if the reader can detect it|Only on the front fender|Only on the helmet|A windshield, storage compartment, tank net or plate device also works.

#see
21|What does SEE stand for?|Search, Evaluate, Execute|Stop, Enter, Exit|Slow, Ease, Escape|It is a three-step way to spot trouble early and act on it.
13|How far ahead should you look?|10 to 15 seconds|2 to 3 seconds|One car length per 10 mph|Looking well ahead gives you time to plan.
22|You face two hazards at once. What should you do?|Adjust your speed and deal with them one at a time|Speed up to pass both together|Stop in the lane|"One step at a time" is the handbook's rule.
22|What should you do in high-risk places such as school zones?|Slow down and cover the clutch and both brakes|Shift to neutral and coast|Ride closer to the car ahead|Covering the controls cuts your reaction time.
22|Where is a collision with other traffic most likely?|At intersections|On open freeways|In parking garages|An intersection is anywhere traffic can cross your path, even a driveway.
22|What is the biggest danger at an intersection?|A car turning left in front of you|A car stopping behind you|A traffic light that is too bright|Cars pulling out from side streets are just as serious.
22|A driver looks right at you. What does that tell you?|Nothing you can count on|The driver will wait for you|You have the right-of-way|Drivers often look at a rider and still do not see them.
23|How should you go through an intersection?|Slow down, cover the controls, and avoid sudden moves|Speed up to clear it|Weave so drivers notice you|A sudden change can make a driver think you are turning.
23|At a blind intersection, where should you ride?|Where the other driver can see you soonest|In the center, always|Close to the parked cars|That is often the left part of the lane, away from parked cars.
23|You stopped at a stop line but cannot see cross traffic. What next?|Edge forward and stop again just short of the cross lane|Go, because you already stopped|Honk and ride through|Lean forward to look, and keep your front wheel out of the cross lane.
23*|Where should you ride when passing parked cars?|In the left part of your lane|In the right part of your lane|As close to the cars as you can|You avoid opening doors and people stepping out. If traffic is oncoming, the center is usually best.
24|Which vehicle near the curb is the most dangerous to you?|One making a sudden U-turn|One that is parked and empty|One with its hazard lights on|It can block the whole road and leave you nowhere to go.
24|Why do drivers pull out in front of motorcycles?|Bikes look farther away and slower than they are|Bikes are always speeding|Bikes have no right-of-way|A small outline fools the eye.
25|What is the best way to help others see your bike?|Keep your headlight on|Use your hazard lights|Rev the engine|A motorcycle with its light on is twice as likely to be noticed.
25|Which beam should you use in fog?|Low|High|None|Otherwise, high beam helps you be seen, day or night, when it is legal and safe.
25|How far before a turn must you signal?|During the last 100 feet|During the last 25 feet|Only once you start turning|At highway speed, signal at least five seconds before changing lanes.
25|The sun makes your signals hard to see. What should you do?|Use hand signals as well|Skip signaling|Flash your high beam|Signal even when you think no one is around.
26*|What should you do as soon as you finish a turn?|Make sure your signal is off|Flash your brake light|Sound your horn|A driver may pull out, thinking you plan to turn again.
26|When does flashing your brake light help most?|Before you slow where others will not expect it|While you are speeding up|After you have stopped for a while|Try it before a tight turn off a fast road, mid-block, or when you are tailgated.
26|When you are stopped at an intersection, what should you watch?|Traffic coming up behind you|Your speedometer|The sky|An inattentive driver could be on top of you before they see you.
27|How do vehicles look in a convex (curved) mirror?|Farther away than they really are|Closer than they really are|The same as in a flat mirror|You get a wider view, but distances fool you.
27|What must you do before changing lanes, besides checking mirrors?|Turn your head and look|Flash your headlight|Move halfway and wait|Motorcycles have blind spots too.
27|On a road with several lanes, which lanes should you check before moving over?|The next lane and the far lane|Only the next lane|Only your own lane|A driver in the far lane may head for the same space.
27|What is true about a motorcycle horn?|It is not as loud as a car's, so do not rely on it|It works better than braking|It may be used only in emergencies|Use it early to get attention, and be ready to stop or swerve.
27*|What should you do when riding at night?|Slow down|Ride closer to the car ahead|Keep your daytime speed|Distances are harder to judge and hazards are harder to see.
28|At night, when should you use your high beam?|When you are not following or meeting another vehicle|Only on freeways|Whenever it is foggy|Get all the light you can without blinding other drivers.
28|How can the car ahead help you at night?|Its lights show the road, and bouncing taillights warn of bumps|It lets you ride closer|It blocks the wind|Keep three seconds or more behind it.

#avoid
28|What mistake do riders in collisions often make with their brakes?|Too little front, too much rear|Too much front, no rear|Using both together|Practice firm, steady pressure on the front brake.
28|How do you stop as quickly as possible?|Use both brakes, squeezing the front firmly|Use the rear brake only|Grab the front brake hard|Increase front pressure steadily, without grabbing.
28|Your front wheel locks while braking. What should you do?|Release the front brake, then squeeze it again|Keep squeezing harder|Let go of both grips|Let go at once, then reapply firmly.
28|Your rear wheel locks on good pavement while you are going straight. What can you do?|Keep it locked until you stop|Release it and swerve|Open the throttle|If the bike is upright and straight, you can still control it.
29|You must stop quickly in a curve. What is the best way?|Straighten the bike, then brake|Brake hard while leaning|Lean farther and speed up|If you cannot straighten first, brake lightly and add pressure as the bike comes upright.
29|How do you swerve to the right?|Press right, then left to recover|Press left, then right to recover|Turn the bars with both hands to the right|Press toward your escape path, then press the opposite grip to straighten.
29|What should your body do in a swerve?|Stay upright while the bike leans under you|Lean farther than the bike|Stand up on the footrests|Keep your knees on the tank and look at your escape route.
30|Can you brake while swerving?|No, brake before or after|Yes, with the front brake|Yes, with both brakes|Braking in a swerve, especially with the front, can make the bike fall.
30*|What is a main cause of crashes that involve only the motorcycle?|Running wide in a curve|Riding too slowly|Stopping for a red light|The rider leaves the road or hits a fixed object. Slow down before the curve.
31|With no traffic around, where should you enter a curve?|From the outside|From the inside|Exactly on the center line|Move toward the inside as you turn, then back to the outside. You see farther and the turn is gentler.
30|What does a "decreasing" curve do?|Gets tighter as you go|Gets wider as you go|Stays the same|Every curve is different, so enter slowly enough to adjust.

#surf
31|You have to ride over an object. What angle is best?|As close to 90 degrees as possible|About 20 degrees|Along its edge|Slow down as much as you can first, and keep the bike straight.
31|How should you sit when riding over an obstacle?|Rise slightly off the seat, with weight on the footrests|Sit back with your full weight on the seat|Lean to one side|Your knees and elbows absorb the shock.
31|What should you do with the throttle just before you hit an obstacle?|Roll on slightly|Close it fully|Hold the front brake instead|It lightens the front end.
31|You rode over something in the road. What next?|Pull off and check your tires and rims|Speed up to test the bike|Keep going until your next stop|Also check that nothing is caught in the chain or belt.
32|When is a wet road most slippery?|Just after it starts to rain|After hours of steady rain|Only when it freezes|Oil on the surface has not washed away yet.
32|It starts to rain. Where should you ride?|In a car's tire track|In the center of the lane|At the edge of the road|The left tire track is often best.
32|Which brakes should you use on a slippery road?|Both, gently|Only the rear|Neither|The front brake still works. Squeeze it gradually so the wheel does not lock.
32|What collects in the center of a lane?|Oil and other vehicle fluids|Gravel and dirt|The best grip|Be careful where you put your foot down when you stop.
32|Where do dirt and gravel collect?|Along the sides of the road, especially on curves and ramps|In the center of the lane|Only on dirt roads|Slow down before you reach them.
32|Where does ice tend to form first?|Low or shaded spots, bridges and overpasses|Sunny, open roads|Busy city streets|Wet leaves are just as slippery.
32|Which of these gets slick when wet?|Painted lines, steel plates and manhole covers|Dry asphalt|Only dirt roads|Brick crosswalks are slippery too.
32|What should you avoid on any slippery surface?|Sudden changes in speed or direction|Looking far ahead|Riding in the tire tracks|Be smooth when you speed up, shift, turn and brake.
33|How should you cross railroad tracks that cross your path?|Ride straight within your lane|Swerve to hit them at exactly 90 degrees|Ride along them, then edge over|Turning to hit them head-on can carry you into another lane.
33|Tracks run in the same direction as you. How do you cross them?|At an angle of at least 45 degrees, with a quick, sharp turn|By edging across slowly|By braking on top of the rail|Edging over can catch your tires and throw you off balance.
33*|Your bike weaves on a metal bridge grating. What should you do?|Relax, hold a steady speed and ride straight across|Zigzag to find grip|Brake hard with both brakes|The wandering feeling is usually not dangerous. Zigzagging is.

#mech
34|How will you most likely notice a flat tire?|The bike handles differently|You hear a loud bang|A warning light comes on|You will seldom hear a tire go flat.
34|The steering suddenly feels heavy. What is likely wrong?|The front tire is flat|The rear tire is flat|The chain is loose|A front flat is especially dangerous because it affects your steering.
34|The back of the bike jerks or sways. What is likely wrong?|The rear tire is flat|The front tire is flat|The mirrors are loose|Hold the grips, ease off the throttle, and keep straight.
34|A tire goes flat and you need to brake. Which brake should you use?|The one on the tire that is not flat|The one on the flat tire|Neither one, ever|Only if you are sure which tire it is. Apply it gradually.
34*|Your throttle is stuck and twisting it does not free it. What now?|Hit the engine cut-off and pull in the clutch|Shift to a higher gear|Brake and keep the clutch out|Do both at the same time to take power away from the rear wheel.
34|What causes most wobbles?|Bad loading, wrong accessories or wrong tire pressure|Riding too slowly|Cold weather|Move heavy loads lower and farther forward, or lighten them.
35|The bike starts to wobble. What should you do?|Hold firmly and close the throttle gradually|Speed up to ride out of it|Brake hard|Do not fight it, and do not brake. Move your weight forward and down.
35|Your chain slips when you speed up. What should you do?|Pull off and check the chain and sprockets|Shift up and keep going|Pour water on it|It may need tightening or replacing. A chain that breaks can lock the rear wheel.
35|You suddenly have no power to the rear wheel. What likely happened?|The chain or belt broke|The front tire went flat|The headlight failed|Roll off the throttle and brake to a stop.
35|What usually causes an engine to seize?|Low oil|Too much fuel|A full battery|The first sign may be lost power or a change in sound.
35|The engine is starting to seize. What should you do first?|Squeeze the clutch|Shift down|Open the throttle|That frees the rear wheel from the engine. Then pull off and check the oil.
35|An animal is ahead and you are in traffic. What should you do?|Stay in your lane|Swerve across lanes|Stop in the road with no warning|Do what you safely can to avoid it, but do not leave your lane in traffic.
35|Something hits your face shield. What should you do?|Keep your eyes on the road and your hands on the bars|Wipe it right away with your left hand|Close your eyes and brake|Pull off when it is safe, then fix it.
35|Which vehicles should you not follow closely?|Trucks that may drop debris|Electric cars|Other motorcycles|Dump trucks, trash trucks, farm vehicles and anything being towed can drop loose items.
36|What should you check before pulling onto the shoulder?|That it is firm enough to ride on|That it is downhill|That other bikes are parked there|Signal first, slow way down if it looks soft, and park as far off the road as you can.

#load
36|Who should carry passengers or heavy loads?|Experienced riders|Any licensed rider, from day one|Only riders with a large bike|The weight changes how the bike handles, balances, speeds up and stops.
36|What does a passenger need on the bike?|A proper seat and their own footrests|A back rest|A second set of mirrors|You should not have to sit farther forward than usual.
37|When should a passenger get on?|After you start the engine|Before you start the engine|While the bike is rolling|Give full instructions first, even if they ride too.
37*|Where should a passenger sit?|As far forward as possible without crowding you|As far back as possible|Sideways on the seat|They should hold your waist, hips or belt.
37*|What should a passenger do with their feet at a stop?|Keep them on the footrests|Put them on the ground to help balance|Put them on the muffler|Feet stay up even when stopped, and away from hot and moving parts.
37|What should a passenger do in a turn?|Lean with you|Lean the other way|Sit perfectly upright|They should look over your shoulder in the direction of the turn.
37|How does a passenger change your stopping distance?|It gets longer|It gets shorter|It does not change|Start slowing sooner and leave more space.
38|When can a child ride as a passenger?|When their feet reach the footrests and they have proper gear|At any age, if held by an adult|Only in front of the rider|A full-face DOT helmet that fits is part of proper gear.
38*|Where should you put a load?|Over or in front of the rear axle|Behind the rear axle|Stacked high against the back rest|Weight behind the axle affects turning and braking and can cause a wobble.
38|How high should a load sit?|Low|As high as possible|Height does not matter|A high load raises the center of gravity and upsets your balance.
38|How should you pack saddlebags?|About the same weight on each side|All the weight on the left|All the weight on the right|An uneven load makes the bike drift.
38|What is best for tying down a load?|Elastic cords or nets|Rope|Tape|Rope stretches and knots come loose. Stop and check the load often.
39*|What is the best formation for a group on a straight road?|Staggered|Side by side|Single file, one bike length apart|It keeps the group close with space around each rider.
39|In a staggered group, how far behind the leader is the second rider?|One second|Three seconds|Half a second|The second rider is on the right side of the lane. The third is two seconds behind the leader, on the left.
40*|When should a group ride single file?|In curves, in turns, and entering or leaving a highway|On every straight road|Only when it rains|Riders need the whole lane to move.
39|Your group has more than four or five riders. What should you do?|Split into smaller groups|Ride in pairs|Block traffic to stay together|Small groups are easier for others to get around.
39|Where should new riders be in a group?|Just behind the leader|At the very back|Alone, ahead of the group|Experienced riders can then keep an eye on them.
39|The last rider in the group falls behind. What should everyone do?|Slow down a little|Speed up so they catch up|Stop in the lane|Use your mirrors to watch the rider behind you.
40|How should a staggered group pass a car?|One rider at a time|All together|In pairs|Each rider returns to the same spot and opens room for the next.
39|Can riders in a group ride beside each other?|No, never pair up|Yes, if they know each other|Yes, on the freeway|You would have nowhere to go to avoid a hazard.

#sober
41|About how fast does your body get rid of alcohol?|About one drink an hour|About three drinks an hour|About five drinks an hour|If you drink faster than that, alcohol builds up in your blood.
41|What counts as one drink?|12 oz of beer, 5 oz of wine, or 1.5 oz of liquor|16 oz of beer, 8 oz of wine, or 3 oz of liquor|Any drink in one glass|That is 5% beer, 12% wine and 80-proof liquor.
41|What mainly determines your blood alcohol level?|How much you drank, how fast, and your weight|The color of the drink|How used to drinking you feel|Food, fatigue and medicine can change the effect too.
41|How much alcohol can affect your riding?|As little as one drink|Three drinks or more|Only enough to put you over the limit|Riding takes more skill and attention than driving.
43|What is the legal blood alcohol limit at age 21 and over?|Below 0.08%|Below 0.10%|Below 0.15%|At 0.08% or higher it is illegal to ride, however sober you seem.
43|What blood alcohol level is illegal for riders under 21?|0.01% or higher|0.05% or higher|0.08% or higher|California has zero tolerance for under-21 drivers.
43|You had two drinks an hour ago and feel fine. What is the safest choice?|Do not ride|Ride slowly on side streets|Ride behind a friend|At least one drink is likely still in your blood.
43|On a long trip, how often should you stop for a break?|At least every two hours|Every five hours|Only when you need fuel|Riding is more tiring than driving.
43|About how many hours a day do experienced riders usually ride, at most?|Six|Ten|Fourteen|Fatigue affects your control of the bike.
43|What do stimulants do for a tired rider?|They wear off and leave you exhausted|They safely replace sleep|They improve your balance|You cannot concentrate once they wear off.

#road
speed|What is the Basic Speed Law?|Never drive faster than is safe for conditions|Always drive at the posted limit|Keep up with traffic at any speed|You can be cited under the posted limit if conditions call for less.
speed|What is the top speed limit on most California highways, unless posted?|65 mph|55 mph|75 mph|It is 55 mph on a two-lane undivided highway.
speed|What is the speed limit on a two-lane undivided highway, unless posted?|55 mph|65 mph|45 mph|The same 55 mph limit applies when towing a trailer.
laws1|What is the speed limit in a business or residential district, unless posted?|25 mph|35 mph|15 mph|Watch for lower posted limits near schools.
laws1|What is the speed limit within 500 feet of a school while children are outside?|25 mph|35 mph|40 mph|Some school zones are posted as low as 15 mph.
laws1|What is the speed limit at a blind intersection?|15 mph|25 mph|10 mph|The same 15 mph limit applies in alleys.
laws1|What is the speed limit in an alley?|15 mph|25 mph|5 mph|An alley is a road no wider than 25 feet.
laws1|You are near a railroad crossing and cannot see 400 feet down the tracks both ways. How fast can you go?|15 mph|25 mph|35 mph|It applies within 100 feet, unless gates, a signal or a flagman control the crossing.
laws1|How far back must you stop for a train?|At least 15 feet from the nearest track|At least 5 feet|At least 50 feet|Wait until the red lights stop flashing, even if the gate goes up.
laws1|A school bus ahead is flashing red lights. What must you do?|Stop until the lights stop flashing|Pass slowly on the left|Honk, then pass|You do not have to stop if the bus is across a divided or multilane highway.
laws1|How much space must you give a bicyclist when you pass?|At least three feet|At least one foot|At least ten feet|If you cannot give three feet, wait.
laws1|An ambulance with siren and lights comes up behind you. What should you do?|Pull to the right edge and stop|Speed up to stay ahead|Stop in your lane|If you are in an intersection, clear it first.
laws1|How far must you stay behind a fire engine with its siren on?|At least 300 feet|At least 100 feet|At least 50 feet|The same rule covers police cars and ambulances.
laws1|A tow truck is stopped ahead with flashing amber lights. What should you do?|Move over and slow down|Keep your lane and speed|Flash your high beams|The same goes for stopped emergency and road work vehicles.
laws1|How can you tell if a truck driver can see you?|Look for the side mirrors. If you cannot see them, the driver cannot see you|If you can see its rear tires, the driver can see you|If you are beside the trailer, the driver can always see you|Trucks have large blind spots on every side.
laws|What does a flashing red light mean?|Stop, then go when it is safe|Slow down without stopping|Wait for a green light|Treat it like a stop sign.
laws|What does a flashing yellow light mean?|Slow down and proceed with caution|Stop completely|The signal is broken, so go first|You do not have to stop.
laws|All the lights at an intersection are out. What should you do?|Treat it as an all-way stop|Go if you are on the larger road|Keep your speed|Stop, then go carefully when it is safe.
laws|Can you turn right on a red arrow?|No|Yes, after stopping|Yes, if no one is coming|You can turn right on a solid red light after stopping, unless a sign forbids it.
laws|Two vehicles reach an intersection with no signs at the same time. Who goes first?|The one on the right|The one on the left|The larger one|Whoever arrives first goes first. The right-hand rule breaks a tie.
laws|At a T intersection with no signs, who has the right-of-way?|Traffic on the through road|Traffic on the road that ends|Whoever is turning left|The road that ends must yield.
laws|Who has the right-of-way at an unmarked crosswalk?|Pedestrians|Vehicles|Whoever gets there first|Pedestrians have it in marked and unmarked crosswalks.
laws|Which way does traffic move in a roundabout?|Counter-clockwise|Clockwise|Either way|Yield to traffic already inside, and do not stop or pass.
laws|Two vehicles meet on a steep, narrow road. Who backs up?|The one going downhill|The one going uphill|The smaller one|The vehicle facing uphill has the right-of-way.
laws|What does a five-sided sign mean?|You are near a school|No passing|Railroad crossing ahead|Slow down and stop for children in the crosswalk.
laws|A car is stopped at a crosswalk ahead of you. What should you do?|Do not pass it|Pass on the left|Pass on the right|It may be stopped for a person you cannot see.
nav|When can you cross double solid yellow lines?|To turn left into a driveway or make a U-turn|To pass a slow car|Any time the road is clear|Two sets of double lines two or more feet apart are a barrier. Never cross those.
nav|How far can you drive in a center left turn lane?|200 feet|500 feet|There is no limit|Use it only for left turns and U-turns, never for passing.
nav|When can you enter a bike lane to turn right?|Within 200 feet of the turn|Within 500 feet of the turn|Never|Check for bicyclists in your blind spot first.
nav|When must you let traffic behind you pass on a two-lane road?|When five or more vehicles are following you|When two vehicles are following you|Only at night|Use a turnout when passing is unsafe and you are going slowly.
nav|When can you turn left on a red light?|From a one-way street onto a one-way street|From any left turn lane|Never|Stop first, yield, and check that no sign forbids it.
nav|In a residential area, when can you make a U-turn?|When no vehicle is within 200 feet|When no vehicle is within 50 feet|Any time|You also need to see clearly for 200 feet both ways.
nav|How far from a freeway exit should you signal?|About 400 feet, or five seconds|About 50 feet|Only once you are on the ramp|Move over one lane at a time.
nav|What should your speed be when you merge onto a highway?|At or near the speed of traffic|About 20 mph slower|Under 45 mph|Highway traffic has the right-of-way.
park|What does a red curb mean?|No stopping, standing or parking|Loading only|Short-term parking|Buses may stop at a red zone marked for them.
park|What does a white curb mean?|Stop only to pick up or drop off passengers|Park for a limited time|Load freight|Green is limited-time parking. Yellow is loading.
park|How far from a fire hydrant must you park?|At least 15 feet|At least 5 feet|At least 30 feet|The same distance applies to a fire station driveway.
park|How close to a crosswalk can you park, in general?|No closer than 20 feet|No closer than 5 feet|Right up to the line|It is 15 feet where the curb is extended.
safe|Which headlights should you use in fog, rain or snow?|Low beams|High beams|Parking lights|High beams reflect back at you in fog.
safe|How much should you slow down on a wet road?|5 to 10 mph|20 to 30 mph|Not at all|Cut your speed by half on packed snow, and to 5 mph or less on ice.
safe|Your vehicle starts to hydroplane. What should you do?|Slow down gradually without braking|Brake hard|Speed up|Sudden braking can make you lose control.
safe|Lights from an oncoming car blind you. Where should you look?|Toward the right edge of your lane|Straight at the lights|At your dashboard|Watch the other car from the corner of your eye.
dui|You are arrested for DUI and refuse a chemical test. What happens?|Your license is suspended or revoked|Nothing, it is optional|You only pay a fine|By driving in California you have already consented to testing.
dui|Where can you carry an open container of alcohol?|In the trunk|In the glove box|On the passenger seat|Keep it where passengers do not sit. Sealed and unopened is fine.
dui|How long does a DUI conviction stay on your record?|10 years|3 years|1 year|Another DUI in that time can bring added penalties.
ins|What is the minimum insurance for injury or death of one person?|$30,000|$15,000|$100,000|The full minimum is $30,000 per person, $60,000 per collision and $15,000 for property.
ins|You hit a parked car and cannot find the owner. What must you do?|Leave a note and report it to law enforcement|Leave, if the damage is small|Wait 24 hours, then call DMV|The note needs your name, phone number and address.
laws2|How many points in 12 months can get your license suspended?|4|2|10|It is also 6 points in 24 months, or 8 in 36.
speed|Can you text while stopped in traffic, holding your phone?|No|Yes, at red lights|Yes, on side streets|Handheld use while driving is illegal. A mounted phone allows a single tap or swipe.
`;
window.TOPICS = {
  gear: 'Helmet and gear', lic: 'License and law', bike: 'Checking the bike', ctrl: 'Braking, shifting, turning',
  lane: 'Lane position and space', see: 'Seeing and being seen', avoid: 'Emergency moves and curves',
  surf: 'Slippery and rough roads', mech: 'When something breaks', load: 'Passengers, cargo, groups',
  sober: 'Alcohol and fatigue', road: 'Road rules (car test)'
};
(function () {
  const H = 'https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/';
  const ROAD_PAGES = { nav: 'navigating-the-roads', park: 'navigating-the-roads-cont1', laws: 'laws-and-rules-of-the-road', laws1: 'laws-and-rules-of-the-road-cont1', laws2: 'laws-and-rules-of-the-road-cont2', safe: 'safe-driving', speed: 'safe-driving-cont2', dui: 'alcohol-and-drugs', ins: 'financial-responsibility-insurance-requirements-and-collisions' };
  const NAMES = { nav: 'Section 6', park: 'Section 6', laws: 'Section 7', laws1: 'Section 7', laws2: 'Section 7', safe: 'Section 8', speed: 'Section 8', dui: 'Section 9', ins: 'Section 10' };
  let topic = '';
  window.QUESTIONS = window.BANK.trim().split('\n').reduce((out, line) => {
    line = line.trim();
    if (!line) return out;
    if (line[0] === '#') { topic = line.slice(1); return out; }
    const [ref, q, a, w1, w2, why] = line.split('|');
    const key = ref.replace('*', ''), road = topic === 'road';
    let h = 5381; for (const c of q) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0;
    out.push({ id: h.toString(36), topic, q, a, wrong: [w1, w2], why, sample: ref.includes('*'),
      src: road ? 'Driver’s Handbook, ' + NAMES[key] : 'Motorcycle Handbook, p. ' + key,
      url: road ? H + ROAD_PAGES[key] + '/' : 'https://www.dmv.ca.gov/portal/file/motorcycle-driver-handbook-pdf/#page=' + (+key + 5) });
    return out;
  }, []);
})();
