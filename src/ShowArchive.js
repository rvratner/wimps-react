import { useState } from "react";

const archive = [
  {
    year: "2026",
    shows: [
      <>10/30 @ Sunset (Den Tapes Halloween Bash, all covers)</>,
      <>7/9 @ Sunset w/ Love in Hell, DJ Martin Douglas</>,
      <>6/13 @ Clockout w/ Clorox Girls, Emi Pop</>,
    ],
  },
  {
    year: "2025",
    shows: [
      <>12/9 @ Sunset w/ Pitschouse, Mark Robinson</>,
      <>11/1 @ KEXP Gathering Space (live on Audioasis)</>,
      <>9/13 @ Add-a-Ball w/ Teenage Toad, M.O.S.S.</>,
      <>8/26 @ Clockout w/ Hunx and His Punx</>,
      <>8/15 @ New Frontier (Tacoma)</>,
      <>6/14 @ Georgetown Carnival w/ FootOx, Black Dawg</>,
      <>5/22 @ Billiard Hoang w/ The Geros, Fugitive Bubble</>,
      <>4/20 @ Baba Yaga w/ Sux, The Gobs (Palestine benefit)</>,
      <>2/26 @ Madame Lou's w/ Jon Spencer</>,
    ],
  },
  {
    year: "2024",
    shows: [
      <>11/16 @ Sunset w/ Telehealth</>,
      <>10/7 @ Neumos w/ Tropical Fuck Storm, Michael Beach</>,
      <>8/30 @ Kraken w/ Night Court, SPELLS</>,
      <>
        8/18 @ Mezzfest (Mezzanotte) w/ Quid Quo, Blast Cells, Scott Yoder,
        Dim Desires
      </>,
      <>7/26 @ Lucky Dime (Everett) w/ Telekinesis, Oliver Elf Army</>,
      <>
        7/20 @ Clockout w/ The Pharmacy, Conor Kiley and The Raw Dawgs, Sux
      </>,
      <>5/22 @ Billiard Hoang w/ Itchy and the Nits</>,
      <>
        5/17 @ Darrell's Tavern (Shoreline) w/ Trash Sound Conglomerate,
        Titanic 2
      </>,
      <>5/11 @ KEXP Gathering Space w/ Lysol, Dead Bars</>,
      <>4/1 @ Sunset w/ Marnie Stern</>,
      <>3/21 @ Spanish Ballroom (Tacoma) w/ Marnie Stern, Miscomings</>,
      <>1/25 @ Sonic Boom</>,
    ],
  },
  {
    year: "2023",
    shows: [
      <>
        11/18 @ Youngstown Cultural Arts Center w/ Beautiful Freaks, OK Bucko
      </>,
      <>11/4 @ The Fixin' To (PDX) w/ Mini Blinds, Scorch</>,
      <>10/13 @ Clockout w/ Hell Baby, Debt Rag, Rat Queen</>,
      <>9/2 @ Bumbershoot</>,
      <>8/12 @ Seward Park Amphitheater w/ Soft Eyes</>,
      <>6/24 @ Wallingford Porchfest</>,
      <>5/28 @ Tractor Tavern w/ Soft Boiled, Catch Rabbit</>,
    ],
  },
  {
    year: "2022",
    shows: [
      <>8/14 @ Seward Park Amphitheater w/ Tissue</>,
      <>7/18 @ Add a Ball Records</>,
    ],
  },
  {
    year: "2019",
    shows: [
      <>7/19 @ Cha Cha (Capitol Hill Block Party)</>,
      <>4/20 @ The Liquor Store, w Clarke and the Himselfs</>,
      <>3/1 @ Southgate Roller Rink w/ Dyed, the Middle Ages</>,
    ],
  },
  {
    year: "2018",
    shows: [
      <>12/12 @ Highline w/ Dyed, Clean Lines</>,
      <>11/09 @ Off Beat Music Fest (Reno)</>,
      <>11/03 @ Central Saloon w/ Lithics, Courtney and the Crushers</>,
      <>10/06 @ Rolling Bay Hall w/ Happy Times Sad Times</>,
      <>9/29 @ Modest Music Fest (Moscow, ID)</>,
      <>9/21 @ Sunset w/ Savak, Hurry Up</>,
      <>8/31 @ Bumbershoot w/ Ludacris</>,
      <>8/25 @ Camp Daze (Missoula)</>,
      <>8/24 @ The Bartlett w/ Bad Motivators, Itchy Kitty</>,
      <>8/11 @ Alphaville w/ Monograms, Human People, Patio</>,
      <>
        8/10 @ Berlin w/ Ellen and the Degenerates, High Pony (
        <a href="https://nymag.com/arts/all/to-do-2018-08-06/">preview</a>)
      </>,
      <>8/09 @ Boot & Saddle w/ Sky Farm, RunHideFight</>,
      <>8/08 @ Black Cat (DC) w/ Bacchae</>,
      <>8/07 @ Pinhook w/ Le Weekend</>,
      <>8/06 @ Fond Objects Records (Nashville) w/ Peachy, Joybomb</>,
      <>8/05 @ Pioneer (Indianapolis, IN) w/ Chives</>,
      <>8/04 @ Milf Crate, Aurora w/ Draculas</>,
      <>8/03 @ Beat Kitchen w/ Jollys, The Bingers, Speed Babes</>,
      <>8/02 @ Soda Bar (SD) w/ Keepers, Miss New Buddha</>,
      <>8/01 @ The Hi Hat (LA) w/ Maniac, Lunch Lady</>,
      <>7/31 @ Hard to Find (Goleta, CA) with Sweet Reaper, Share</>,
      <>7/30 @ Boo Boo Records (SLO)</>,
      <>7/29 @ Crepe Place (Santa Cruz) with Preening</>,
      <>
        7/28 @ Thee Parkside (SF) w/ Preening, States of Nature, Fuckwolf
      </>,
      <>
        7/27 @ Cafe Colonial (Sacramento) w/ Woolen Men, Boy Romeo, Meiocre
        Cafe
      </>,
      <>7/19 @ Sonic Boom</>,
      <>7/14 @ Clockout with Sleepover Club, Fabulous Downy Brothers</>,
      <>7/13 @ Mississippi studios with Ghost Ease, Moped Grooves</>,
      <>5/12 @ St John's Bizarre (PDX)</>,
      <>4/20 @ Lucky Liquor w/ Woolen Men, Versing, Xurs</>,
      <>
        3/24 @ Linen (Boise, Id) w/ Horse Feathers, Kinski, Cindy Wilson
      </>,
      <>3/23 @ The Observatory w/ Tissue, Kinski, Peru Resh</>,
      <>2/25 @ Black Lodge w/ Tissue</>,
    ],
  },
  {
    year: "2017",
    shows: [
      <>
        12/23 @ Hard Rain (Osaka, JP) w/ Boys Order, Alcohol Apology,
        manchester school≡, Foodie
      </>,
      <>12/22 @ Pot (Nishiwaki, JP) w/ Fashion Keys</>,
      <>
        12/21 @ Negi/Posi (Kyoto, JP) w/ Back To Basics, SANHOSE, Cosmicos
      </>,
      <>12/19 @ Ripple (Nagoya, JP) w/ NicFit, Social Porks</>,
      <>12/18 @ Fever (Tokyo, JP) w/ Noodles, Foodie</>,
      <>12/17 @ Kirchherr (Hamamatsu, JP) w/ Foodie, Fashion Keys</>,
      <>
        12/16 @ Helluva Lounge (Kobe, JP) w/ Antonio Three, Catholic
        Girlfriends
      </>,
      <>10/13 @ Black Lodge w/ The Trashies, Clarko, The Carols</>,
      <>9/14 @ Werewolf Vacation w/ Do Normaal, Mr. Wrong</>,
      <>8/26 @ The Know (PDX) with Mascaras, Blesst Chest</>,
      <>8/10 @ Pacific Science Center w/ Big Bite (Laser Wimps!)</>,
      <>
        7/15 @ American Leigon (PDX) w/ Patsy's Rats, Hornet Leg, Mini Blinds,
        Conditioner w/
      </>,
      <>6/24 @ Transitions (Tampa) w/ Seafang, NMBRS, Sallow</>,
      <>
        6/23 @ Will's Pub (Orlando) w/ Tight Genes, Problem Packs, Radicalized
        Youth
      </>,
      <>6/22 @ El Rocko Lounge (Savannah) w/ The Gumps</>,
      <>6/21 @ The Earle (Atlanta) w/ Beiji</>,
      <>6/20 @ Siberia (Nola) w/ Black Abba, Ghost Coast</>,
      <>6/19 @ Walter's Downtown (Houston) w/ Clare, Bask</>,
      <>6/18 @ Cheer Up Charlies (Austin) w/ Miranda, Nike</>,
      <>6/3 @ Lucky Liquor with Woolen Men, Honey Bucket, Last Picks</>,
      <>5/13 @ Upstream music fest</>,
      <>4/9 @ Ren Fayre w/ Lithics</>,
      <>4/8 @ Funhouse w/ Great Spiders, Feed</>,
      <>
        2/23 @ Cha Cha, DIY benefit w/ Great Spiders, Dead Bars, Patsys Rats
      </>,
      <>
        2/4 @ Vera Project for Girls That Shred benefit w/ Kimya Dawson,
        Acapulco Lips{" "}
      </>,
      <>1/28 @ Timber Music Fest (Levenworth) w/ Thermals</>,
      <>1/20 @ Barboza with Tacocat, Black Tones</>,
      <>1/20 @ KEXP Give Peace a Chance Live Stream</>,
    ],
  },
  {
    year: "2016",
    shows: [
      <>
        12/10 @ Spare Room for Kill Rock Stars Holiday Show w/ Kinski, Deep
        Fried Bookie Band
      </>,
      <>
        11/4 @ Black Lodge for Punk the Vote w/ for Macefield Music Fest w/
        SSDD, Nail Polish, Malidont
      </>,
      <>10/22 @ Eastern Oregon Film Festival</>,
      <>10/1 @ Tractor for Macefield Music Fest</>,
      <>8/20 @ The Observator (Spokane) w/ S1UGS, Peru Resh</>,
      <>8/19 @ The Spare Room (PDX) w/ Kindski, Lithics</>,
      <>8/18 @ Chop Suey w/ Kinski, Lithics</>,
      <>7/11 @ The Crocodile w/ Boss Hog</>,
      <>7/2 @ The Boreal (Eugene, OR) w/ VCR, Critical Shakes</>,
      <>7/1 @ Thee Parkside (SF) w/ Violence Creeps, Baus, Mane</>,
      <>6/30 @ Fatte Alberts Pizza Co (Hanford, CA) w/ Sci Fi Capers</>,
      <>6/29 @ Soda Bar (SD) w/ w/ Katie Von Schleicher</>,
      <>6/28 @ Ham and Eggs w/ Maniac(LA)</>,
      <>6/27 @ Hot Tub Show with Kristen(LA)</>,
      <>6/26 @ Press Club (Sacramento) w/ Grave Lake, Boy Romeo</>,
      <>
        6/25 @ Holland Project (Reno) w/ Arizona Young, Moons of Vega
      </>,
      <>
        6/24 @ American Legion (PDX) with Mope Grooves, Honey Bucket and
        Marcy's Band
      </>,
      <>6/4 @ Bridgetown Comedy Fest w/ Thermals</>,
      <>5/29 @ Sasquatch w/ The Cure, Mac Demarco</>,
      <>5/27 @ Werewolf Vacation w/ Pony Time, Numerators</>,
      <>5/14 @ Cockpit w/ SSDD, Dark/Light</>,
      <>5/12 @ Neumos w/ The Thermals, Dude York</>,
      <>4/24 @ Chop Suey w/ Pony Time, Night Boss</>,
      <>4/9 @ Reeds (Chicago) w/ Today's Hits &amp; Bingers</>,
      <>
        4/8 @ UFO Factory Barn (Detroid) w/ Brothels, Sneaky Creeps, Primativ
        Parts
      </>,
      <>
        4/7 @ Silver Dollar Room (Toronto) w/ Hobo Lord, New Enchanters, &amp;
        Bards
      </>,
      <>4/6 @ Makespace (Harrisburg) w/ Deletions</>,
      <>
        4/5 @ Windup Space (Baltimore) w/ Ed Schrader's Music Beat, Jaill
        &amp; Abroad
      </>,
      <>
        4/4 @ The Nest (Philadelphia) w/ Minor Setbacks, Forest Ranger
      </>,
      <>
        4/3 @ Out of the Blue Too (Cambridge) w/ Gravel &amp; Half Sour
      </>,
      <>4/2 @ Berlin (NY) w/ Jounce, Washer</>,
      <>
        4/1 @ Silnent Barn (NY) Music Fest (ID) w/ WALL, Parlor Walls,
        Nonsense
      </>,
      <>3/26 @ Treefort Music Fest (ID) w/ Built to Spill, others</>,
      <>
        3/25 @ Black Lodge w/ Stickers, VHS, Casual Hex, Stucko, Tokyo
      </>,
      <>
        2/19 @ Neumos w/ Moby (DJ Set), Grace Love and the True Loves. KEXP
        Benefit
      </>,
      <>
        2/13 @ Obsidian (Oly) w/ Fabulous Downey Brothers, UK Gold, Falling
        Over
      </>,
      <>1/30 @ Columbia City Theather w/ Mommy Long Legs, Boyfriends</>,
      <>1/22 @ Real Art Tacoma (Tacoma) w/ Free Throw, Dude York</>,
    ],
  },
  {
    year: "2015",
    shows: [
      <>12/18 @ Neumos Psychedelic Holiday Freakout w/ No Age, SSDD</>,
      <>12/12 @ The Spare Room w/ Kinski, Deep Fried Boogie Band</>,
      <>12/11 @ The Funhouse w/ Thee Sgt. Major III, Sayonara</>,
      <>
        11/14 @ The Know (PDX) w/ Pale Angels, Hurry Up, Honey Bucket
      </>,
      <>
        11/13 @ Funhouse (Record Release) w/ Stickers, Boyfriends, Mom Butt (
        <a href="http://seattlemusicinsider.com/2015/11/17/wimps-celebrate-release-of-suitcase-at-the-funhouse/">
          pics
        </a>
        )
      </>,
      <>
        10/03 @ Lose Yr Mind Fest (PDX) w/ No Age, Gooch Palms, Tijuana
        Panthers
      </>,
      <>
        10/02 @ Chop Suey Childbirth, Universe People, Mommy Long Legs
      </>,
      <>
        08/29 @ Watercooler (Boise) w/ Bearcubbin, Fox Alive, Pony Time
      </>,
      <>
        08/28 @ Baby Bar (Spokane) w 66beat, Phlegm Fatale, Pony Time
      </>,
      <>
        08/27 @ SAM w/ Pony Time(
        <a href="https://www.google.com/url?sa=t&rct=j&q=&esrc=s&source=web&cd=7&cad=rja&uact=8&ved=0CD8QtwIwBmoVChMIlaDT6rrkyAIVzSuICh1BGwSh&url=http%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DeP4wBXs98ME&usg=AFQjCNGPjS6HqVRO73sYxiHkMBrwyguWbA&sig2=65fBYalipDGVlWfOmfiUpw&bvm=bv.106130839,d.cGU">
          video
        </a>
        |
        <a href="http://www.popthomology.com/2015/08/photos-video-wimps-pony-time-bill-and.html">
          pics
        </a>
        )
      </>,
      <>08/21 @ Musicfest NW (Portland) w/ Fucked Up, And And And</>,
      <>
        08/15 @ The Shanty Tavern (Eureka) w/ Monster Women, Pony Time
      </>,
      <>08/14 @ Hemlock (SF) w/ Male Gaze, Pony Time</>,
      <>08/13 @ Non plus ultra (LA) w/ Upset, Pony Time</>,
      <>08/12 @ Vinyl Bar (Oakland) w/ Stalls, Pieces</>,
      <>08/11 @ The Colony (Sacramento) w/ Blahns, Pony Time</>,
      <>08/10 @ Johnny Bs (Medford) w/ Iconoplasty, Pony Time</>,
      <>
        08/09 @ SMMR BMMR (PDX) w/ White Mystery, Guantanamo Baywatch
      </>,
      <>
        08/08 @ Pizza fest w/ White Mystery (
        <a href="https://www.google.com/url?sa=t&rct=j&q=&esrc=s&source=web&cd=3&cad=rja&uact=8&ved=0CCgQtwIwAmoVChMIwtWrjrTkyAIViKOICh3doArk&url=http%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DbiaRBg4xKB8&usg=AFQjCNEwBJNz-rLiC1HSuIPFlHqRwCPN7Q&sig2=TBl6LSUqZUneIKGXRBRObA&bvm=bv.106130839,d.cGU">
          video
        </a>
        |
        <a href="https://www.flickr.com/photos/mariannesp/sets/72157656886443330">
          pics
        </a>
        )
      </>,
      <>
        07/16 @ at Chop Suey w/ Spits, Gazebos (
        <a href="http://blog.kexp.org/2015/07/20/live-review-the-spits-with-wimps-and-gazebos-at-chop-suey-71615/">
          review
        </a>
        |
        <a href="https://www.flickr.com/photos/kexp/sets/72157655636696948/">
          pics
        </a>
        )
      </>,
      <>07/11 @ West Seattle Fest</>,
      <>06/27 @ Barboza w/ Eyelids, Phantom Ships</>,
      <>06/26 @ Frontier Room (PDX) w/ Eyelids, Phantom Ships</>,
      <>06/06 @ KEXP Community Partnership @ Sunset</>,
      <>05/09 @ The Future is 0</>,
      <>
        05/08 @ Rudy's Barber Shop (
        <a href="http://www.popthomology.com/2015/05/photos-wimps-rudys-barbershop-opening.html">
          review
        </a>
        )
      </>,
      <>
        04/18 @ Office Space w/ So Pitted, Dude York, Underpass, #Tits (
        <a href="https://www.flickr.com/photos/xdo_the_strandx/sets/72157649964749013">
          pics
        </a>
        )
      </>,
      <>04/01 @ The Crocodile w/ Jeff the Brotherhood</>,
      <>03/28 @ Turn Turn Turn (PDX) w/ G. Green, Landlines, Bricks</>,
      <>03/21 @ New Fronteirs (Tacoma)</>,
      <>02/21 @ Black Lodge w/ Nude Beach, Divers, Vats</>,
      <>02/19 @ Sunset w/ Coleen Green, Sonny 7 the Sunsets</>,
      <>02/14 @ Highline w/ Pierced Arrows, SSDD</>,
      <>01/25 @ Blue Moon w/ Woolen Men, G.Green</>,
      <>01/24 @ 4th Ave (oly) w/ Deep Creep, Hot Cops, Skates</>,
      <>01/23 @ Bunk Bar (Portland) w/ Woolen Men, G. Green</>,
      <>01/10 @ BlackLodge w/Chain & the Gang</>,
    ],
  },
  {
    year: "2014",
    shows: [
      <>12/12 @ Highline w/ The Dumps, Warning Danger</>,
      <>10/23 @ Sunset w/ Tripwires, Eyelids</>,
      <>09/22 @ Neumos w/ The Aislers Set, Childbirth</>,
      <>09/20 @ Hollow Earth Radio w/ Acapulco Lips, Big Crux</>,
      <>
        09/13 @ The Copper Owl (Victoria) w/ Maniac, The Flintettes, Minto
      </>,
      <>09/12 @ Biltmore Cabaret (Vancouver) w/ Flintettes, Maniac</>,
      <>08/30 @ Werewolf Vacation</>,
      <>08/16 @ Total Feset (MT)</>,
      <>08/15 @ Mural Amphitheater (SEA) KEXP Concerts at the Mural</>,
      <>08/13 @ Hemlock w/ Big Tits, Mane</>,
      <>08/12 @ Ham & Eggs (LA) w/ Gal Pals</>,
      <>08/11 @ Tower Bar w/ Bat Lords, The Burdens</>,
      <>08/10 @ House Party w/ Cumstain, Corners, Shark Toys</>,
      <>08/09 @ Night Light (OAK)</>,
      <>
        08/08 @ The Bus Stop (STK) w/ Monster Treasure, Beerwine, Kismit Aura
      </>,
      <>08/07 @ Bunk Bar (PDX) w/ Lunch, the Rad</>,
      <>
        08/03 @ Vibrations Fest (
        <a href="http://www.popthomology.com/2014/08/photos-fest-review-wimps-cairo-presents.html">
          review
        </a>
        )
      </>,
      <>07/23 @ Cha Cha Block Party</>,
      <>07/12 @ Addaball Records</>,
      <>06/21 @ Highline w/ Posse (Band Family Feud!)</>,
      <>05/31 @ Bob's Java Jive w/ Survival Knife (Tacoma)</>,
      <>05/30 @ Inlander Fest (Spokane)</>,
      <>05/25 @ SF Popfest w/ Terry Malts, Lunchbox, Zebras (SF)</>,
      <>05/24 @ Witch House w/ Zig Zags (Sacramento)</>,
      <>
        05/23 @ Casa Sandanista w/ Violence Creeps, Puzzled (Oakland)
      </>,
      <>05/10 @ Doe Bay Spring Festival</>,
      <>
        05/01 @ Highligh w/ Coconut Coolouts, Unnatural Helpers, Deep Creeps,
        Fe Fi Fo Fums
      </>,
      <>04/26 @ Signed fest (Bellingham) w/ Chastity Belt, Dude York</>,
      <>04/25 @ the vera project w/ so pitted and Bleeding Rainbow</>,
      <>04/12 @ heartland w/ the dumps, darling chemicalia</>,
      <>03/14 @ waids w/ sad horse</>,
      <>03/08 @ Victory w/ Marriage and Cancer</>,
      <>02/15 @ Highline</>,
      <>02/01 @ Java Jive w/ Grave Babies</>,
      <>01/31 @ Victory w/ Mantles</>,
      <>01/10 @ Cairo Art Gallery Expo 81</>,
      <>01/03 @ Chop Suey w/ The Spits and Sex Crime</>,
    ],
  },
  {
    year: "2013",
    shows: [
      <>12/13 @ Victory w/ Pelvis Wrestlies, Pony Time</>,
      <>11/01 @ Record Room (PDX) w/ Western Hymn</>,
      <>
        10/18 @ Chop Suey w/ Hunx and his Punx, Coconut Coolouts (
        <a href="http://www.seattleweekly.com/music/949443-129/hunx-butt-audience-band-punk-punx">
          review
        </a>
        |
        <a href="http://www.popthomology.com/2013/10/photos-videos-show-review-hunx-his-punx.html">
          pics
        </a>
        )
      </>,
      <>10/05 @ Highline w/ Pony Time, The Babies, Chastity Belt</>,
      <>09/20 @ Heartland w/ Prissey Clerks, Woolen Men</>,
      <>09/07 @ The Know (PDX) w/ Therapists</>,
      <>08/24 @ Portland - Record Room w/ Hurry Up, Woolen Men</>,
      <>
        08/23 @ Boise - The Shredder w/ First Borns, Gorcias, Fort Harrison
      </>,
      <>08/22 @ SLC - Burt's Tiki Lounge w/ Baby Ghosts</>,
      <>08/21 @ Denver at Rhinoceropolis w/ Pizza Time, Best Creeps</>,
      <>08/20 @ Omaha, NE - Slowdown w/ Coaxed</>,
      <>08/19 @ Kansas City, MI - Blarney Stone</>,
      <>08/18 @ Memphis, TN - Buckaneer</>,
      <>08/17 @ Nashville, TN - Foobar</>,
      <>
        08/16 @ Asheville, NC - Odditorium w/ Hot Mess Monster + more
      </>,
      <>08/15 @ Harrisonburg, VA- Crayola</>,
      <>
        08/14 @ Baltimore - GW w/ Goldenwest, Widows Watch, Blackwolf Beach
      </>,
      <>08/13 @ Philly - Kung Fu Necktie</>,
      <>
        08/12 @ New York - Cakeshop w/ Numerators, Butter the Children, Wierd
        Fantasy
      </>,
      <>08/11 @ Kingston, NY - BSP Lounge w/ Kitty Little</>,
      <>08/10 @ New York - Silent Barn, East Village Radio</>,
      <>
        08/08 @ Detroit - PJ's Lager House w/ Tyvek, Sros Lords, Growing Pains
      </>,
      <>08/07 @ Chicago - Wally's World</>,
      <>
        08/06 @ Milwaukee - Quarters Rock N Roll Palace w/ Heartthrob, Pressy
        clerks
      </>,
      <>08/05 @ Minneapolis - Hexagon Bar w/ Gospel Gossip</>,
      <>08/04 @ Fargo - Aquarium</>,
      <>
        08/03 @ Missoula - Ole Beck VFW 209 w/ The Low Ballers, Cain & Fable
      </>,
      <>08/02 @ Portland - SMMR BMMR</>,
      <>07/28 @ Chop Suey - Off the Block Party</>,
      <>06/30 @ Brotherhood (OLY) w/ Western Hymn</>,
      <>06/28 @ The Comet w/ Indian Wars</>,
      <>
        06/22 @ 1234 Go! (Oak) w/ Courtney and the Crushers, Straight Crimes
      </>,
      <>06/21 @ Luigis (SAC) w/ Satan Wriders, Nacho Business</>,
      <>05/14 @ Record Room (PDX) w/ Big Black Cloud, The Bugs</>,
      <>04/25 @ Neumo's w/ The Thermals, La Luz</>,
      <>04/12 @ Slabtown Bender (PDX)</>,
      <>04/06 @ Blue Moon w/ Chastity Belt, Dude York</>,
      <>
        03/29 @ The Black Lodge w/ The Fuzz (Ty Segall), Unnatural Helpers
      </>,
      <>
        03/16 @ The Penumbra Beer Fest w/ Tacocat, Champagne Champagne,
        Pleasureboaters
      </>,
      <>02/16 @ The Crocodile w/ The Orwells, Grim Smiley</>,
      <>
        02/09 @ Columbia City Theatre w/ Eighteen Individual Eyes, Let's Get
        Lost (<a href="http://www.youtube.com/watch?v=klq8IL-AcMI">vid</a>)
      </>,
      <>
        01/26 @ Black Lodge w/ Trashies, Stickers, Big Eyes (
        <a href="http://www.flickr.com/photos/mariannesp/sets/72157632629401522/">
          pics
        </a>
        )
      </>,
      <>
        01/12 @ Northern w/ Maxines (
        <a href="http://krecs.com/photos/maxines-at-northern-olympia/">
          pics
        </a>
        )
      </>,
      <>01/11 @ The Know w/ Woolen Men</>,
      <>
        01/05 @ Tractor w/ Don't Talk to the Cops (KEXP Audioasis Benefit
        Show) (
        <a href="http://www.flickr.com/photos/kexp/8370068738/in/set-72157632489809747/">
          pics
        </a>
        )
      </>,
    ],
  },
  {
    year: "2012",
    shows: [
      <>12/31 @ Comet w/ Haunted Horses, Monogamy Party</>,
      <>12/22 @ Chop Suey w/ The Pharmacy</>,
      <>12/15 @ Live on KEXP's Audioasis (6:30pm)</>,
      <>10/20 @ Funhouse w/ Pleasureboaters</>,
      <>
        10/07 @ Neptune w/ Thee Oh Sees, Sic Alps (
        <a href="http://lineout.thestranger.com/lineout/archives/2012/10/04/wimps-things-could-be-worse">
          preview1
        </a>
        <a href="http://www.thestranger.com/seattle/underage/Content?oid=14913394">
          preview2
        </a>
        |
        <a href="http://www.flickr.com/photos/mariannesp/sets/72157631735507952/">
          pics
        </a>
        )
      </>,
      <>10/06 @ House Party w/ Ubu Roy, Shark Toys</>,
      <>10/05 @ Old Redmond Firehouse w/ DTTTC</>,
      <>
        09/28 @ Funhouse w/ Unnatural Helpers, Stickers (
        <a href="http://lineout.thestranger.com/lineout/archives/2012/10/02/pizza-shirt-guy-some-shows-i-saw-on-friday#more">
          review
        </a>
        )
      </>,
      <>09/15 @ Fuck Dungeon (Davis) w/ Godspeed 209, Yi, Naomi Punk</>,
      <>
        09/14 @ Brick and Mortar Club (SF) w/ The Zeros, Midnight Snaxxx
      </>,
      <>
        09/12 @ Chop Suey w/ Grass Widow, Plaided (
        <a href="http://endlessgreyskies.tumblr.com/post/32004580779/the-wimps-and-grass-widow-at-chop-suey-on#notes">
          pics
        </a>
        )
      </>,
      <>08/26 @ Cha Cha w/ G. Green, Screature, Universe People</>,
      <>08/18 @ The Northern (Olympia) w/ The Maxines, guests</>,
      <>08/17 @ 1234 Go! Records (Oakland) w/ The Mallard, Uzi Rash</>,
      <>08/16 @ Thee Parkside (SF) w/ The Mallard, Big Drag</>,
      <>
        08/15 @ Burger Records (Fullerton) w/ Shark Toys, Magic Trash
      </>,
      <>08/14 @ Bar 11 (SD) w/ Teenage Burritos, The Bertos</>,
      <>
        08/13 @ C.A.F.E. Infoshop (Fresno) w/ Glamour Tronic, Sci-Fi Caper,
        Werebear
      </>,
      <>08/12 @ Clark's House (Reno) w/ Surf Curse</>,
      <>
        08/11 @ Hemlock (SF) w/ Dikes of Holland, Lovely Bad Things, Golden
        Pelicans
      </>,
      <>
        08/10 @ The Townhouse (Sacramento) w/ Bad Daddies, Godspeed 209
      </>,
      <>08/09 @ Backspace (PDX) w/ Pink Slime, Little Pilgrims</>,
      <>08/02 @ Funhouse (Pizzafest) w/ Shannon and the Clams</>,
      <>
        07/19 @ Crocodile w/ The Intelligence, Unnatural Helpers, DREAMSALON (
        <a
          rel="noreferrer"
          href="http://www.flickr.com/photos/mariannesp/sets/72157630674309770/"
        >
          pics
        </a>
        &nbsp;|&nbsp;
        <a href="http://lineout.thestranger.com/lineout/archives/2012/07/20/wimps-pass-the-pro-stage-challenge">
          review1
        </a>
        ,&nbsp;
        <a href="http://gtr1ab.wordpress.com/2012/07/19/solid-state-2/">
          review2
        </a>
        ,&nbsp;
        <a href="http://open.salon.com/blog/mariannesp/2012/07/22/photos_the_intelligence_everybodys_got_it_easy_but_me_album_release_show_w_unnatural_helpers_dream_salon_wimps_seattle_71912">
          review3
        </a>
        )
      </>,
      <>
        07/09 @ Funhouse w/ The Mallard, Stickers, Christmas (
        <a
          rel="noreferrer"
          href="http://www.flickr.com/photos/invisiblehour/sets/72157630510142718/"
        >
          pics
        </a>
        )
      </>,
      <>07/08 @ Doug Fir (PDX) w/ The Mallard</>,
      <>06/08 @ Rendezvous with Wax Idols, White Lung</>,
      <>06/09 @ Logan's Pub (Victoria, BC) w/ The Maxines</>,
      <>07/08 @ Doug Fir (PDX) w/ The Mallard</>,
      <>
        06/09 @ Earthquake Shake w/ The Maxines, Bad Channels, Teledrome
        (Victoria)
      </>,
      <>06/08 @ Rendezvous with Wax Idols, White Lung</>,
      <>05/04 @ Funhouse w/ Grave Babies, Posse, Haunted Horses</>,
      <>
        04/28 @ Sonic Reducer (KEXP) (
        <a
          rel="noreferrer"
          href="http://soundcloud.com/rachelratner/wimps-live-on-kexp"
          target="_blank"
        >
          listen!
        </a>
        )
      </>,
      <>04/14 @ Rendezvous with Broken Nobles, Ziskis, Fuzzy Cloaks</>,
      <>04/05 @ Squeak and Squawk Fest (tacoma)</>,
      <>
        03/31 @ HER Magma Fest (
        <a
          rel="noreferrer"
          href="http://www.flickr.com/photos/invisiblehour/sets/72157629356092818/with/7037354143/"
          target="_blank"
        >
          pics
        </a>
        )
      </>,
      <>
        02/10 @ Black Lodge w/ SPURM, Uzi Rash, Unnatural Helpers (
        <a rel="noreferrer" href="http://bit.ly/zvAKb9" target="_blank">
          show preview
        </a>
        )
      </>,
      <>02/09 @ UW w/ Orca Team, Feet</>,
      <>01/13 @ Rendezvous w/ MK Speedial, Ships</>,
      <>
        01/07 @ Funhouse w/ Big Eyes, The Burns, Jaguar Paw (
        <a
          rel="noreferrer"
          href="http://www.flickr.com/photos/invisiblehour/sets/72157628787852155/"
        >
          pics
        </a>
        )
      </>,
    ],
  },
  {
    year: "2011",
    shows: [
      <>12/09 @ Rendezvous w/ Shimmering Stars, Orca Team</>,
      <>11/19 @ The Alleyway w/ Perpetual Ritual, Little Pilgrims</>,
      <>
        11/10 @ Funhouse with Wax Idols, Terry Malts (
        <a href="http://finestkiss.wordpress.com/2011/11/13/wax-idols-terry-malts-and-wimps-at-the-funhouse/">
          show review
        </a>
        &nbsp;|&nbsp;
        <a href="http://www.youtube.com/watch?v=h_4hfViHwoc">vid</a>)
      </>,
      <>
        10/29 @ Keith's Party (
        <a href="http://lineout.thestranger.com/lineout/archives/2011/10/31/the-people-with-the-masks-halloween-2011">
          show review
        </a>
        )
      </>,
    ],
  },
];

