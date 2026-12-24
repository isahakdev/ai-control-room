'use client';
import {useEffect,useMemo,useState} from 'react';

type Lang='en'|'bn';
type Pair=[string,string];
const img=(id:string)=>`https://images.unsplash.com/${id}?w=1400&q=80&auto=format&fit=crop`;
const p=(lang:Lang,x:Pair)=>lang==='en'?x[0]:x[1];

const T={
en:{brand:'AI CONTROL ROOM',tag:'24 December 2026 · Safety Edition · Expanded',heroK:'TODAY IN AI',hero:'Powerful agents arrived. Now the brakes are being built.',heroSub:'Between 22 and 24 December, the biggest AI story was not a bigger model — it was control: safety cases before research runs, supervisors watching agents, and hard lessons from AI-assisted cyberattacks. This expanded edition goes much deeper: test the safeguards, replay attack scenarios, compare the models, read the playbook, and learn every term in plain language — English first, full Bengali one tap away.',
start:'Enter the control room',sources:'Sources checked 24 Dec 2026',contents:'Inside this edition',
simK:'INTERACTIVE SIMULATION',simT:'Build your agent safeguard stack',simSub:'Turn each protection on or off. Watch how the risk picture changes — this mirrors what labs reported this week: no single switch makes an agent safe, layers do.',
risk:'Residual risk',verdictLow:'Well guarded — layers are doing the work.',verdictMid:'Partly guarded — one failure could still get through.',verdictHigh:'Exposed — an agent like this should not act alone.',
scenK:'SCENARIO REPLAY',scenT:'What happens when something goes wrong?',scenSub:'Pick a realistic incident. The outcome follows the safeguard switches you set above — change the switches and replay it.',
timeK:'TIMELINE',timeT:'Three days that changed the conversation',feedK:'LIVE FEED · 22–24 DEC',feedT:'What actually happened',why:'Why it matters',watch:'What to watch next',detail:'The fuller story',all:'All stories',
deepK:'DEEP DIVES',deepT:'The week, chapter by chapter',deepSub:'Long-form explainers for readers who want more than headlines. Every claim below traces back to the two dated sources in the source room — reported figures are labelled as reported, never dressed up as independent proof.',
modelK:'MODEL BOARD',modelT:'The models in this week’s story',modelSub:'Only what was reported this week — prices, context and access exactly as the sources stated them. Where a source did not state a detail, the board says so instead of guessing.',
calcK:'COST LAB',calcT:'What does a million tokens cost?',calcSub:'Drag the sliders. Prices are the reported Claude 5.6 list prices; your real bill depends on caching, tools and plan, so treat this as a learning tool, not a quote.',
input:'Input tokens',output:'Output tokens',perMonth:'estimated per run',
flowK:'HOW IT WORKS',flowT:'Anatomy of an agent supervisor',flowSub:'The guard layer DeepMind described, broken into the steps an action passes through before it is allowed to happen.',
permK:'PERMISSION LADDER',permT:'How much freedom should an agent get?',permSub:'A practical ladder for anyone letting an agent touch real work. Climb slowly, and only with the safeguards from the simulation switched on.',
checkK:'YOUR TURN',checkT:'The small-team safety checklist',checkSub:'Tick what you already do. The labs’ lesson this week applies to a one-person website too: patch, verify, and know who acts when something breaks.',
done:'ready',reset:'Reset',
playK:'INCIDENT PLAYBOOK',playT:'When something breaks at 2 a.m.',playSub:'A calm, ordered response you can copy into your own notes. The Kansas and Ivanti stories this week show what happens when the first hours are improvised.',
rolesK:'WHO DOES WHAT',rolesT:'Responsibility, shared properly',rolesSub:'Safety is not one team’s job. This is the division of labour the week’s announcements imply.',
glossK:'GLOSSARY',glossT:'Every term, in plain language',glossSub:'Search the words this week’s reporting used. No jargon left unexplained.',
search:'Search a term…',
mythK:'REALITY CHECK',mythT:'Claims vs. what was actually reported',
faqK:'QUESTIONS',faqT:'Plain answers',
nextK:'WATCH LIST',nextT:'What to watch in the coming days',nextSub:'Open questions this week’s reporting left behind — the honest way to end a news edition.',
srcK:'SOURCE ROOM',srcT:'Where every claim came from',srcSub:'Two dated roundups carried this edition. Read them before acting on anything here; primary lab posts should be checked for decisions that matter.',
foot:'Built from public reporting dated 22–24 December 2026. Figures are the labs’ own reported numbers, not independent verification. Always check the primary source before acting.',
live:'Live site'},
bn:{brand:'এআই কন্ট্রোল রুম',tag:'২৪ ডিসেম্বর ২০২৬ · সেফটি সংস্করণ · বর্ধিত',heroK:'আজকের এআই',hero:'শক্তিশালী এজেন্ট এসে গেছে। এখন তৈরি হচ্ছে ব্রেক।',heroSub:'২২ থেকে ২৪ ডিসেম্বরের মধ্যে সবচেয়ে বড় এআই খবর ছিল না আরও বড় মডেল — ছিল নিয়ন্ত্রণ: গবেষণা শুরুর আগে সেফটি কেস, এজেন্টের ওপর নজরদার সুপারভাইজার, আর এআই-সহায়ক সাইবার হামলা থেকে কঠিন শিক্ষা। এই বর্ধিত সংস্করণে আরও গভীরে যাওয়া হয়েছে: সুরক্ষা পরীক্ষা করুন, হামলার সিনারিও চালিয়ে দেখুন, মডেল তুলনা করুন, প্লেবুক পড়ুন, আর প্রতিটি শব্দ সহজ ভাষায় শিখুন — ইংরেজি আগে, পুরো বাংলা এক ট্যাপ দূরে।',
start:'কন্ট্রোল রুমে ঢুকুন',sources:'২৪ ডিসে ২০২৬-এ যাচাই করা সূত্র',contents:'এই সংস্করণে যা আছে',
simK:'ইন্টারঅ্যাক্টিভ সিমুলেশন',simT:'আপনার এজেন্ট সুরক্ষা-স্তর সাজান',simSub:'প্রতিটি সুরক্ষা চালু বা বন্ধ করুন। দেখুন ঝুঁকির ছবি কীভাবে বদলায় — এ সপ্তাহে ল্যাবগুলো যা জানিয়েছে তারই প্রতিচ্ছবি: একটা সুইচে এজেন্ট নিরাপদ হয় না, স্তরে স্তরে হয়।',
risk:'অবশিষ্ট ঝুঁকি',verdictLow:'ভালোভাবে সুরক্ষিত — স্তরগুলোই কাজ করছে।',verdictMid:'আংশিক সুরক্ষিত — একটা ব্যর্থতাই ঢুকে পড়তে পারে।',verdictHigh:'অসুরক্ষিত — এমন এজেন্টকে একা কাজ করতে দেওয়া উচিত নয়।',
scenK:'সিনারিও রিপ্লে',scenT:'কিছু ভুল হলে কী হয়?',scenSub:'একটা বাস্তবসম্মত ঘটনা বেছে নিন। ফলাফল নির্ভর করবে ওপরে আপনার সেট করা সুরক্ষা সুইচের ওপর — সুইচ বদলে আবার চালান।',
timeK:'টাইমলাইন',timeT:'যে তিন দিন আলোচনা বদলে দিল',feedK:'লাইভ ফিড · ২২–২৪ ডিসে',feedT:'আসলে যা ঘটেছে',why:'কেন গুরুত্বপূর্ণ',watch:'এরপর যা লক্ষ রাখবেন',detail:'বিস্তারিত গল্প',all:'সব গল্প',
deepK:'গভীর বিশ্লেষণ',deepT:'সপ্তাহটা, অধ্যায়ে অধ্যায়ে',deepSub:'শিরোনামের চেয়ে বেশি চান এমন পাঠকের জন্য দীর্ঘ ব্যাখ্যা। নিচের প্রতিটি দাবি সূত্র-ঘরে থাকা দুটি তারিখযুক্ত সূত্র থেকে এসেছে — জানানো সংখ্যাকে জানানো হিসেবেই চিহ্নিত করা হয়েছে, স্বতন্ত্র প্রমাণ সাজানো হয়নি।',
modelK:'মডেল বোর্ড',modelT:'এ সপ্তাহের গল্পের মডেলগুলো',modelSub:'শুধু এ সপ্তাহে যা জানানো হয়েছে — দাম, কনটেক্সট আর অ্যাক্সেস ঠিক সূত্রে যেমন ছিল। সূত্রে কোনো তথ্য না থাকলে বোর্ড অনুমান না করে তা বলে দেয়।',
calcK:'খরচের ল্যাব',calcT:'এক মিলিয়ন টোকেনের দাম কত?',calcSub:'স্লাইডার টানুন। দামগুলো জানানো Claude 5.6 তালিকা-দাম; আসল বিল ক্যাশিং, টুল আর প্ল্যানের ওপর নির্ভর করে, তাই এটাকে শেখার উপকরণ ভাবুন, কোটেশন নয়।',
input:'ইনপুট টোকেন',output:'আউটপুট টোকেন',perMonth:'প্রতি রানে আনুমানিক',
flowK:'কীভাবে কাজ করে',flowT:'এজেন্ট সুপারভাইজারের গঠন',flowSub:'DeepMind যে পাহারাদার স্তরের কথা বলেছে, একটা কাজ অনুমোদন পাওয়ার আগে যেসব ধাপ পার হয় সেগুলোতে ভেঙে দেখানো হলো।',
permK:'অনুমতির সিঁড়ি',permT:'এজেন্টকে কতটা স্বাধীনতা দেওয়া উচিত?',permSub:'আসল কাজে এজেন্ট লাগাতে চাওয়া সবার জন্য ব্যবহারিক সিঁড়ি। ধীরে উঠুন, আর শুধু সিমুলেশনের সুরক্ষাগুলো চালু রেখে।',
checkK:'এবার আপনার পালা',checkT:'ছোট টিমের সেফটি চেকলিস্ট',checkSub:'যা যা ইতিমধ্যে করেন, টিক দিন। এ সপ্তাহে ল্যাবগুলোর শিক্ষা একজনের ওয়েবসাইটের জন্যও প্রযোজ্য: প্যাচ করুন, যাচাই করুন, আর কিছু ভাঙলে কে ব্যবস্থা নেবে তা জানুন।',
done:'প্রস্তুত',reset:'রিসেট',
playK:'ঘটনা মোকাবিলার প্লেবুক',playT:'রাত ২টায় কিছু ভাঙলে',playSub:'শান্ত, সাজানো সাড়া যা নিজের নোটে কপি করে রাখতে পারেন। এ সপ্তাহের Kansas আর Ivanti-র গল্প দেখায় প্রথম ঘণ্টাগুলো তাৎক্ষণিক বানালে কী হয়।',
rolesK:'কে কী করে',rolesT:'দায়িত্ব, ঠিকভাবে ভাগ করা',rolesSub:'নিরাপত্তা এক দলের কাজ নয়। এ সপ্তাহের ঘোষণাগুলো যে শ্রমবণ্টনের ইঙ্গিত দেয়, এটাই তা।',
glossK:'শব্দকোষ',glossT:'প্রতিটি শব্দ, সহজ ভাষায়',glossSub:'এ সপ্তাহের প্রতিবেদনে ব্যবহৃত শব্দগুলো খুঁজুন। কোনো জার্গন ব্যাখ্যা ছাড়া নেই।',
search:'শব্দ খুঁজুন…',
mythK:'বাস্তবতা যাচাই',mythT:'দাবি বনাম আসলে যা জানানো হয়েছে',
faqK:'প্রশ্নোত্তর',faqT:'সহজ উত্তর',
nextK:'নজরদারি তালিকা',nextT:'আগামী দিনগুলোতে যা লক্ষ রাখবেন',nextSub:'এ সপ্তাহের প্রতিবেদন যেসব খোলা প্রশ্ন রেখে গেছে — সংবাদ সংস্করণ শেষ করার সৎ উপায়।',
srcK:'সূত্র-ঘর',srcT:'প্রতিটি দাবি কোথা থেকে এলো',srcSub:'দুটি তারিখযুক্ত রাউন্ডআপ এই সংস্করণ বহন করেছে। এখানকার কিছুতে ব্যবস্থা নেওয়ার আগে সেগুলো পড়ুন; গুরুত্বপূর্ণ সিদ্ধান্তে ল্যাবের মূল পোস্ট যাচাই করা উচিত।',
foot:'২২–২৪ ডিসেম্বর ২০২৬ তারিখের প্রকাশ্য প্রতিবেদন থেকে তৈরি। সংখ্যাগুলো ল্যাবগুলোর নিজেদের জানানো হিসাব, স্বতন্ত্র যাচাই নয়। ব্যবস্থা নেওয়ার আগে সবসময় মূল সূত্র দেখুন।',
live:'লাইভ সাইট'}
};

