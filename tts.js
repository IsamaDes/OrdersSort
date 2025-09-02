const gTTS = require("gtts");

const script = `
Hey, First Name?
(light, polite tone — slight rising)

Good MORNING / AFTERNOON / EVENING First Name, it’s Rep over here with A-BEE Groop.
We were TRAI-ying to reach you.
I’m so HA-pee we’re speaking now.
It’s in regards to our new FIE-n’l ex-PENS cuv-rij.
We’re providing updated in-fer-MAY-shun so you know what’s available in your AIR-ee-uh.

First Name, the MAIN GOWL is to get you the BEST OPTION at an ah-FORD-uh-b’l RAYT!
Just need to confirm you’re still a resident of Al-a-BAM-uh, correct?
(wait) → PUR-fikt!

Medical Qualification:

First Name Last Name, most people don’t realize you need to medically qualify for LIFE in-SHUR-ens.
We work to ensure you get the RIGHT PLAN.
Our SEE-nyer LIE-senst ad-VAI-zers will do their best to get you qualified.

Just to confirm, First Name, you are ___ years old? → WONDERFUL! You sound GREAT for your age!

First Name, you are not currently HAHS-pih-t’l-ized, correct?
WONDERFUL! You are not suffering from a TUR-m’nl IL-niss?
And your doctor has NOT indicated that you have 24 MONTHS OR LESS left to live?

Fantastic, First Name!
I’m glad to hear you answering NO to all those questions.
I speak with a lot of people younger than you who can’t say the same. GREAT WORK!

First Name, now I want to introduce you to our AD-vai-z’r.
They’re licensed in your province to provide you a FREE KWOHT and let you know just how much BEN-uh-fits you qualify for.

There’s NO COST, there’s NO OBLIGATION, and you could discover some GREAT CUV-rij.
So let’s get you connected now, okay?

Handoff:
Hey Adv, I’ve got First Name on the line from Province.
They’re looking to pro-TEKT thair FAM-lee.

Then to the client:
First Name, I’m connecting you now with Adv, one of our TOP LIFE INSURANCE ADVISORS.
You’re in GREAT HANDS.
`;

const gtts = new gTTS(script, "en", true);
gtts.save("north_american_sales_script.mp3", function (err, result) {
  if (err) throw new Error(err);
  console.log("✅ MP3 saved: north_american_sales_script.mp3");
});
