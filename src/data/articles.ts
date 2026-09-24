import { Article } from "@/types/content";

export const articles: Article[] = [
  {
    slug: "engineering-starts-after-failure",
    title: "Engineering Starts After the Failure",
    thumbnail: "/images/articles/failure.jpeg",
    excerpt: "Weather is all good until edge case arrives.",
    date: "2026",
    content: `When I was starting out, I thought being a good developer meant writing code that works. Simple as that. You write a function, you test it with normal input, it gives the right output, you move on. If my login form logged someone in when they typed the correct email and password, I considered that task done.

Turns out, that's not even half the job.

Here's what nobody really tells beginners: almost every real feature has two versions. There's the version where everything goes right — the "happy path" — and then there's everything else. And "everything else" is usually where most of the actual thinking happens.

Let me give you a small example. Say you're building a login system. The happy path is easy: user types correct email, correct password, they're in. That part might take you an hour to build. But now ask yourself — what happens when they type the wrong password? What happens if they type it wrong five times in a row — do you lock the account, or let them keep trying forever? What happens if they forget their password entirely? Now you need a "forgot password" flow, which means sending an email, which means generating a temporary link, which means that link needs to expire after some time, which means you need a way to clean up expired links from your database so they don't just sit there forever.

Notice something? None of that was part of the "original feature." I just wanted a login form. But the moment I asked "what if this goes wrong," the actual amount of work tripled.

Or take something even simpler on the surface: letting a user upload a profile picture. The happy path is — user selects an image, it uploads, it shows up on their profile. That's maybe twenty minutes of work with the right library. But then — what if the file they pick is 50MB and takes forever, or worse, crashes your server's memory? What if it's not actually an image at all, just a file renamed to look like one? What if the upload gets to 90% and their WiFi drops — do you leave a broken, half-uploaded file sitting in your storage forever? What if two people, for some reason, try to upload a photo at the exact same second using the same filename? Every one of those questions is invisible until a real user hits it, and every one of them needs an actual decision from you as the developer — not "hope it doesn't happen," but "here's exactly what happens when it does."

I think this is the actual difference between writing code that runs once on your laptop, and writing software that real people are going to use. A real user is not going to type things correctly every time. Their internet is going to drop mid-request. They're going to double-click a submit button by accident and send the same form twice. They're going to leave a signup halfway done and never come back — and now there's a half-created account and an unused OTP just sitting in your database, doing nothing, forever, unless you specifically wrote code to clean it up.

None of that shows up when you're demoing your project to a friend. It's invisible. Nobody claps for "properly expired session tokens" or "gracefully handled failed uploads." But it's the difference between a toy project and something that can survive contact with actual humans.

What changed for me is how I now think about starting a feature. I used to ask, "how do I make this work?" Now the first question I ask is, "how does this fail, and what happens then?" What if the server is down. What if the user closes the tab halfway through. What if the same request gets sent twice. What if the token is expired but someone tries to use it anyway. Once I have answers to those, the "happy path" almost writes itself — it's the easy 20%.

So if you're early in your journey like I still feel like I am, here's the one thing I'd want someone to have told me sooner: getting the feature to work the first time isn't the finish line. It's barely the starting line. The real engineering — the part that actually separates a working feature from a reliable one — starts right after that first success, the moment you start asking "okay, but what if it doesn't work?"

That question, asked over and over, is basically the whole job.`,
  },
  {
    slug: "who-are-you",
    title: "Authentication- Who are you",
    thumbnail: "/images/articles/jwt.png",
    excerpt: "Trust issues in every layer",
    date: "2026",
    content: `Authentication is important. But I never really got it until I tried to build it myself.

I used to think authentication was simple. There's a database table. Someone sends a username and password. You check the table. Match? Let them in. Done. Go home.

Cute but it lasts about a day.

Wait, what if I have more than one system?
Then the questions started to come in. What if my app isn't just one app? What if it's a bunch of little systems — a distributed system, microservices — and each one needs to know who you are?

Do I really call the database every single time, from every single service, just to check "hey, is this user legit"?

That felt wrong. Every request hammering the database just to answer a yes/no question about identity? That's not scaling, that's asking for trouble.

So there had to be a better way. And there was.

Enter JWT: carry your own ID card
The idea was almost rebellious: what if I didn't ask the database every time? What if I just carried my identity with me?

That's basically what a JWT (JSON Web Token) is. You log in once, the server signs a little token that says "yep, this is you," and you carry that token around like an ID card. Every service you visit just checks the signature — no database round-trip.

I built this into my Authentication project and, the first time a protected route worked without touching the database, it felt like magic. Login once, hash the password with bcrypt, validate the input with Zod so garbage doesn't get close to my database, sign a JWT, and you're free to roam.

I thought: great, problem solved. I'm basically done.

But… how long should this ID card last?
New question, immediately. If I give someone a token, how long should it live?

Make it last forever, and if it ever leaks, whoever has it is you. Forever. That's terrifying.

Make it expire in five minutes, and now your users are getting logged out mid-sentence, rage-quitting your app, and leaving one-star review.

So neither extreme works. Which meant I needed… another piece. Great.

Refresh tokens: the "prove it again, but quietly" token
This is where refresh tokens come in. The idea: keep the main access token short-lived (so if it leaks, the damage window is small), and give the user a longer-lived refresh token that quietly gets a new access token behind the scenes, without making them log in again.

Nice. Balanced.

Then the next question showed up.

Okay but… what if that gets stolen?
If the refresh token is the thing that can mint new access tokens forever, then the refresh token is now the real prize for an attacker. So what happens if that one leaks?

Do I let it keep working? Absolutely not. So now I need a way to revoke it. Which means I need to track it somewhere. Which means… wait, aren't we back to needing some kind of persistent storage again? Didn't I leave the database to get away from this?

Except now it's not "check every request," it's "track refresh tokens, rotate them, detect reuse, and kill sessions when something looks off." A smaller job, sure, but the exact same instinct that started this whole journey: how do I trust a claim of identity without trusting it blindly forever?

The pattern I keep running into
Every time I solve one authentication problem, it just hands me the next one, wrapped up as a "what if."

What if the database gets hit too often? → JWT.
What if the token lives too long or too short? → Access + refresh tokens.
What if the refresh token leaks? → Rotation, revocation, tracking.
What if the password itself is weak or leaked in a breach? → Hashing with bcrypt, and soon, hopefully, things like forgot-password flows, email verification, and 2FA.
It's less like climbing a staircase and more like opening nested boxes. You open one expecting to find the answer, and instead you find a smaller, sharper question sitting inside.

So… is anything actually bulletproof?
Here's the uncomfortable thing I've landed on: no. Not really. There's no single mechanism where you just flip it on and identity is "solved forever."

What you actually get, layer by layer, is a system that's harder to break, not one that's unbreakable. Hashed passwords make stolen data less useful. Short-lived JWTs make leaked tokens less dangerous. 
Refresh token rotation makes stolen refresh tokens easier to catch. Zod validation stops garbage before it becomes a bug. None of them are the final answer. 
All of them are patches on the same underlying trust problem: how do you prove you are who you say you are, over and over, without becoming your own biggest liability?

Building this stuff got a lot more fun. Every "what if" isn't a flaw in my design — it's just the next honest question.`


  },
  
];