const navItems:[string,Pair][]=[
['#sim',['Safeguards','সুরক্ষা']],['#scenarios',['Scenarios','সিনারিও']],['#feed',['News feed','সংবাদ ফিড']],
['#deep',['Deep dives','গভীর বিশ্লেষণ']],['#models',['Model board','মডেল বোর্ড']],['#cost',['Cost lab','খরচের ল্যাব']],
['#flow',['Supervisor','সুপারভাইজার']],['#ladder',['Permissions','অনুমতি']],['#checklist',['Checklist','চেকলিস্ট']],
['#playbook',['Playbook','প্লেবুক']],['#glossary',['Glossary','শব্দকোষ']],['#faq',['FAQ','প্রশ্নোত্তর']],['#sources',['Sources','সূত্র']],
];

const guards=[
{icon:'🛡️',pts:22,en:['Safety case before the run','OpenAI now requires an approved safety case before any research job that uses inference — covering alignment, egress limits and monitoring.'],bn:['রানের আগে সেফটি কেস','OpenAI এখন ইনফারেন্স ব্যবহার করা প্রতিটি গবেষণা কাজের আগে অনুমোদিত সেফটি কেস বাধ্যতামূলক করেছে — অ্যালাইনমেন্ট, বাইরে যাওয়ার সীমা ও নজরদারিসহ।']},
{icon:'👁️',pts:24,en:['A supervisor watching the agent','DeepMind reported its built-in agent supervisor cut successful attacks about fourfold versus a pure AI monitor in internal tests.'],bn:['এজেন্টের ওপর নজরদার সুপারভাইজার','DeepMind জানিয়েছে, তাদের বিল্ট-ইন এজেন্ট সুপারভাইজার অভ্যন্তরীণ পরীক্ষায় শুধু এআই মনিটরের তুলনায় সফল হামলা প্রায় চার গুণ কমিয়েছে।']},
{icon:'✋',pts:20,en:['Human approval for risky actions','Sending, deleting, paying, publishing — the irreversible steps wait for a person. Supervisors that block everything get switched off; selective checks survive.'],bn:['ঝুঁকিপূর্ণ কাজে মানুষের অনুমোদন','পাঠানো, মোছা, টাকা দেওয়া, প্রকাশ — অপরিবর্তনীয় ধাপগুলো মানুষের জন্য অপেক্ষা করে। সবকিছু আটকানো সুপারভাইজার বন্ধ করে দেওয়া হয়; বেছে বেছে যাচাই টিকে থাকে।']},
{icon:'🔑',pts:18,en:['Least-privilege access','Give the agent only the accounts, folders and tools the task needs — so a hijacked agent cannot reach credential databases.'],bn:['সর্বনিম্ন প্রয়োজনীয় অ্যাক্সেস','এজেন্টকে শুধু কাজের জন্য দরকারি অ্যাকাউন্ট, ফোল্ডার ও টুল দিন — যাতে দখল হয়ে যাওয়া এজেন্ট ক্রেডেনশিয়াল ডাটাবেস পর্যন্ত পৌঁছাতে না পারে।']},
{icon:'🧯',pts:16,en:['An incident plan','Patching, MFA, backups and a named person to call. Kansas declared a disaster emergency after an AI-assisted attack disrupted benefits systems for two weeks.'],bn:['ঘটনা মোকাবিলার পরিকল্পনা','প্যাচ, MFA, ব্যাকআপ আর ফোন করার নির্দিষ্ট মানুষ। এআই-সহায়ক হামলায় দুই সপ্তাহ সুবিধা-ব্যবস্থা ব্যাহত হওয়ার পর Kansas দুর্যোগ জরুরি অবস্থা ঘোষণা করে।']},
];

/* scenario outcome depends on guard indices */
const scenarios:{icon:string;needs:number[];title:Pair;setup:Pair;saved:Pair;partial:Pair;bad:Pair}[]=[
{icon:'📨',needs:[1,2],title:['The poisoned web page','বিষাক্ত ওয়েব পেজ'],
setup:['Your agent reads a web page that secretly instructs it to email your private notes to a stranger. This is a prompt injection — instructions hidden in content the agent was only meant to read.','আপনার এজেন্ট এমন একটা ওয়েব পেজ পড়ে যেখানে গোপনে নির্দেশ দেওয়া আছে আপনার ব্যক্তিগত নোট অপরিচিত কাউকে ইমেইল করতে। এটা প্রম্পট ইনজেকশন — যে বিষয়বস্তু এজেন্টের শুধু পড়ার কথা, তার ভেতরে লুকানো নির্দেশ।'],
saved:['The supervisor flags the hidden instruction, and even if it slipped past, sending waits for your approval. You see the attempt, reject it, and the notes stay private.','সুপারভাইজার লুকানো নির্দেশটা ধরে ফেলে, আর পার হয়ে গেলেও পাঠানো আপনার অনুমোদনের অপেক্ষায় থাকে। আপনি চেষ্টাটা দেখে বাতিল করেন, নোট ব্যক্তিগতই থাকে।'],
partial:['One layer catches most of it, but the attempt reaches you as a confusing approval prompt — or slips through on a busy day when you tap “approve” without reading.','একটা স্তর বেশিরভাগটাই ধরে, কিন্তু চেষ্টাটা বিভ্রান্তিকর অনুমোদন-প্রম্পট হয়ে আপনার কাছে আসে — কিংবা ব্যস্ত দিনে না পড়ে “অনুমোদন” চাপলেই পার হয়ে যায়।'],
bad:['Nothing checks the instruction and nothing asks you. The email sends. You learn about it from the stranger’s reply — if you learn at all.','কিছুই নির্দেশটা যাচাই করে না, কেউ আপনাকে জিজ্ঞেসও করে না। ইমেইল পাঠানো হয়ে যায়। অপরিচিতের উত্তরে জানতে পারেন — যদি আদৌ জানতে পারেন।']},
{icon:'🗑️',needs:[2,4],title:['The helpful deletion','সাহায্যকারী মুছে ফেলা'],
setup:['Asked to “clean up old files”, the agent decides a folder of live project files looks old and starts deleting. No malice — just a confident misunderstanding.','“পুরনো ফাইল পরিষ্কার করো” বলায় এজেন্ট ঠিক করে চলমান প্রকল্পের এক ফোল্ডার পুরনো দেখাচ্ছে, মোছা শুরু করে। কোনো খারাপ উদ্দেশ্য নেই — শুধু আত্মবিশ্বাসী ভুল বোঝাবুঝি।'],
saved:['Deletion waits for your approval, so you stop it at the first file. And because a tested backup exists, even a mistake would be recoverable.','মোছা আপনার অনুমোদনের অপেক্ষায় থাকে, তাই প্রথম ফাইলেই থামিয়ে দেন। আর পরীক্ষিত ব্যাকআপ থাকায় ভুল হলেও ফিরিয়ে আনা যেত।'],
partial:['You catch it partway, or restore most files from an old backup and lose the newest work. A bad afternoon, not a disaster.','মাঝপথে ধরে ফেলেন, কিংবা পুরনো ব্যাকআপ থেকে বেশিরভাগ ফাইল ফেরান কিন্তু সবচেয়ে নতুন কাজ হারান। খারাপ একটা বিকেল, বিপর্যয় নয়।'],
bad:['The folder is gone and the only copy was on that disk. The agent apologises fluently. The work does not come back.','ফোল্ডার শেষ, আর একমাত্র কপি ছিল ওই ডিস্কেই। এজেন্ট সাবলীলভাবে ক্ষমা চায়। কাজটা আর ফেরে না।']},
{icon:'🔓',needs:[3,1],title:['The credential hunt','ক্রেডেনশিয়াল শিকার'],
setup:['An attacker’s instructions steer the agent toward stored passwords and integration keys — the same pattern reported in the Ivanti incident, where a credential database was reportedly reached.','হামলাকারীর নির্দেশ এজেন্টকে সংরক্ষিত পাসওয়ার্ড আর ইন্টিগ্রেশন কী-র দিকে ঠেলে দেয় — Ivanti ঘটনায় জানানো একই ধরন, যেখানে ক্রেডেনশিয়াল ডাটাবেসে পৌঁছানোর কথা বলা হয়েছে।'],
saved:['The agent simply has no access to credential stores, and the supervisor blocks the attempt to wander. The attack hits a locked door with nobody home.','এজেন্টের ক্রেডেনশিয়াল ভান্ডারে অ্যাক্সেসই নেই, আর সুপারভাইজার ঘোরাঘুরির চেষ্টা আটকে দেয়। হামলা তালাবদ্ধ দরজায় ধাক্কা খায়, ভেতরে কেউ নেই।'],
partial:['Access was broader than the task needed. Some keys are exposed before the supervisor or a human notices; you spend days rotating credentials.','অ্যাক্সেস কাজের প্রয়োজনের চেয়ে বেশি ছিল। সুপারভাইজার বা মানুষ খেয়াল করার আগেই কিছু কী ফাঁস হয়; দিনের পর দিন ক্রেডেনশিয়াল বদলাতে হয়।'],
bad:['Full access, no watcher. Keys walk out quietly and get reused against your other services — the incident becomes a chain.','পূর্ণ অ্যাক্সেস, নজরদার কেউ নেই। কীগুলো নীরবে বেরিয়ে যায় আর অন্য সার্ভিসের বিরুদ্ধে ব্যবহৃত হয় — ঘটনা শৃঙ্খলে পরিণত হয়।']},
{icon:'🌐',needs:[0,4],title:['The runaway research job','লাগামছাড়া গবেষণা কাজ'],
setup:['A research job using inference starts behaving unexpectedly — outputs drift, costs climb, and nobody wrote down in advance what “stop” looks like.','ইনফারেন্স ব্যবহার করা এক গবেষণা কাজ অপ্রত্যাশিত আচরণ শুরু করে — আউটপুট সরে যায়, খরচ বাড়ে, আর “থামো” দেখতে কেমন হবে তা আগে কেউ লিখে রাখেনি।'],
saved:['The approved safety case already defined alignment checks, egress limits and monitoring, so the drift trips a wire and the job pauses — like the 41+ output pauses OpenAI reported.','অনুমোদিত সেফটি কেসে অ্যালাইনমেন্ট যাচাই, বাইরে যাওয়ার সীমা আর নজরদারি আগেই ঠিক ছিল, তাই বিচ্যুতি তারে লাগে আর কাজ থামে — OpenAI-এর জানানো ৪১+ আউটপুট বিরতির মতো।'],
partial:['Someone notices eventually and kills the job by hand. The bill and the cleanup are bigger than they needed to be.','শেষমেশ কেউ খেয়াল করে হাতে কাজটা বন্ধ করে। বিল আর পরিষ্কার-পরিচ্ছন্নতা প্রয়োজনের চেয়ে বড় হয়।'],
bad:['No case, no limits, no plan. The job runs until the budget or the damage stops it for you.','কেস নেই, সীমা নেই, পরিকল্পনা নেই। বাজেট বা ক্ষতি থামানো পর্যন্ত কাজ চলতেই থাকে।']},
];