// Plain text of a show entry, for searching. Walks the JSX so shows can keep
// their links while the search matches only the visible text.
function textOf(node) {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  return textOf(node.props?.children);
}

const normalize = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ");

// Without spaces and punctuation, so "clock out" and "Clock-Out" find "Clockout".
const compact = (s) => s.replace(/[^a-z0-9]/g, "");

const searchable = archive.map(({ year, shows }) => ({
  year,
  shows: shows.map((show) => {
    const text = normalize(textOf(show));
    return { show, text, flat: compact(text) };
  }),
}));

export default function ShowArchive() {
  const [query, setQuery] = useState("");
  const terms = normalize(query).trim().split(" ").filter(Boolean);
  const flatQuery = compact(normalize(query));
  const isMatch = ({ text, flat }) =>
    terms.every((t) => text.includes(t)) ||
    (flatQuery !== "" && flat.includes(flatQuery));
  const years = searchable
    .map(({ year, shows }) => ({
      year,
      shows: shows.filter(isMatch),
    }))
    .filter(({ shows }) => shows.length > 0);
  const matches = years.reduce((n, { shows }) => n + shows.length, 0);

  return (
    <div className="show-archive">
      <h2>Show Archive</h2>
      <div className="archive-search">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search venues and bands"
          aria-label="Search past shows by venue or band"
        />
        {terms.length > 0 && (
          <p className="archive-search-count" aria-live="polite">
            {matches === 0
              ? "No shows match."
              : `${matches} show${matches === 1 ? "" : "s"}`}
          </p>
        )}
      </div>
      {years.map(({ year, shows }) => (
        <section key={year}>
          <h3>{year}</h3>
          <ul>
            {shows.map(({ show }, i) => (
              <li key={i}>{show}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