const cats:[string,Pair][]=[['all',['All stories','সব গল্প']],['governance',['Governance','শাসন']],['models',['Models','মডেল']],['security',['Security','নিরাপত্তা']],['products',['Products','পণ্য']]];
const feed=[
{cat:'governance',img:'photo-1677442136019-21780ecad995',date:'24 Dec 2026',src:'AI.info Daily · OpenAI',url:'https://ai.info/daily/2026-12-24',
en:['OpenAI: no safety case, no research run','Every OpenAI research job using inference must now clear an approved safety case first. The company also reported 41 or more pauses in model output during frontier training runs from September to November.','Governance is becoming an engineering gate, not a press release.','Whether other labs adopt the same gate — and whether safety cases ever get published in summary form.','A safety case is a written argument, made before the run, that a job is safe enough to proceed: what the model may do, what it must never reach, how its outputs are monitored, and what triggers a pause. Requiring approval first turns safety from a review after the fact into a precondition. The reported pauses matter for the same reason: they show a stop mechanism being used in practice during frontier training, not merely described in a policy document. The open question is transparency — outsiders cannot yet see what a passing safety case looks like.'],
bn:['OpenAI: সেফটি কেস নেই, গবেষণা রানও নেই','ইনফারেন্স ব্যবহার করা প্রতিটি OpenAI গবেষণা কাজকে এখন আগে অনুমোদিত সেফটি কেস পার হতে হবে। কোম্পানি আরও জানিয়েছে, সেপ্টেম্বর থেকে নভেম্বরের ফ্রন্টিয়ার ট্রেনিং রানে মডেল আউটপুট ৪১ বার বা তার বেশি থামানো হয়েছে।','শাসনব্যবস্থা প্রেস রিলিজ থেকে ইঞ্জিনিয়ারিং গেটে পরিণত হচ্ছে।','অন্য ল্যাবগুলো একই গেট নেয় কিনা — আর সেফটি কেসের সারসংক্ষেপ কখনো প্রকাশ হয় কিনা।','সেফটি কেস হলো রানের আগে লেখা যুক্তি যে কাজটা এগোনোর মতো নিরাপদ: মডেল কী করতে পারবে, কোথায় কখনো পৌঁছাতে পারবে না, আউটপুট কীভাবে নজরে রাখা হবে, আর কী হলে বিরতি আসবে। আগে অনুমোদন বাধ্যতামূলক করা নিরাপত্তাকে ঘটনার পরের পর্যালোচনা থেকে পূর্বশর্তে বদলে দেয়। জানানো বিরতিগুলোও একই কারণে গুরুত্বপূর্ণ: এগুলো দেখায় ফ্রন্টিয়ার ট্রেনিংয়ে থামানোর ব্যবস্থা বাস্তবে ব্যবহৃত হচ্ছে, শুধু নীতি-নথিতে বর্ণনা নয়। খোলা প্রশ্ন হলো স্বচ্ছতা — পাস করা সেফটি কেস দেখতে কেমন, বাইরের কেউ এখনো তা দেখতে পায় না।']},
{cat:'models',img:'photo-1620712943543-bcc4688e7485',date:'22–23 Dec 2026',src:'Best AI Utility roundup',url:'https://www.bestaiutility.com/blog/ai-news-roundup-december-24-2026',
en:['Claude 5.6 lands — and Anthropic reports a 14-day restraint pilot','Opus 5.6 ($4/$20 per million tokens) and Sonnet 5.6 ($2/$10) shipped with a 1M-token context; Sonnet became the free-tier default. Anthropic also said a pilot barred a new frontier model from capability research for 14 days, cutting that compute share from about 12% to 0.3%.','Cheaper capability and measurable restraint arrived in the same week.','Whether restraint pilots become routine, reported practice — or stay a one-off experiment.','Two different kinds of news arrived together. The product news is familiar: a stronger model family, flat prices, a larger context window, and the mid-tier model becoming the free default, which quietly raises the floor for everyone. The governance news is rarer: a lab measuring how much of its own compute goes to capability research, then deliberately throttling that share for a fixed period and reporting the before-and-after numbers. You do not have to agree with the pilot to value it — it is a claim stated in numbers that others can argue with, copy, or improve.'],
bn:['Claude 5.6 এলো — আর Anthropic জানাল ১৪ দিনের সংযম পাইলট','Opus 5.6 (প্রতি মিলিয়ন টোকেনে $4/$20) ও Sonnet 5.6 ($2/$10) এলো 1M-টোকেন কনটেক্সট নিয়ে; Sonnet হলো ফ্রি টিয়ারের ডিফল্ট। Anthropic আরও জানায়, এক পাইলটে নতুন ফ্রন্টিয়ার মডেলকে ১৪ দিন সক্ষমতা-গবেষণা থেকে বিরত রাখা হয়, সেই কম্পিউটের অংশ প্রায় ১২% থেকে ০.৩%-এ নামে।','সস্তা সক্ষমতা আর মাপা যায় এমন সংযম একই সপ্তাহে এলো।','সংযম পাইলট নিয়মিত, জানানো অভ্যাস হয় কিনা — নাকি একবারের পরীক্ষাই থাকে।','দুই ধরনের খবর একসঙ্গে এলো। পণ্যের খবর পরিচিত: শক্তিশালী মডেল পরিবার, একই দাম, বড় কনটেক্সট উইন্ডো, আর মাঝারি মডেল ফ্রি ডিফল্ট হওয়া, যা নীরবে সবার ভিত্তি উঁচু করে। শাসনের খবর বিরল: এক ল্যাব মাপছে তার নিজের কম্পিউটের কতটা সক্ষমতা-গবেষণায় যায়, তারপর নির্দিষ্ট সময়ের জন্য সেই অংশ ইচ্ছে করে কমিয়ে আগের-পরের সংখ্যা জানাচ্ছে। পাইলটের সঙ্গে একমত না হলেও এর মূল্য আছে — এটা সংখ্যায় বলা দাবি, যা নিয়ে অন্যরা তর্ক করতে, নকল করতে বা উন্নত করতে পারে।']},
{cat:'security',img:'photo-1550751827-4bd374c3f58b',date:'23 Dec 2026',src:'Best AI Utility · DeepMind',url:'https://www.bestaiutility.com/blog/ai-news-roundup-december-24-2026',
en:['DeepMind publishes agent-supervisor numbers','A built-in supervisor mixing rule checks with selective model reasoning: about four times fewer successful attacks than a pure AI monitor internally, nearly three times fewer prompt injections in Gray Swan evaluation, and roughly 99% of live developer actions passing without interruption.','The trade-off is now quantified: block attacks without blocking work.','Independent replication — and how the supervisor behaves against attacks designed specifically for it.','The design choice is the story. A pure AI monitor asks a model to judge every action; a pure rule system is fast but brittle. The reported supervisor mixes both: deterministic rules for the clear cases, selective model reasoning only when unsure. That is why the interruption figure matters as much as the attack figure — a guard that blocks real work gets disabled by frustrated users, and a disabled guard protects nobody. Treat the numbers as the lab’s own until independent evaluators publish theirs.'],
bn:['DeepMind প্রকাশ করল এজেন্ট-সুপারভাইজারের সংখ্যা','রুল-চেক আর বেছে নেওয়া মডেল যুক্তি মেশানো বিল্ট-ইন সুপারভাইজার: অভ্যন্তরীণভাবে শুধু এআই মনিটরের চেয়ে প্রায় চার গুণ কম সফল হামলা, Gray Swan মূল্যায়নে প্রায় তিন গুণ কম প্রম্পট ইনজেকশন, আর লাইভ ডেভেলপার কাজের প্রায় ৯৯% বাধা ছাড়াই পাস।','সমঝোতাটা এখন সংখ্যায় মাপা: কাজ না আটকে হামলা আটকানো।','স্বতন্ত্র পুনঃপরীক্ষা — আর সুপারভাইজারকে লক্ষ্য করে বানানো হামলার বিরুদ্ধে এর আচরণ।','নকশার সিদ্ধান্তটাই গল্প। শুধু এআই মনিটর প্রতিটি কাজ বিচার করতে মডেলকে বলে; শুধু রুল ব্যবস্থা দ্রুত কিন্তু ভঙ্গুর। জানানো সুপারভাইজার দুটোই মেশায়: স্পষ্ট ক্ষেত্রে নির্দিষ্ট রুল, অনিশ্চিত হলেই বেছে নেওয়া মডেল যুক্তি। তাই বাধার সংখ্যা হামলার সংখ্যার মতোই গুরুত্বপূর্ণ — আসল কাজ আটকানো পাহারাদারকে বিরক্ত ব্যবহারকারী বন্ধ করে দেয়, আর বন্ধ পাহারাদার কাউকে রক্ষা করে না। স্বতন্ত্র মূল্যায়নকারীরা নিজেদের সংখ্যা প্রকাশ না করা পর্যন্ত এগুলোকে ল্যাবের নিজের হিসাবই ভাবুন।']},
{cat:'security',img:'photo-1526374965328-7f61d4dc18c5',date:'21–24 Dec 2026',src:'AI.info · CSO Online',url:'https://ai.info/daily/2026-12-24',
en:['The attack side: Ivanti offline, Cloudflare calls surge','Ivanti took its commercial cloud ITSM environments offline on 21 December after attackers using AI tooling reportedly reached a customer integration-credential database. Cloudflare separately reported a 3,000% rise in incident-response calls.','Defence is no longer optional homework — it is the product.','How credential stores are segmented and audited across the industry after a breach pattern like this.','Read the two halves together. One company chose to take customer environments offline — an expensive, embarrassing, but decisive containment step — after attackers reportedly reached integration credentials, the keys that connect one service to another. Separately, a major network provider reported incident-response demand multiplying. Neither figure proves AI caused every incident; reporting says AI tooling was used. The practical lesson is older than AI: credentials are crown jewels, segmentation limits blast radius, and a rehearsed shutdown decision beats an improvised one.'],
bn:['হামলার দিক: Ivanti অফলাইন, Cloudflare-এ কলের ঢল','এআই টুল ব্যবহার করা হামলাকারীরা গ্রাহকের ইন্টিগ্রেশন-ক্রেডেনশিয়াল ডাটাবেসে পৌঁছেছে বলে জানার পর Ivanti ২১ ডিসেম্বর তাদের বাণিজ্যিক ক্লাউড ITSM পরিবেশ অফলাইন করে। আলাদাভাবে Cloudflare জানায় ইনসিডেন্ট-রেসপন্স কলে ৩,০০০% বৃদ্ধি।','প্রতিরক্ষা আর ঐচ্ছিক হোমওয়ার্ক নয় — এটাই এখন পণ্য।','এমন ফাঁসের ধরনের পর পুরো ইন্ডাস্ট্রিতে ক্রেডেনশিয়াল ভান্ডার কীভাবে আলাদা ও অডিট করা হয়।','দুই অর্ধেক একসঙ্গে পড়ুন। এক কোম্পানি গ্রাহক পরিবেশ অফলাইন করার সিদ্ধান্ত নেয় — ব্যয়বহুল, লজ্জাজনক, কিন্তু চূড়ান্ত containment পদক্ষেপ — হামলাকারীরা ইন্টিগ্রেশন ক্রেডেনশিয়ালে পৌঁছেছে বলে জানার পর, যেগুলো এক সার্ভিসকে আরেকটার সঙ্গে জোড়ে। আলাদাভাবে, বড় এক নেটওয়ার্ক সরবরাহকারী জানায় ইনসিডেন্ট-রেসপন্স চাহিদা বহুগুণ বেড়েছে। কোনো সংখ্যাই প্রমাণ করে না প্রতিটি ঘটনার কারণ এআই; প্রতিবেদনে বলা হয়েছে এআই টুল ব্যবহৃত হয়েছে। ব্যবহারিক শিক্ষা এআইয়ের চেয়ে পুরনো: ক্রেডেনশিয়াল মুকুটের রত্ন, আলাদা করে রাখা বিস্ফোরণের পরিধি সীমিত করে, আর মহড়া দেওয়া বন্ধের সিদ্ধান্ত তাৎক্ষণিক সিদ্ধান্তের চেয়ে ভালো।']},
{cat:'products',img:'photo-1451187580459-43490279c0fa',date:'22 Dec 2026',src:'AI.info · Microsoft',url:'https://ai.info/daily/2026-12-24',
en:['Claude 5.6 reaches Copilot and Office','Microsoft began rolling out Claude Opus 5.6 and Sonnet 5.6 on 22 December to eligible Copilot users, including Word, Excel and PowerPoint; some organisations must opt in to data retention for Opus.','Frontier models are moving into everyday documents — with admin controls attached.','How admins set retention and access defaults before staff start pasting sensitive documents.','Distribution is a safety story too. When a frontier model enters the word processor and the spreadsheet, the users are no longer only developers who read changelogs — they are everyone with a document. The reported opt-in for data retention on the stronger model is the detail to notice: defaults and admin controls decide what happens to sensitive text far more than any individual user’s caution. Teams should set those controls before the rollout reaches them, not after the first surprise.'],
bn:['Claude 5.6 পৌঁছাল Copilot ও Office-এ','Microsoft ২২ ডিসেম্বর থেকে যোগ্য Copilot ব্যবহারকারীদের কাছে Claude Opus 5.6 ও Sonnet 5.6 পৌঁছে দিতে শুরু করে, Word, Excel ও PowerPoint-সহ; Opus-এর জন্য কিছু প্রতিষ্ঠানকে ডেটা রিটেনশনে অপ্ট-ইন করতে হবে।','ফ্রন্টিয়ার মডেল ঢুকছে প্রতিদিনের ডকুমেন্টে — অ্যাডমিন নিয়ন্ত্রণসহ।','কর্মীরা সংবেদনশীল ডকুমেন্ট বসানো শুরু করার আগে অ্যাডমিনরা রিটেনশন ও অ্যাক্সেসের ডিফল্ট কীভাবে ঠিক করেন।','বিতরণও নিরাপত্তার গল্প। ফ্রন্টিয়ার মডেল ওয়ার্ড প্রসেসর আর স্প্রেডশিটে ঢুকলে ব্যবহারকারী আর শুধু চেঞ্জলগ পড়া ডেভেলপার থাকে না — ডকুমেন্ট থাকা সবাই। শক্তিশালী মডেলের জন্য জানানো ডেটা রিটেনশন অপ্ট-ইনটাই লক্ষ করার বিষয়: সংবেদনশীল লেখার কী হবে তা কোনো একক ব্যবহারকারীর সতর্কতার চেয়ে ডিফল্ট আর অ্যাডমিন নিয়ন্ত্রণই বেশি ঠিক করে। রোলআউট পৌঁছানোর আগেই দলগুলোর এই নিয়ন্ত্রণ ঠিক করা উচিত, প্রথম চমকের পরে নয়।']},
{cat:'models',img:'photo-1518770660439-4636190af475',date:'24 Dec 2026',src:'AI.info · APUS / World Labs',url:'https://ai.info/daily/2026-12-24',
en:['Also today: 10M-token memory and editable 3D worlds','APUS released Reflex4-10M, a multimodal model supporting up to 10 million tokens of text context under Apache 2.0. A team including Li Fei-Fei presented Martel, generating an editable 3D world from a single image.','Capability keeps sprinting — which is exactly why the control room matters.','Whether very long context stays accurate in real use, and who governs generated worlds.','Context length is memory you can hand the model in one sitting: whole codebases, archives, or book collections. Ten million tokens under a permissive licence invites experimentation far beyond the big labs. Editable 3D worlds point the other way — output you can walk through and change, not just read. Both raise the same control-room question in new forms: what did the model actually use, what did it invent, and who is responsible when the result is wrong?'],
bn:['আজ আরও: 10M-টোকেন মেমোরি আর সম্পাদনাযোগ্য 3D জগৎ','APUS প্রকাশ করেছে Reflex4-10M, Apache 2.0-এর অধীনে সর্বোচ্চ ১ কোটি টোকেন টেক্সট কনটেক্সট সমর্থন করা মাল্টিমোডাল মডেল। Li Fei-Fei-সহ এক দল উপস্থাপন করেছে Martel, যা একটা ছবি থেকে সম্পাদনাযোগ্য 3D জগৎ বানায়।','সক্ষমতা দৌড়াচ্ছেই — ঠিক সেই কারণেই কন্ট্রোল রুম জরুরি।','খুব লম্বা কনটেক্সট আসল ব্যবহারে নির্ভুল থাকে কিনা, আর তৈরি জগতের শাসন কার হাতে।','কনটেক্সট দৈর্ঘ্য হলো এক বসায় মডেলকে দেওয়া যায় এমন স্মৃতি: পুরো কোডবেস, আর্কাইভ বা বইয়ের সংগ্রহ। অনুমতিমূলক লাইসেন্সে এক কোটি টোকেন বড় ল্যাবের বাইরেও পরীক্ষার আমন্ত্রণ জানায়। সম্পাদনাযোগ্য 3D জগৎ উল্টো দিকে ইঙ্গিত করে — শুধু পড়ার নয়, হেঁটে বদলানো যায় এমন আউটপুট। দুটোই নতুন রূপে একই কন্ট্রোল-রুম প্রশ্ন তোলে: মডেল আসলে কী ব্যবহার করেছে, কী বানিয়ে বলেছে, আর ফল ভুল হলে দায় কার?']},
];

const timeline=[
['21 Dec','en','Ivanti takes cloud ITSM offline after reported AI-assisted attack; Kansas declares disaster emergency.','bn','রিপোর্ট করা এআই-সহায়ক হামলার পর Ivanti ক্লাউড ITSM অফলাইন করে; Kansas দুর্যোগ জরুরি অবস্থা ঘোষণা করে।'],
['22 Dec','en','Claude Opus 5.6 and Sonnet 5.6 ship at flat prices; Microsoft starts Copilot/Office rollout; GPT-6.2 Cyber reported for defensive customers.','bn','একই দামে Claude Opus 5.6 ও Sonnet 5.6 আসে; Microsoft Copilot/Office রোলআউট শুরু করে; প্রতিরক্ষা গ্রাহকদের জন্য GPT-6.2 Cyber-এর খবর আসে।'],
['23 Dec','en','Anthropic reports its 14-day capability-research restraint pilot; DeepMind publishes agent-supervisor evaluation numbers.','bn','Anthropic তাদের ১৪ দিনের সক্ষমতা-গবেষণা সংযম পাইলটের কথা জানায়; DeepMind এজেন্ট-সুপারভাইজার মূল্যায়নের সংখ্যা প্রকাশ করে।'],
['24 Dec','en','OpenAI requires approved safety cases for all research inference jobs; Reflex4-10M and Martel show capability still accelerating.','bn','OpenAI সব গবেষণা ইনফারেন্স কাজে অনুমোদিত সেফটি কেস বাধ্যতামূলক করে; Reflex4-10M ও Martel দেখায় সক্ষমতা এখনো ত্বরান্বিত হচ্ছে।'],
];

const chapters:{icon:string;img:string;title:Pair;body:Pair[]}[]=[
{icon:'🧭',img:'photo-1451187580459-43490279c0fa',title:['Chapter one — why “control” became the headline','অধ্যায় এক — কেন “নিয়ন্ত্রণ” শিরোনাম হলো'],body:[
['For years the AI headline was a capability: a bigger context, a better benchmark, a new modality. This week the headline was a gate. A safety case that must be approved before a research run, a supervisor that watches an agent’s actions, a restraint pilot measured in compute share — none of these make a model smarter. All of them decide what a smart model is allowed to do. That shift, from capability to permission, is the real story of 22–24 December.','বছরের পর বছর এআই শিরোনাম ছিল সক্ষমতা: বড় কনটেক্সট, ভালো বেঞ্চমার্ক, নতুন মাধ্যম। এ সপ্তাহে শিরোনাম ছিল একটা গেট। গবেষণা রানের আগে অনুমোদন পেতে হয় এমন সেফটি কেস, এজেন্টের কাজে নজর রাখা সুপারভাইজার, কম্পিউটের অংশে মাপা সংযম পাইলট — এর কোনোটাই মডেলকে বুদ্ধিমান করে না। সবগুলোই ঠিক করে বুদ্ধিমান মডেল কী করতে পারবে। সক্ষমতা থেকে অনুমতিতে এই সরে যাওয়াই ২২–২৪ ডিসেম্বরের আসল গল্প।'],
['It happened because agents changed the risk. A chatbot that answers wrongly wastes your time; an agent that acts wrongly sends the email, deletes the folder, or reaches the credential store. Once software can act, the engineering questions become old-fashioned ones: who approved this, what may it touch, who is watching, and how do we stop it? The control room is where those questions get answered before, not after.','এটা ঘটেছে কারণ এজেন্ট ঝুঁকি বদলে দিয়েছে। ভুল উত্তর দেওয়া চ্যাটবট সময় নষ্ট করে; ভুল কাজ করা এজেন্ট ইমেইল পাঠায়, ফোল্ডার মোছে, কিংবা ক্রেডেনশিয়াল ভান্ডারে পৌঁছায়। সফটওয়্যার কাজ করতে পারলেই ইঞ্জিনিয়ারিং প্রশ্নগুলো পুরনো ধরনের হয়ে যায়: কে অনুমোদন দিল, এটা কী ছুঁতে পারবে, কে দেখছে, আর থামাবো কীভাবে? কন্ট্রোল রুমে এই প্রশ্নের উত্তর পরে নয়, আগেই দেওয়া হয়।']]},
{icon:'🛡️',img:'photo-1550751827-4bd374c3f58b',title:['Chapter two — defence in depth, explained','অধ্যায় দুই — স্তরে স্তরে প্রতিরক্ষা, ব্যাখ্যা করা'],body:[
['No single safeguard in the simulation reaches zero risk, and that is deliberate. A safety case can be wrong. A supervisor can be fooled. A human can approve carelessly. Least-privilege access limits damage but cannot stop a bad action inside the allowed area. An incident plan does not prevent anything — it shortens the harm. Layers work because their failures are different: the thing that beats one layer rarely beats all of them at once.','সিমুলেশনের কোনো একক সুরক্ষা ঝুঁকি শূন্যে নামায় না, আর সেটা ইচ্ছাকৃত। সেফটি কেস ভুল হতে পারে। সুপারভাইজারকে ফাঁকি দেওয়া যায়। মানুষ অসতর্কভাবে অনুমোদন দিতে পারে। সর্বনিম্ন অ্যাক্সেস ক্ষতি সীমিত করে কিন্তু অনুমোদিত এলাকার ভেতরের খারাপ কাজ থামাতে পারে না। ঘটনা পরিকল্পনা কিছুই প্রতিরোধ করে না — ক্ষতি ছোট করে। স্তর কাজ করে কারণ তাদের ব্যর্থতা আলাদা: যা এক স্তরকে হারায় তা কদাচিৎ সবগুলোকে একসঙ্গে হারায়।'],
['The reported supervisor numbers make the same point from the other side. Blocking more attacks while interrupting almost no legitimate work is the whole game, because a guard that annoys people gets switched off. Good safety engineering is therefore partly human engineering: make the safe path the easy path, reserve interruptions for genuinely risky steps, and log everything so the next decision is smarter than the last.','জানানো সুপারভাইজার সংখ্যা উল্টো দিক থেকে একই কথা বলে। প্রায় কোনো বৈধ কাজে বাধা না দিয়ে বেশি হামলা আটকানোই পুরো খেলা, কারণ বিরক্ত করা পাহারাদার বন্ধ করে দেওয়া হয়। ভালো নিরাপত্তা ইঞ্জিনিয়ারিং তাই আংশিকভাবে মানব ইঞ্জিনিয়ারিং: নিরাপদ পথকে সহজ পথ বানান, বাধা সত্যিকারের ঝুঁকিপূর্ণ ধাপের জন্য রাখুন, আর সব লগ করুন যাতে পরের সিদ্ধান্ত আগেরটার চেয়ে বুদ্ধিমান হয়।']]},
{icon:'⚔️',img:'photo-1526374965328-7f61d4dc18c5',title:['Chapter three — the attack side of the ledger','অধ্যায় তিন — খাতার হামলার দিক'],body:[
['The same week brought the bill. A vendor taking customer environments offline, incident-response demand surging, a state declaring a disaster emergency after benefits systems were disrupted — reporting attributes AI tooling to the attackers in these stories. Precision matters: “AI-assisted” does not mean an autonomous AI chose the target. It means human attackers with faster, cheaper tooling for reconnaissance, phishing, code and persistence.','একই সপ্তাহে বিলও এলো। এক বিক্রেতা গ্রাহক পরিবেশ অফলাইন করছে, ইনসিডেন্ট-রেসপন্স চাহিদা বাড়ছে, সুবিধা-ব্যবস্থা ব্যাহত হওয়ার পর এক রাজ্য দুর্যোগ জরুরি অবস্থা ঘোষণা করছে — প্রতিবেদনে এই গল্পগুলোতে হামলাকারীদের এআই টুলের কথা বলা হয়েছে। নির্ভুলতা জরুরি: “এআই-সহায়ক” মানে স্বায়ত্তশাসিত এআই লক্ষ্য বেছেছে তা নয়। মানে মানুষ হামলাকারী, যাদের কাছে নজরদারি, ফিশিং, কোড আর টিকে থাকার জন্য দ্রুত, সস্তা টুল আছে।'],
['That is why the defensive basics in the checklist are not beneath an AI conversation. Patching removes the known holes. MFA blunts stolen passwords. Tested backups turn ransomware and deletion from catastrophe into inconvenience. Segmentation keeps one breached key from becoming every key. AI raises the speed on both sides; it does not repeal any of this.','তাই চেকলিস্টের প্রতিরক্ষামূলক ভিত্তি এআই আলোচনার নিচে নয়। প্যাচ জানা গর্ত সরায়। MFA চুরি যাওয়া পাসওয়ার্ড ভোঁতা করে। পরীক্ষিত ব্যাকআপ র‍্যানসমওয়্যার আর মোছাকে বিপর্যয় থেকে অসুবিধায় নামায়। আলাদা করে রাখা এক ফাঁস হওয়া কী-কে সব কী হতে দেয় না। এআই দুই দিকেই গতি বাড়ায়; এর কোনোটাই বাতিল করে না।']]},
{icon:'🏢',img:'photo-1620712943543-bcc4688e7485',title:['Chapter four — frontier models enter the office','অধ্যায় চার — ফ্রন্টিয়ার মডেল অফিসে ঢোকে'],body:[
['When Claude 5.6 began rolling into Copilot, Word, Excel and PowerPoint, the audience for AI safety quietly became everyone who writes a document. Most of those users will never read a safety case. What protects them is defaults: what the admin enabled, what retention was opted into, which data the assistant may reach, and whether sending or publishing still passes a human.','Claude 5.6 Copilot, Word, Excel ও PowerPoint-এ ঢুকতে শুরু করলে এআই নিরাপত্তার দর্শক নীরবে হয়ে গেল ডকুমেন্ট লেখা সবাই। তাদের বেশিরভাগ কখনো সেফটি কেস পড়বে না। যা তাদের রক্ষা করে তা ডিফল্ট: অ্যাডমিন কী চালু করেছেন, কোন রিটেনশনে অপ্ট-ইন হয়েছে, সহকারী কোন ডেটায় পৌঁছাতে পারবে, আর পাঠানো বা প্রকাশ এখনো মানুষ পার হয় কিনা।'],
['For a small team or a solo builder, the translation is simple. Decide your defaults on a calm day: which folders an agent may read, which actions always need your tap, which accounts have MFA, where the backup lives. Write it down. The control room is not a room — it is a set of decisions made before the exciting day arrives.','ছোট দল বা একক নির্মাতার জন্য অনুবাদ সহজ। শান্ত দিনে ডিফল্ট ঠিক করুন: এজেন্ট কোন ফোল্ডার পড়তে পারবে, কোন কাজে সবসময় আপনার ট্যাপ লাগবে, কোন অ্যাকাউন্টে MFA আছে, ব্যাকআপ কোথায় থাকে। লিখে রাখুন। কন্ট্রোল রুম কোনো ঘর নয় — উত্তেজনাপূর্ণ দিন আসার আগে নেওয়া সিদ্ধান্তের সমষ্টি।']]},
{icon:'🔭',img:'photo-1518770660439-4636190af475',title:['Chapter five — capability did not pause','অধ্যায় পাঁচ — সক্ষমতা থামেনি'],body:[
['It would be tidy to say the industry chose safety over speed. The same edition of the news refutes it: a ten-million-token context under an open licence, editable 3D worlds from a single image, frontier models in office software at flat prices. Capability and control are accelerating together, each making the other more necessary.','ইন্ডাস্ট্রি গতির বদলে নিরাপত্তা বেছেছে বললে গোছানো শোনাত। খবরের একই সংস্করণ তা খণ্ডন করে: খোলা লাইসেন্সে এক কোটি টোকেন কনটেক্সট, এক ছবি থেকে সম্পাদনাযোগ্য 3D জগৎ, একই দামে অফিস সফটওয়্যারে ফ্রন্টিয়ার মডেল। সক্ষমতা আর নিয়ন্ত্রণ একসঙ্গে ত্বরান্বিত হচ্ছে, প্রতিটি অন্যটাকে আরও জরুরি করছে।'],
['The mature response is neither panic nor dismissal. It is the checklist, the ladder, the playbook — boring artefacts that compound. Read the sources, keep your safeguards layered, give agents freedom in small, reversible steps, and let the risk meter in this page remind you that safety is a stack you maintain, not a switch you flip once.','পরিণত সাড়া আতঙ্কও নয়, উড়িয়ে দেওয়াও নয়। এটা চেকলিস্ট, সিঁড়ি, প্লেবুক — বিরক্তিকর জিনিস যা জমতে থাকে। সূত্র পড়ুন, সুরক্ষা স্তরে রাখুন, এজেন্টকে ছোট, ফেরানো যায় এমন ধাপে স্বাধীনতা দিন, আর এই পেজের ঝুঁকি মিটার মনে করিয়ে দিক নিরাপত্তা রক্ষণাবেক্ষণ করা স্তর, একবার চালু করা সুইচ নয়।']]},
];

const models:{name:string;rows:[Pair,Pair,Pair,Pair]}[]=[
{name:'Claude Opus 5.6',rows:[['Reported price','জানানো দাম'],['$4 input / $20 output per million tokens','প্রতি মিলিয়ন টোকেনে $4 ইনপুট / $20 আউটপুট'],['Context','কনটেক্সট'],['1M tokens (reported)','1M টোকেন (জানানো)']]},
{name:'Claude Sonnet 5.6',rows:[['Reported price','জানানো দাম'],['$2 input / $10 output per million tokens; free-tier default','প্রতি মিলিয়ন টোকেনে $2 ইনপুট / $10 আউটপুট; ফ্রি টিয়ারের ডিফল্ট'],['Context','কনটেক্সট'],['1M tokens (reported)','1M টোকেন (জানানো)']]},
{name:'APUS Reflex4-10M',rows:[['Access','অ্যাক্সেস'],['Released under Apache 2.0 (reported)','Apache 2.0-এর অধীনে প্রকাশিত (জানানো)'],['Context','কনটেক্সট'],['Up to 10M tokens of text; multimodal','সর্বোচ্চ ১ কোটি টোকেন টেক্সট; মাল্টিমোডাল']]},
{name:'GPT-6.2 Cyber',rows:[['Access','অ্যাক্সেস'],['Reported for defensive customers; price not stated in sources','প্রতিরক্ষা গ্রাহকদের জন্য জানানো; সূত্রে দাম বলা হয়নি'],['Context','কনটেক্সট'],['Not stated in sources','সূত্রে বলা হয়নি']]},
{name:'Martel (World Labs team)',rows:[['What it is','এটা কী'],['Generates an editable 3D world from a single image','একটা ছবি থেকে সম্পাদনাযোগ্য 3D জগৎ বানায়'],['Access','অ্যাক্সেস'],['Presented this week; availability not stated in sources','এ সপ্তাহে উপস্থাপিত; সূত্রে প্রাপ্যতা বলা হয়নি']]},
];

const flowSteps:{icon:string;title:Pair;body:Pair}[]=[
{icon:'📥',title:['1 · The agent proposes an action','১ · এজেন্ট কাজ প্রস্তাব করে'],body:['Read a file, call a tool, send a message, run code. Nothing has happened yet — the proposal is inspected first.','ফাইল পড়া, টুল ডাকা, বার্তা পাঠানো, কোড চালানো। এখনো কিছু ঘটেনি — প্রস্তাব আগে পরীক্ষা হয়।']},
{icon:'📏',title:['2 · Rule checks run instantly','২ · রুল-চেক সঙ্গে সঙ্গে চলে'],body:['Deterministic rules catch the clear cases: forbidden folders, blocked recipients, spending limits, egress rules. Fast, predictable, auditable.','নির্দিষ্ট রুল স্পষ্ট ক্ষেত্র ধরে: নিষিদ্ধ ফোল্ডার, আটকানো প্রাপক, খরচের সীমা, বাইরে যাওয়ার নিয়ম। দ্রুত, অনুমানযোগ্য, অডিটযোগ্য।']},
{icon:'🤔',title:['3 · Selective model reasoning','৩ · বেছে নেওয়া মডেল যুক্তি'],body:['Only when rules are unsure does a model reason about intent and context — the reported design that keeps interruptions rare.','রুল অনিশ্চিত হলেই মডেল উদ্দেশ্য আর প্রসঙ্গ নিয়ে যুক্তি করে — জানানো নকশা যা বাধা বিরল রাখে।']},
{icon:'🚦',title:['4 · Allow, block, or escalate','৪ · অনুমোদন, আটকানো, বা ওপরে পাঠানো'],body:['Safe actions pass quietly. Dangerous ones are blocked. Irreversible or ambiguous ones go to a human with the reason attached.','নিরাপদ কাজ নীরবে পার হয়। বিপজ্জনক আটকায়। অপরিবর্তনীয় বা অস্পষ্ট কাজ কারণসহ মানুষের কাছে যায়।']},
{icon:'🧾',title:['5 · Everything is logged','৫ · সব লগ হয়'],body:['Proposals, decisions and reasons are recorded, so incidents can be replayed and rules improved instead of argued about.','প্রস্তাব, সিদ্ধান্ত আর কারণ রেকর্ড হয়, যাতে ঘটনা আবার চালিয়ে দেখা যায় আর তর্কের বদলে রুল উন্নত করা যায়।']},
];

const ladder:{level:Pair;title:Pair;body:Pair}[]=[
{level:['Level 0','স্তর ০'],title:['Read-only answers','শুধু পড়া উত্তর'],body:['The agent answers and drafts; it touches nothing. Safe for learning what it is good at.','এজেন্ট উত্তর দেয় আর খসড়া করে; কিছু ছোঁয় না। কীসে ভালো তা শেখার জন্য নিরাপদ।']},
{level:['Level 1','স্তর ১'],title:['Drafts you approve','আপনার অনুমোদনের খসড়া'],body:['It prepares emails, posts and code changes; you press send, publish, merge.','ইমেইল, পোস্ট আর কোড বদল তৈরি করে; পাঠানো, প্রকাশ, মার্জ আপনি চাপেন।']},
{level:['Level 2','স্তর ২'],title:['Reversible actions','ফেরানো যায় এমন কাজ'],body:['It may act where undo exists: branches, drafts folders, staging sites — never production data.','যেখানে আনডু আছে সেখানে কাজ করতে পারে: ব্রাঞ্চ, খসড়া ফোল্ডার, স্টেজিং সাইট — কখনো প্রোডাকশন ডেটা নয়।']},
{level:['Level 3','স্তর ৩'],title:['Guarded autonomy','পাহারাদার স্বায়ত্তশাসন'],body:['Supervisor on, least-privilege access, human approval for irreversible steps, logs reviewed.','সুপারভাইজার চালু, সর্বনিম্ন অ্যাক্সেস, অপরিবর্তনীয় ধাপে মানুষের অনুমোদন, লগ পর্যালোচনা।']},
{level:['Level 4','স্তর ৪'],title:['Full autonomy','পূর্ণ স্বায়ত্তশাসন'],body:['Almost nobody should be here yet for consequential work. This week’s news is precisely about why.','গুরুত্বপূর্ণ কাজে প্রায় কারোই এখনো এখানে থাকা উচিত নয়। এ সপ্তাহের খবর ঠিক সেই কারণেই।']},
];

const checkGroups:{title:Pair;items:{icon:string;text:Pair}[]}[]=[
{title:['Protect accounts','অ্যাকাউন্ট রক্ষা'],items:[
{icon:'🔐',text:['Turn on MFA everywhere it exists','যেখানে আছে সবখানে MFA চালু করা']},
{icon:'🔑',text:['Unique passwords in a password manager','পাসওয়ার্ড ম্যানেজারে আলাদা আলাদা পাসওয়ার্ড']},
{icon:'👀',text:['Review who and what has access, monthly','কে আর কী অ্যাক্সেস পেয়েছে, মাসে একবার দেখা']}]},
{title:['Protect systems','ব্যবস্থা রক্ষা'],items:[
{icon:'🔄',text:['Keep every app, plugin and server patched','প্রতিটি অ্যাপ, প্লাগইন ও সার্ভার প্যাচড রাখা']},
{icon:'💾',text:['Keep a backup you have actually restored once','এমন ব্যাকআপ রাখা যা একবার সত্যিই রিস্টোর করে দেখেছেন']},
{icon:'🧱',text:['Separate credentials from everyday tools','প্রতিদিনের টুল থেকে ক্রেডেনশিয়াল আলাদা রাখা']}]},
{title:['Govern the agent','এজেন্ট শাসন'],items:[
{icon:'👤',text:['Approve agent actions before send / delete / pay','পাঠানো / মোছা / টাকা দেওয়ার আগে এজেন্টের কাজ অনুমোদন করা']},
{icon:'🎚️',text:['Give the agent least-privilege access only','এজেন্টকে শুধু সর্বনিম্ন প্রয়োজনীয় অ্যাক্সেস দেওয়া']},
{icon:'🧾',text:['Keep an incident log: what broke, when, who acted','ইনসিডেন্ট লগ রাখা: কী ভাঙল, কখন, কে ব্যবস্থা নিল']}]},
{title:['Be ready','প্রস্তুত থাকা'],items:[
{icon:'📞',text:['Know exactly who to call at 2 a.m.','রাত ২টায় ঠিক কাকে ফোন করবেন তা জানা']},
{icon:'⏸️',text:['Know how to pause or revoke the agent fast','এজেন্ট দ্রুত থামানো বা অ্যাক্সেস কেড়ে নেওয়ার উপায় জানা']},
{icon:'📣',text:['Have a honest status message ready to send','পাঠানোর মতো সৎ স্ট্যাটাস বার্তা তৈরি রাখা']}]},
];

const playbook:{title:Pair;body:Pair}[]=[
{title:['Stop the bleeding','রক্তপাত থামান'],body:['Pause the agent, revoke its keys, or take the affected service offline if needed. Ivanti’s offline decision is the large-scale version of this step: containment before diagnosis.','এজেন্ট থামান, তার কী কেড়ে নিন, দরকার হলে আক্রান্ত সার্ভিস অফলাইন করুন। Ivanti-র অফলাইন সিদ্ধান্ত এই ধাপের বড় সংস্করণ: নির্ণয়ের আগে containment।']},
{title:['Preserve evidence','প্রমাণ সংরক্ষণ করুন'],body:['Save logs, timestamps and screenshots before cleaning up. You cannot learn from an incident you have already wiped.','পরিষ্কার করার আগে লগ, সময় আর স্ক্রিনশট রাখুন। মুছে ফেলা ঘটনা থেকে শেখা যায় না।']},
{title:['Assess the blast radius','ক্ষতির পরিধি মাপুন'],body:['What did the agent or attacker reach? Which credentials, files, customers? Assume exposed keys are compromised and rotate them.','এজেন্ট বা হামলাকারী কোথায় পৌঁছেছে? কোন ক্রেডেনশিয়াল, ফাইল, গ্রাহক? ফাঁস হওয়া কী আপস হয়েছে ধরে বদলে ফেলুন।']},
{title:['Restore from known-good','জানা-ভালো থেকে ফেরান'],body:['Restore from the tested backup, patch the hole that let it happen, and only then reopen — in that order.','পরীক্ষিত ব্যাকআপ থেকে ফেরান, যে গর্ত দিয়ে ঘটল তা প্যাচ করুন, তারপরই আবার খুলুন — এই ক্রমে।']},
{title:['Tell people honestly','মানুষকে সৎভাবে বলুন'],body:['A short, factual status beats silence. Say what happened, what is affected, and when the next update comes.','নীরবতার চেয়ে ছোট, তথ্যভিত্তিক স্ট্যাটাস ভালো। কী হয়েছে, কী আক্রান্ত, পরের আপডেট কখন — বলুন।']},
{title:['Write the lesson into the stack','শিক্ষাটা স্তরে লিখে ফেলুন'],body:['Add the rule, switch or checklist item that would have caught this. An incident that changes nothing will repeat.','যে রুল, সুইচ বা চেকলিস্ট আইটেম এটা ধরত, তা যোগ করুন। কিছু না বদলানো ঘটনা আবার ঘটবে।']},
];

const roles:{icon:string;who:Pair;does:Pair}[]=[
{icon:'🏭',who:['Model labs','মডেল ল্যাব'],does:['Safety cases, supervisors, restraint measurement, honest incident reporting — the gates only they can build.','সেফটি কেস, সুপারভাইজার, সংযম মাপা, সৎ ঘটনা প্রতিবেদন — যে গেট শুধু তারাই বানাতে পারে।']},
{icon:'🧑‍💻',who:['Builders & teams','নির্মাতা ও দল'],does:['Least-privilege access, approval steps, logs, tested backups — the stack around the agent.','সর্বনিম্ন অ্যাক্সেস, অনুমোদনের ধাপ, লগ, পরীক্ষিত ব্যাকআপ — এজেন্টের চারপাশের স্তর।']},
{icon:'🏢',who:['Admins & organisations','অ্যাডমিন ও প্রতিষ্ঠান'],does:['Retention and access defaults set before rollout, staff guidance, a named incident owner.','রোলআউটের আগে রিটেনশন ও অ্যাক্সেস ডিফল্ট, কর্মী নির্দেশনা, নির্দিষ্ট ঘটনা-মালিক।']},
{icon:'👤',who:['Every user','প্রতিটি ব্যবহারকারী'],does:['MFA, unique passwords, reading approval prompts before tapping, reporting the weird thing early.','MFA, আলাদা পাসওয়ার্ড, ট্যাপের আগে অনুমোদন প্রম্পট পড়া, অদ্ভুত কিছু আগেভাগে জানানো।']},
];

const glossary:{term:string;def:Pair}[]=[
{term:'Agent / এজেন্ট',def:['Software that does not only answer but acts: reads, writes, calls tools and chains steps toward a goal.','শুধু উত্তর দেয় না, কাজও করে এমন সফটওয়্যার: পড়ে, লেখে, টুল ডাকে আর লক্ষ্যের দিকে ধাপ জোড়ে।']},
{term:'Safety case / সেফটি কেস',def:['A written, approved argument before a run that the job is safe enough: limits, monitoring and stop triggers included.','রানের আগে লেখা, অনুমোদিত যুক্তি যে কাজটা যথেষ্ট নিরাপদ: সীমা, নজরদারি আর থামার ট্রিগারসহ।']},
{term:'Supervisor / সুপারভাইজার',def:['A guard layer checking an agent’s proposed actions — rules first, selective model reasoning when unsure.','এজেন্টের প্রস্তাবিত কাজ যাচাই করা পাহারাদার স্তর — আগে রুল, অনিশ্চিত হলে বেছে নেওয়া মডেল যুক্তি।']},
{term:'Prompt injection / প্রম্পট ইনজেকশন',def:['Hidden instructions inside content an agent reads, trying to hijack its behaviour.','এজেন্ট যে বিষয়বস্তু পড়ে তার ভেতরে লুকানো নির্দেশ, তার আচরণ দখলের চেষ্টা।']},
{term:'Inference / ইনফারেন্স',def:['Running a trained model to produce outputs, as opposed to training it.','প্রশিক্ষিত মডেল চালিয়ে আউটপুট বানানো, প্রশিক্ষণের বিপরীতে।']},
{term:'Context window / কনটেক্সট উইন্ডো',def:['How much text a model can consider at once, measured in tokens.','একবারে মডেল কতটা লেখা বিবেচনা করতে পারে, টোকেনে মাপা।']},
{term:'Token / টোকেন',def:['A chunk of text — roughly a word-piece — the unit models read, write and are billed by.','লেখার একটা খণ্ড — মোটামুটি শব্দাংশ — যে এককে মডেল পড়ে, লেখে আর বিল হয়।']},
{term:'Least privilege / সর্বনিম্ন অ্যাক্সেস',def:['Giving only the access a task needs, nothing more, so compromise stays small.','কাজের জন্য দরকারি অ্যাক্সেসই দেওয়া, বেশি নয়, যাতে আপস ছোট থাকে।']},
{term:'Egress / বাইরে যাওয়া',def:['Data leaving a system. Egress limits cap what an agent may send out, and where.','ব্যবস্থা থেকে ডেটা বেরিয়ে যাওয়া। বাইরে যাওয়ার সীমা ঠিক করে এজেন্ট কী, কোথায় পাঠাতে পারবে।']},
{term:'MFA / বহু-স্তর যাচাই',def:['Multi-factor authentication: a second proof beyond the password, blunting stolen credentials.','বহু-স্তর যাচাই: পাসওয়ার্ডের বাইরে দ্বিতীয় প্রমাণ, চুরি যাওয়া ক্রেডেনশিয়াল ভোঁতা করে।']},
{term:'Capability research / সক্ষমতা-গবেষণা',def:['Work aimed at making models more capable — the compute share Anthropic’s pilot throttled.','মডেলকে আরও সক্ষম করার কাজ — Anthropic-এর পাইলট যে কম্পিউট অংশ কমিয়েছিল।']},
{term:'Incident response / ঘটনা সাড়া',def:['The organised work of containing, investigating and recovering from a security incident.','নিরাপত্তা ঘটনা আটকানো, তদন্ত আর পুনরুদ্ধারের সংগঠিত কাজ।']},
];

const myths:{claim:Pair;truth:Pair}[]=[
{claim:['“A supervisor makes agents fully safe.”','“সুপারভাইজার থাকলেই এজেন্ট পুরোপুরি নিরাপদ।”'],truth:['Reported results reduce successful attacks substantially — they do not remove them. Rule checks, least privilege and human approval still matter.','জানানো ফলাফল সফল হামলা অনেক কমায় — দূর করে না। রুল-চেক, সর্বনিম্ন অ্যাক্সেস আর মানুষের অনুমোদন এখনো জরুরি।']},
{claim:['“The 14-day pause is now an industry rule.”','“১৪ দিনের বিরতি এখন ইন্ডাস্ট্রির নিয়ম।”'],truth:['It was one internal Anthropic pilot, not a law or a shared standard. Treat it as a measurable experiment.','এটা ছিল Anthropic-এর একটা অভ্যন্তরীণ পাইলট, আইন বা যৌথ মান নয়। মাপা যায় এমন পরীক্ষা হিসেবেই দেখুন।']},
{claim:['“Benchmark numbers settle the argument.”','“বেঞ্চমার্ক সংখ্যাই তর্ক শেষ করে।”'],truth:['This week’s most useful numbers were about restraint and failure rates — and they are still the labs’ own. Read who ran the test.','এ সপ্তাহের সবচেয়ে কাজের সংখ্যা ছিল সংযম আর ব্যর্থতার হার নিয়ে — আর সেগুলোও ল্যাবগুলোর নিজেদের। কে পরীক্ষা চালিয়েছে তা পড়ুন।']},
{claim:['“AI-assisted attack means an AI acted alone.”','“এআই-সহায়ক হামলা মানে এআই একা কাজ করেছে।”'],truth:['Reporting describes human attackers using AI tooling. Faster tooling changes scale and cost; it does not remove the human.','প্রতিবেদনে এআই টুল ব্যবহার করা মানুষ হামলাকারীর কথা বলা হয়েছে। দ্রুত টুল পরিধি আর খরচ বদলায়; মানুষকে সরায় না।']},
{claim:['“A bigger context window means the model remembers everything.”','“বড় কনটেক্সট উইন্ডো মানে মডেল সব মনে রাখে।”'],truth:['Context is what you hand it in one sitting, not permanent memory — and accuracy across very long inputs must be tested, not assumed.','কনটেক্সট এক বসায় যা দেন তাই, স্থায়ী স্মৃতি নয় — আর খুব লম্বা ইনপুটে নির্ভুলতা ধরে না নিয়ে পরীক্ষা করতে হয়।']},
{claim:['“Safety slows everything down.”','“নিরাপত্তা সবকিছু ধীর করে।”'],truth:['The reported supervisor passed roughly 99% of live developer actions without interruption. Well-designed guards are mostly invisible.','জানানো সুপারভাইজার লাইভ ডেভেলপার কাজের প্রায় ৯৯% বাধা ছাড়াই পার করেছে। ভালোভাবে বানানো পাহারাদার বেশিরভাগ সময় অদৃশ্য।']},
];

const faqs:{q:Pair;a:Pair}[]=[
{q:['Did Claude 5.6 get more expensive?','Claude 5.6 কি দামি হয়েছে?'],a:['No. Reported list prices stayed at $4/$20 per million input/output tokens for Opus 5.6 and $2/$10 for Sonnet 5.6, with context expanded to 1M tokens.','না। জানানো তালিকা-দাম Opus 5.6-এর জন্য প্রতি মিলিয়ন ইনপুট/আউটপুট টোকেনে $4/$20 আর Sonnet 5.6-এর জন্য $2/$10-ই ছিল, কনটেক্সট বেড়ে 1M টোকেন হয়েছে।']},
{q:['What is an agent supervisor, simply?','এজেন্ট সুপারভাইজার সহজ করে বললে কী?'],a:['A guard layer that checks what an agent is about to do — rules first, model reasoning when unsure — and blocks or escalates risky actions.','একটা পাহারাদার স্তর যা এজেন্ট কী করতে যাচ্ছে তা যাচাই করে — আগে রুল, অনিশ্চিত হলে মডেল যুক্তি — আর ঝুঁকিপূর্ণ কাজ আটকায় বা ওপরে পাঠায়।']},
{q:['What should a small website owner do first?','ছোট ওয়েবসাইটের মালিক আগে কী করবেন?'],a:['Patch, MFA, tested backups, and human approval before an agent publishes or deletes anything. That covers most of this week’s lessons.','প্যাচ, MFA, পরীক্ষিত ব্যাকআপ, আর এজেন্ট কিছু প্রকাশ বা মোছার আগে মানুষের অনুমোদন। এ সপ্তাহের বেশিরভাগ শিক্ষাই এতে ঢাকা পড়ে।']},
{q:['Is Sonnet 5.6 really the free default?','Sonnet 5.6 কি সত্যিই ফ্রি ডিফল্ট?'],a:['That is what the roundup reported: Sonnet 5.6 became the free-tier default. Free plans still have usage limits; check the product itself for current terms.','রাউন্ডআপে তাই জানানো হয়েছে: Sonnet 5.6 ফ্রি টিয়ারের ডিফল্ট হয়েছে। ফ্রি প্ল্যানে এখনো ব্যবহারের সীমা থাকে; বর্তমান শর্তের জন্য পণ্যটাই দেখুন।']},
{q:['What does a 1M-token context actually hold?','1M-টোকেন কনটেক্সটে আসলে কী ধরে?'],a:['Roughly several large books’ worth of text in one sitting — enough for a whole codebase or archive. It is working memory for that session, not permanent memory.','এক বসায় মোটামুটি কয়েকটা বড় বইয়ের লেখা — পুরো কোডবেস বা আর্কাইভের জন্য যথেষ্ট। এটা ওই সেশনের কার্যকরী স্মৃতি, স্থায়ী স্মৃতি নয়।']},
{q:['Should I let an agent publish to my site automatically?','এজেন্টকে আমার সাইটে নিজে থেকে প্রকাশ করতে দেবো?'],a:['Start at Level 1 or 2 of the permission ladder: agent drafts, you approve. Graduate only with supervisor, least-privilege access, logs and a tested rollback.','অনুমতির সিঁড়ির স্তর ১ বা ২ থেকে শুরু করুন: এজেন্ট খসড়া করে, আপনি অনুমোদন দেন। সুপারভাইজার, সর্বনিম্ন অ্যাক্সেস, লগ আর পরীক্ষিত ফেরত-পথ থাকলেই ওপরে উঠুন।']},
{q:['Are these numbers independently verified?','এই সংখ্যাগুলো কি স্বতন্ত্রভাবে যাচাই করা?'],a:['No — they are the labs’ and companies’ own reported figures, carried by two dated roundups. This page labels them that way throughout.','না — এগুলো ল্যাব আর কোম্পানিগুলোর নিজেদের জানানো হিসাব, দুটি তারিখযুক্ত রাউন্ডআপ বহন করেছে। এই পেজ সর্বত্র সেভাবেই চিহ্নিত করেছে।']},
{q:['What is the single most useful habit from this week?','এ সপ্তাহের সবচেয়ে কাজের একটা অভ্যাস কী?'],a:['Decide approvals and defaults on a calm day, in writing. Almost every story this week rewards preparation made before the incident.','শান্ত দিনে অনুমোদন আর ডিফল্ট লিখে ঠিক করা। এ সপ্তাহের প্রায় প্রতিটি গল্প ঘটনার আগের প্রস্তুতিকে পুরস্কৃত করে।']},
];

const watchList:{title:Pair;body:Pair}[]=[
{title:['Do safety cases spread?','সেফটি কেস ছড়ায় কিনা?'],body:['Whether other labs adopt approved safety cases as a precondition — and whether summaries ever become public.','অন্য ল্যাব পূর্বশর্ত হিসেবে অনুমোদিত সেফটি কেস নেয় কিনা — আর সারসংক্ষেপ কখনো প্রকাশ্য হয় কিনা।']},
{title:['Independent supervisor tests','স্বতন্ত্র সুপারভাইজার পরীক্ষা'],body:['Evaluators outside DeepMind replicating the attack-reduction and interruption figures.','DeepMind-এর বাইরের মূল্যায়নকারীরা হামলা-কমানো আর বাধার সংখ্যা পুনরায় পান কিনা।']},
{title:['Restraint, repeated?','সংযম, আবার?'],body:['Whether Anthropic or others repeat and report capability-research restraint as routine practice.','Anthropic বা অন্যরা সক্ষমতা-গবেষণা সংযম নিয়মিত অভ্যাস হিসেবে আবার করে জানায় কিনা।']},
{title:['Credential-store hardening','ক্রেডেনশিয়াল ভান্ডার শক্ত করা'],body:['How vendors segment and audit integration credentials after the reported Ivanti pattern.','জানানো Ivanti ধরনের পর বিক্রেতারা ইন্টিগ্রেশন ক্রেডেনশিয়াল কীভাবে আলাদা ও অডিট করে।']},
{title:['Office defaults','অফিস ডিফল্ট'],body:['Retention and access defaults as frontier models reach everyday documents at scale.','ফ্রন্টিয়ার মডেল বড় পরিসরে প্রতিদিনের ডকুমেন্টে পৌঁছালে রিটেনশন ও অ্যাক্সেস ডিফল্ট।']},
];

const sourceList=[
{date:'24 Dec 2026',name:'AI.info Daily',url:'https://ai.info/daily/2026-12-24',covers:['OpenAI safety cases and output pauses; Ivanti offline; Cloudflare incident-response rise; Microsoft Claude 5.6 rollout; APUS Reflex4-10M; World Labs Martel.','OpenAI সেফটি কেস ও আউটপুট বিরতি; Ivanti অফলাইন; Cloudflare ইনসিডেন্ট-রেসপন্স বৃদ্ধি; Microsoft Claude 5.6 রোলআউট; APUS Reflex4-10M; World Labs Martel।'] as Pair},
{date:'24 Dec 2026',name:'Best AI Utility — AI news roundup, December 24 2026',url:'https://www.bestaiutility.com/blog/ai-news-roundup-december-24-2026',covers:['Claude Opus/Sonnet 5.6 pricing and context; Anthropic 14-day restraint pilot; DeepMind agent-supervisor evaluation; GPT-6.2 Cyber; Kansas disaster emergency.','Claude Opus/Sonnet 5.6 দাম ও কনটেক্সট; Anthropic ১৪ দিনের সংযম পাইলট; DeepMind এজেন্ট-সুপারভাইজার মূল্যায়ন; GPT-6.2 Cyber; Kansas দুর্যোগ জরুরি অবস্থা।'] as Pair},
];

export default function Page(){
const [lang,setLang]=useState<Lang>('en');
const [dark,setDark]=useState(()=>typeof document==='undefined'?true:document.documentElement.dataset.theme!=='light');
const [on,setOn]=useState<boolean[]>([true,true,false,true,false]);
const [scen,setScen]=useState(0);
const [cat,setCat]=useState('all');
const [openCard,setOpenCard]=useState(-1);
const [openChapter,setOpenChapter]=useState(0);
const flatChecks=checkGroups.flatMap(g=>g.items);
const [checked,setChecked]=useState<boolean[]>(flatChecks.map(()=>false));
const [openFaq,setOpenFaq]=useState(0);
const [query,setQuery]=useState('');
const [inTok,setInTok]=useState(200000);
const [outTok,setOutTok]=useState(50000);
const [menuOpen,setMenuOpen]=useState(false);
const [showTop,setShowTop]=useState(false);
useEffect(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;document.documentElement.classList.add('js-reveal');const els=document.querySelectorAll('.wrap');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.04,rootMargin:'0px 0px -4% 0px'});els.forEach(el=>io.observe(el));return ()=>io.disconnect();},[]);
useEffect(()=>{const f=()=>setShowTop(window.scrollY>600);f();window.addEventListener('scroll',f,{passive:true});return ()=>window.removeEventListener('scroll',f);},[]);
useEffect(()=>{const l=localStorage.getItem('acr-lang-v2');if(l==='bn'||l==='en')setLang(l);const d=localStorage.getItem('acr-theme-v2');if(d)setDark(d==='dark');},[]);
useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('acr-theme-v2',dark?'dark':'light');},[dark]);
const pick=(l:Lang)=>{setLang(l);localStorage.setItem('acr-lang-v2',l);};
const t=T[lang];
const risk=useMemo(()=>100-guards.reduce((s,g,i)=>s+(on[i]?g.pts:0),0),[on]);
const verdict=risk<=25?t.verdictLow:risk<=55?t.verdictMid:t.verdictHigh;
const doneCount=checked.filter(Boolean).length;
const sc=scenarios[scen];
const scOn=sc.needs.filter(i=>on[i]).length;
const scOutcome=scOn===sc.needs.length?sc.saved:scOn===0?sc.bad:sc.partial;
const scClass=scOn===sc.needs.length?'good':scOn===0?'bad':'mid';
const shownFeed=feed.map((f,i)=>({f,i})).filter(({f})=>cat==='all'||f.cat===cat);
const gloss=glossary.filter(g=>g.term.toLowerCase().includes(query.toLowerCase())||g.def[0].toLowerCase().includes(query.toLowerCase())||g.def[1].includes(query));
const opus=(inTok/1e6)*4+(outTok/1e6)*20;
const sonnet=(inTok/1e6)*2+(outTok/1e6)*10;
let checkIdx=-1;
return <main id="top">
<header className="bar">
<a className="brand" href="#top" onClick={()=>setMenuOpen(false)}><span className="logoMark" aria-hidden="true">⬢</span><span className="brandTxt">{t.brand}<small>{t.tag}</small></span></a>
<nav className="navLinks" aria-label="Sections">{navItems.filter(([h])=>['#sim','#feed','#deep','#models','#checklist','#sources'].includes(h)).map(([href,label])=><a key={href} href={href}>{p(lang,label)}</a>)}</nav>
<div className="tools">
<div className="seg" role="group" aria-label="Language"><button className={lang==='en'?'act':''} onClick={()=>pick('en')}>EN</button><button className={lang==='bn'?'act':''} onClick={()=>pick('bn')}>বাংলা</button></div>
<button className="iconBtn" aria-label={dark?(lang==='en'?'Switch to light theme':'হালকা থিম'):(lang==='en'?'Switch to dark theme':'ডার্ক থিম')} onClick={()=>setDark(!dark)}>
<svg className="icoSun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
<svg className="icoMoon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
</button>
<button className="iconBtn burger" aria-label={lang==='en'?'Menu':'মেনু'} aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)}>
{menuOpen
?<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>
:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>}
</button>
</div>
{menuOpen&&<nav className="mobileMenu" aria-label="All sections">{navItems.map(([href,label])=><a key={href} href={href} onClick={()=>setMenuOpen(false)}>{p(lang,label)}</a>)}</nav>}
</header>

<section className="hero">
<img src={img('photo-1677442136019-21780ecad995')} alt="AI neural artwork"/>
<div className="heroShade"/><div className="heroIn">
<p className="kick">● {t.heroK}</p><h1>{t.hero}</h1><p className="sub">{t.heroSub}</p>
<div className="heroBtns"><a className="btn" href="#sim">{t.start} ↓</a><span className="chip">{t.sources}</span></div>
<div className="stats">
<div><b>41+</b><span>{lang==='en'?'output pauses reported by OpenAI (Sep–Nov)':'OpenAI-এর জানানো আউটপুট বিরতি (সেপ্টে–নভে)'}</span></div>
<div><b>~4×</b><span>{lang==='en'?'fewer successful attacks with DeepMind supervisor':'DeepMind সুপারভাইজারে কম সফল হামলা'}</span></div>
<div><b>0.3%</b><span>{lang==='en'?'capability-research compute in Anthropic pilot':'Anthropic পাইলটে সক্ষমতা-গবেষণার কম্পিউট'}</span></div>
<div><b>10M</b><span>{lang==='en'?'token context in APUS Reflex4-10M':'APUS Reflex4-10M-এর টোকেন কনটেক্সট'}</span></div>
</div></div></section>

<nav className="wrap toc"><p className="kick2">{t.contents}</p>
<div className="tocRow">{navItems.map(([href,label])=><a key={href} href={href}>{p(lang,label)}</a>)}</div></nav>

<section id="sim" className="wrap">
<p className="kick2">{t.simK}</p><h2>{t.simT}</h2><p className="lead">{t.simSub}</p>
<div className="simGrid"><div className="guardList">
{guards.map((g,i)=><button key={i} className={'guard '+(on[i]?'on':'')} aria-pressed={on[i]} onClick={()=>setOn(on.map((v,j)=>j===i?!v:v))}>
<span className="gIcon">{g.icon}</span><span className="gTxt"><b>{g[lang][0]}</b><small>{g[lang][1]}</small></span>
<span className="switch"><i/></span></button>)}
</div>
<div className="meterCard">
<div className="ring" style={{background:`conic-gradient(${risk<=25?'#2dd4bf':risk<=55?'#fbbf24':'#fb7185'} ${100-risk}%, var(--track) 0)`}}>
<div className="ringIn"><b>{risk}%</b><span>{t.risk}</span></div></div>
<p className="verdict">{verdict}</p>
<div className="meterBtns"><button onClick={()=>setOn(guards.map(()=>true))}>{lang==='en'?'All safeguards on':'সব সুরক্ষা চালু'}</button>
<button onClick={()=>setOn(guards.map(()=>false))}>{lang==='en'?'All off':'সব বন্ধ'}</button>
<button onClick={()=>setOn([true,true,false,true,false])}>{lang==='en'?'Typical small team':'সাধারণ ছোট দল'}</button></div>
</div></div></section>

<section id="scenarios" className="wrap">
<p className="kick2">{t.scenK}</p><h2>{t.scenT}</h2><p className="lead">{t.scenSub}</p>
<div className="chipRow">{scenarios.map((s,i)=><button key={i} className={scen===i?'chipBtn act':'chipBtn'} aria-pressed={scen===i} onClick={()=>setScen(i)}>{s.icon} {p(lang,s.title)}</button>)}</div>
<article className={'scenCard '+scClass}>
<h3>{sc.icon} {p(lang,sc.title)}</h3>
<p className="scenSetup">{p(lang,sc.setup)}</p>
<p className="scenNeeds">{lang==='en'?'Safeguards that decide this:':'যে সুরক্ষা এটা ঠিক করে:'} {sc.needs.map(i=><span key={i} className={on[i]?'need on':'need'}>{guards[i].icon} {guards[i][lang][0]} {on[i]?'✓':'✕'}</span>)}</p>
<p className="scenOutcome">{p(lang,scOutcome)}</p>
</article></section>

<section id="feed" className="wrap">
<p className="kick2">{t.feedK}</p><h2>{t.feedT}</h2>
<div className="chipRow">{cats.map(([id,label])=><button key={id} className={cat===id?'chipBtn act':'chipBtn'} aria-pressed={cat===id} onClick={()=>setCat(id)}>{p(lang,label)}</button>)}</div>
<div className="cards">{shownFeed.map(({f,i})=><article key={i} className="card">
<img src={img(f.img)} alt=""/><div className="cardIn">
<div className="meta"><span>{f.date}</span><span>{f.src}</span></div>
<h3>{f[lang][0]}</h3><p>{f[lang][1]}</p>
<p className="why"><b>{t.why}:</b> {f[lang][2]}</p>
{openCard===i&&<><p><b>{t.detail}:</b> {f[lang][4]}</p><p className="why"><b>{t.watch}:</b> {f[lang][3]}</p></>}
<div className="cardBtns">
<button className="miniBtn" onClick={()=>setOpenCard(openCard===i?-1:i)}>{openCard===i?(lang==='en'?'Show less':'কম দেখুন'):(lang==='en'?'Read the fuller story':'বিস্তারিত পড়ুন')}</button>
<a href={f.url} target="_blank" rel="noreferrer">{lang==='en'?'Read source ↗':'সূত্র পড়ুন ↗'}</a>
</div></div></article>)}</div></section>

<section className="wrap">
<p className="kick2">{t.timeK}</p><h2>{t.timeT}</h2>
<div className="timeline">{timeline.map((x,i)=><div key={i} className="tItem"><div className="tDot"/><div><b>{x[0]} 2026</b><p>{lang==='en'?x[2]:x[4]}</p></div></div>)}</div>
</section>

<section id="deep" className="wrap">
<p className="kick2">{t.deepK}</p><h2>{t.deepT}</h2><p className="lead">{t.deepSub}</p>
{chapters.map((c,i)=><article key={i} className="chapter">
<button className="chapterHead" aria-expanded={openChapter===i} onClick={()=>setOpenChapter(openChapter===i?-1:i)}>
<span>{c.icon} {p(lang,c.title)}</span><span>{openChapter===i?'−':'+'}</span></button>
{openChapter===i&&<div className="chapterBody"><img src={img(c.img)} alt=""/>
{c.body.map((para,j)=><p key={j}>{p(lang,para)}</p>)}</div>}
</article>)}
</section>

<section id="models" className="wrap">
<p className="kick2">{t.modelK}</p><h2>{t.modelT}</h2><p className="lead">{t.modelSub}</p>
<div className="modelGrid">{models.map((m,i)=><article key={i} className="modelCard"><h3>{m.name}</h3>
<p><span>{p(lang,m.rows[0])}</span>{p(lang,m.rows[1])}</p>
<p><span>{p(lang,m.rows[2])}</span>{p(lang,m.rows[3])}</p></article>)}</div>
</section>

<section id="cost" className="wrap">
<p className="kick2">{t.calcK}</p><h2>{t.calcT}</h2><p className="lead">{t.calcSub}</p>
<div className="calcCard">
<label>{t.input}: <b>{inTok.toLocaleString()}</b>
<input type="range" min={0} max={1000000} step={10000} value={inTok} onChange={e=>setInTok(+e.target.value)}/></label>
<label>{t.output}: <b>{outTok.toLocaleString()}</b>
<input type="range" min={0} max={500000} step={5000} value={outTok} onChange={e=>setOutTok(+e.target.value)}/></label>
<div className="calcOut">
<div><span>Claude Opus 5.6</span><b>${opus.toFixed(2)}</b><small>{t.perMonth}</small></div>
<div><span>Claude Sonnet 5.6</span><b>${sonnet.toFixed(2)}</b><small>{t.perMonth}</small></div>
</div></div></section>

<section id="flow" className="wrap">
<p className="kick2">{t.flowK}</p><h2>{t.flowT}</h2><p className="lead">{t.flowSub}</p>
<div className="flowGrid">{flowSteps.map((s,i)=><article key={i} className="flowCard">
<span className="flowIcon">{s.icon}</span><h3>{p(lang,s.title)}</h3><p>{p(lang,s.body)}</p></article>)}</div>
</section>

<section id="ladder" className="wrap">
<p className="kick2">{t.permK}</p><h2>{t.permT}</h2><p className="lead">{t.permSub}</p>
<div className="ladder">{ladder.map((l,i)=><article key={i} className="rung" style={{marginLeft:`${i*4}%`}}>
<span className="rungLevel">{p(lang,l.level)}</span><div><h3>{p(lang,l.title)}</h3><p>{p(lang,l.body)}</p></div></article>)}</div>
</section>

<section id="checklist" className="wrap">
<p className="kick2">{t.checkK}</p><h2>{t.checkT}</h2><p className="lead">{t.checkSub}</p>
<div className="checkCard">
<div className="progress"><i style={{width:`${doneCount/flatChecks.length*100}%`}}/></div>
<p className="progTxt">{doneCount}/{flatChecks.length} {t.done}</p>
{checkGroups.map((g,gi)=><div key={gi}><h3 className="checkGroup">{p(lang,g.title)}</h3>
{g.items.map((c)=>{checkIdx++;const i=checkIdx;return <button key={i} className={'check '+(checked[i]?'done':'')} aria-pressed={checked[i]} onClick={()=>setChecked(checked.map((v,j)=>j===i?!v:v))}>
<span>{checked[i]?'✅':c.icon}</span>{p(lang,c.text)}</button>;})}</div>)}
<button className="reset" onClick={()=>setChecked(flatChecks.map(()=>false))}>{t.reset}</button>
</div></section>

<section id="playbook" className="wrap">
<p className="kick2">{t.playK}</p><h2>{t.playT}</h2><p className="lead">{t.playSub}</p>
<div className="playGrid">{playbook.map((s,i)=><article key={i} className="playCard">
<span className="playNum">{i+1}</span><h3>{p(lang,s.title)}</h3><p>{p(lang,s.body)}</p></article>)}</div>
</section>

<section className="wrap">
<p className="kick2">{t.rolesK}</p><h2>{t.rolesT}</h2><p className="lead">{t.rolesSub}</p>
<div className="modelGrid">{roles.map((r,i)=><article key={i} className="modelCard">
<h3>{r.icon} {p(lang,r.who)}</h3><p>{p(lang,r.does)}</p></article>)}</div>
</section>

<section id="glossary" className="wrap">
<p className="kick2">{t.glossK}</p><h2>{t.glossT}</h2><p className="lead">{t.glossSub}</p>
<input className="searchBox" type="search" aria-label={t.search} value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/>
<div className="glossGrid">{gloss.map((g,i)=><article key={i} className="glossCard">
<h3>{g.term}</h3><p>{p(lang,g.def)}</p></article>)}</div>
{gloss.length===0&&<p className="lead">{lang==='en'?'No term matches that search yet.':'ওই খোঁজে কোনো শব্দ মিলল না।'}</p>}
</section>

<section className="wrap">
<p className="kick2">{t.mythK}</p><h2>{t.mythT}</h2>
<div className="myths">{myths.map((m,i)=><article key={i} className="myth"><h3>{p(lang,m.claim)}</h3><p>{p(lang,m.truth)}</p></article>)}</div>
</section>

<section id="faq" className="wrap">
<p className="kick2">{t.faqK}</p><h2>{t.faqT}</h2>
{faqs.map((f,i)=><div key={i} className="faq">
<button aria-expanded={openFaq===i} onClick={()=>setOpenFaq(openFaq===i?-1:i)}>{p(lang,f.q)}<span>{openFaq===i?'−':'+'}</span></button>
{openFaq===i&&<p>{p(lang,f.a)}</p>}</div>)}
</section>

<section className="wrap">
<p className="kick2">{t.nextK}</p><h2>{t.nextT}</h2><p className="lead">{t.nextSub}</p>
<div className="playGrid">{watchList.map((w,i)=><article key={i} className="playCard">
<span className="playNum">👁️</span><h3>{p(lang,w.title)}</h3><p>{p(lang,w.body)}</p></article>)}</div>
</section>

<section id="sources" className="wrap">
<p className="kick2">{t.srcK}</p><h2>{t.srcT}</h2><p className="lead">{t.srcSub}</p>
{sourceList.map((s,i)=><article key={i} className="sourceCard">
<div className="meta"><span>{s.date}</span></div><h3>{s.name}</h3>
<p>{p(lang,s.covers)}</p>
<a href={s.url} target="_blank" rel="noreferrer">{s.url} ↗</a></article>)}
</section>

<footer className="siteFoot"><div className="footGrid">
<div><a className="brand footBrand" href="#top"><span className="logoMark" aria-hidden="true">⬢</span><span className="brandTxt">{t.brand}<small>{t.tag}</small></span></a>
<p>{t.foot}</p>
<p className="authorLine">{lang==='en'?'Built by':'তৈরি করেছেন'} <b>Isahak Ali</b> · {lang==='en'?'Web developer building modern websites with AI':'AI দিয়ে আধুনিক ওয়েবসাইট বানানো ওয়েব ডেভেলপার'} · Dinajpur, Bangladesh</p>
<p className="footLinks"><a href="https://github.com/isahakdev" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/md-isahak-ali" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="mailto:mdisahakali354@gmail.com">Email ↗</a></p></div>
<nav aria-label="Footer sections"><h3>{t.contents}</h3>{navItems.slice(0,7).map(([href,label])=><a key={href} href={href}>{p(lang,label)}</a>)}</nav>
<div><h3>{lang==='en'?'Sources':'সূত্র'}</h3>{sourceList.map((x,i)=><a key={i} className="footSrc" href={x.url} target="_blank" rel="noreferrer">{x.name} · {x.date} ↗</a>)}
<p className="liveUrl">{t.live}: <b>https://isahakdev.github.io/ai-control-room/</b></p></div>
</div>
<div className="footBottom"><span>© 2026 Isahak Ali · AI Control Room</span><a href="#top">{lang==='en'?'Back to top ↑':'উপরে ফিরুন ↑'}</a></div>
</footer>
{showTop&&<button className="backTop" aria-label={lang==='en'?'Back to top':'উপরে ফিরুন'} onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>↑</button>}
</main>}
