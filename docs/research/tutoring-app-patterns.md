# How tutoring and learning apps handle finding, booking and returning

Research for [issue #2](https://github.com/RamadhaRanuh/TutorDek-Software-Engineer/issues/2). Pages read on 1 January 2027.

How to read this:

- **[Seen]**: text on the product's own public page or help article.
- **[Excerpt]**: the page blocked direct reading, so this comes from a search engine's summary of it. Weaker.
- **[Inference]**: my conclusion for TutorDek, not something a source says.

Pages were read as text, not screenshots. Element order is the order in the page's markup; visual position, size and phone layout were not checked. No account was created, and no app was installed.

## Summary

### Adopt

These are recommendations [Inference], each resting on the evidence in the linked section.

1. **Keep the three destinations visible in a bottom bar.** NN/g advises showing navigation as visible links when there are four or fewer. ([Navigation](#navigation))
2. **Tutor card, in this order:** photo and name; subject and level; rating with review count; sessions taught; one-line pitch; price per 1-hour session; next free time; one button, `Pilih jadwal`. Everything except next free time appears on at least one card studied. ([Cards](#tutor-cards))
3. **Show subject, level and time as filters up front;** put the rest behind `Filter`. Keep applied filters visible above the results. ([Search](#search-and-filters))
4. **Tutor profile order:** identity and proof, short intro, reviews, times, background, specialities. Keep price and the booking button reachable throughout. ([Profile](#tutor-profile))
5. **Four booking decisions at most:** subject and level, tutor, time, confirm. Starting from a tutor card skips the first two. TutorDek can drop the duration step that Preply and italki need, because every session is one hour. ([Booking](#booking-and-choosing-a-time))
6. **Support both entry orders in one flow:** tutor then time, and time then tutor. Cambly does both. `Pilihkan untukku` fits the second. ([Booking](#booking-and-choosing-a-time))
7. **Ask for signup only at confirm.** Browsing, profiles and times stay open, and the chosen tutor and time survive signup. ([Signup](#when-signup-is-required))
8. **Returning learners see one next action first:** the next session if there is one, otherwise the lesson to continue, otherwise book again with a past tutor. ([Returning](#what-a-returning-learner-sees))

### Avoid

- **A product catalogue as the home page or menu.** Ruangguru's menu lists over 20 products. ([Navigation](#navigation))
- **Booking by form, then waiting for staff to find a tutor.** ([Booking](#booking-and-choosing-a-time))
- **Paying before seeing who is free.** Ruangguru Privat's current online flow puts payment before tutor choice. ([Booking](#booking-and-choosing-a-time))
- **Countdown and "booked 35+ times" pressure,** and struck-through prices on every card. In a demo these would also be invented claims.
- **Long self-written bios on cards.** italki's run to several paragraphs in the markup.
- **A login wall before value.**
- **Streaks as the main reason to return.** They suit daily practice; a tutoring session is occasional. At most, keep one inside Belajar.

### Uncertain

- **Exactly where Preply, italki and Cambly ask for signup in booking.** Their help pages do not say, and the checkout was not entered.
- **Signed-in home screens** of all the products. Help pages describe some; none was seen.
- **Ruangguru's in-app navigation, tutor cards and time picker.** The scheduling site returned an empty shell.
- **Zenius's interface.** Its site refused automated reading.
- **Whether this card order is best for SD/SMP/SMA learners.** It combines precedents; no source tested it. Parents may also be the ones choosing.

## Evidence

### Navigation

| Product | Top-level navigation | Basis |
| --- | --- | --- |
| Preply, signed out | Find tutors, For business, Become a tutor, Proven Progress, Log In | [Seen](https://preply.com/en/online/math-tutors) |
| Preply, second menu in the same markup | Home, Find tutors, For business, Proven Progress, Become a tutor, Messages, Help | [Seen](https://preply.com/en/online/math-tutors); likely the mobile or signed-in menu [Inference] |
| Preply app | A bottom menu that includes Schedule | [Seen, help article](https://help.preply.com/en/articles/13924649-how-to-schedule-a-lesson) |
| italki | 1-on-1 teacher, Group Class, Community, Become a teacher, Sign up / Log in | [Seen](https://www.italki.com/en/teachers/english) |
| Cambly, signed out | Method, Tutors, Courses, Resources, Pro, Groups, Kids, Business, Log in, Sign up | [Seen](https://www.cambly.com/english) |
| Cambly Android | A Tutor tab at the bottom of the home page | [Seen, help article](https://studentsupport.cambly.com/hc/articles/360000312666-Schedule-a-lesson) |
| Ruangguru | A Produk menu with over 20 products, then Program, Promo, Event, Testimoni, Ruangbaca | [Seen](https://www.ruangguru.com/) |

Research:

- NN/g: "If your site has 4 or fewer top-level navigation links, display them as visible links." On phones, people used hidden navigation in 57% of cases and partly visible navigation in 86%. Tasks took 15% longer with hidden navigation. The study did not test fully visible navigation on phones. [Seen](https://www.nngroup.com/articles/hamburger-menus/)
- NN/g: tab bars stay visible while scrolling, and get hard to fit beyond five options. [Seen](https://www.nngroup.com/articles/mobile-navigation-patterns/)
- Duolingo's 2026 tab redesign addressed tabs that "didn't feel like part of the same family": it set consistent title positions, fewer text styles, and white space instead of boxing each component. It reports higher engagement, without figures. [Seen](https://blog.duolingo.com/core-tabs-redesign)

### Search and filters

- **Preply maths list**, filter order: I want to learn; price per lesson; country of birth; I'm available; specialties; language; Super Tutor. The default sort is "Our top picks". [Seen](https://preply.com/en/online/math-tutors)
- **italki**, filter order: language; lesson category; price; lesson time; speaks; teachers from; More. Quick chips follow: Starts soon, 30 min, 1 h, 2 h, 3 h. The result count is shown. [Seen](https://www.italki.com/en/teachers/english)
- **Cambly**: filters plus keywords such as hobbies, exam preparation or personality style, and a bookmark to save tutors. [Seen](https://studentsupport.cambly.com/hc/articles/360034185052-Find-your-favorite-tutors)
- **Ruangguru Privat** has you choose a subject package rather than a tutor: search by need, online or offline, and category (Kurikulum Nasional, Persiapan Ujian and others). [Seen](https://www.ruangguru.com/privat)
- **Ruangguru home** asks for the school level, then the class from 1 to 12, to show suitable packages. [Seen](https://www.ruangguru.com/)

Research:

- Baymard: always show applied filters in an overview. Without it, users on phones had "no visual confirmation in the product list after applying filters". A bare count is not enough. [Seen](https://baymard.com/research-articles/how-to-design-applied-filters)
- Baymard: promote the few filters that matter most, and keep them in the full filter panel too. [Seen](https://baymard.com/blog/promoting-product-filters)

For TutorDek [Inference]: country, native language and accent are language-learning filters. `Jenjang` replaces them as the key filter.

### Tutor cards

Markup order, with duplicated responsive text removed:

| # | [Preply maths](https://preply.com/en/online/math-tutors) | [italki English](https://www.italki.com/en/teachers/english) | [Ruangguru Privat subject page](https://www.ruangguru.com/privat/kimia) |
| --- | --- | --- | --- |
| 1 | Photo, name, Super Tutor badge | Photo, flag, name | Name ("Kak ...") |
| 2 | Rating and review count | ID verified | Role ("Guru Privat Kimia") |
| 3 | Price and lesson length | Teacher type and specialities | Years of teaching |
| 4 | Students and lessons taught | Languages and levels | Levels taught |
| 5 | Subject, languages | Headline and bio | Education or awards |
| 6 | Headline, short bio, Learn more | Trial price | No price, rating, time or per-tutor button |
| 7 | Popularity note on some cards | Book trial | |
| 8 | Book trial lesson, Send message | Rating and lessons taught, if any | |

All [Seen]. Shared by both marketplaces: face, rating, lessons taught, one pitch, price and a booking button.

Neither marketplace card shows a next free time in its text; Preply has a "View full schedule" link beside its list. Putting `Kosong besok 16.00` on the card is a TutorDek proposal, not an observed pattern [Inference]. Both marketplaces do offer time as a filter, which suggests it matters early.

New tutors need a designed state: italki cards without reviews simply omit the rating line. [Seen](https://www.italki.com/en/teachers/english)

### Tutor profile

**Preply** ([example A](https://preply.com/en/tutor/364533), [example B](https://preply.com/en/tutor/5093349)) [Seen]:

1. Teaching style tags, "based on tutor data and real student reviews" (example A only)
2. Name, subject, country, and standing or headline
3. Teaches
4. About me
5. Languages
6. Lesson rating by Reassurance, Clarity, Progress and Preparation
7. Written reviews, with "Show all"
8. Schedule: seven days, in the viewer's timezone
9. Resume, including "Diploma verified" (example B only)
10. Specialties, each with a short note
11. Similar tutors

A booking block holds price, length, rating, lessons and Book trial lesson. It comes last in the markup; that it stays on screen is [Inference]. Example B is full: the button is replaced by "Tutor isn't accepting new students" and a link to other tutors.

**italki** ([example](https://www.italki.com/en/teacher/4157252)) [Seen]: name, last visit and languages; Book lesson; lesson and student totals; About Me; teaching material; interests; lesson types with prices; availability; reviews, with rating, attendance and response rates.

The order differs: Preply puts reviews before times, italki puts prices and times before reviews. Both put the personal intro before either. Neither source explains why.

**Ruangguru Privat** leads with university and subject for each featured tutor ([Seen](https://www.ruangguru.com/privat)), and with years taught and awards on subject pages ([Seen](https://www.ruangguru.com/privat/kimia)). Education is therefore a familiar trust cue locally [Inference].

### Booking and choosing a time

| Product | Steps | Basis |
| --- | --- | --- |
| Preply trial, web | Book trial lesson on profile; 25 or 50 minutes; date and time; payment; confirm | [Seen](https://help.preply.com/en/articles/4179487-how-to-book-a-trial-lesson) |
| Preply trial, app | The same, but payment method is listed before length and time | [Seen](https://help.preply.com/en/articles/4179487-how-to-book-a-trial-lesson) |
| Preply follow-up | My lessons; Schedule lesson; tutor; single or weekly; time; Schedule | [Seen](https://help.preply.com/en/articles/13924649-how-to-schedule-a-lesson) |
| italki | Language and lesson type; length; date and time; video platform; send request; teacher accepts | [Excerpt](https://support.italki.com/hc/en-us/articles/900007728643-How-to-schedule-a-lesson-on-italki) |
| Cambly, by time | Tutor tab; Availability; length, day and time; available tutor | [Seen](https://studentsupport.cambly.com/hc/articles/360000312666-Schedule-a-lesson) |
| Cambly, by tutor | Tutor tab; profile; a slot from their schedule | [Seen](https://studentsupport.cambly.com/hc/articles/360000312666-Schedule-a-lesson) |
| Ruangguru Privat, online | Order form with package and session count; pay; open the scheduling site and choose a tutor; session starts | [Seen](https://www.ruangguru.com/privat) |
| Ruangguru Privat, subject page | Form; staff process it; staff find a tutor; confirm the tutor by WhatsApp; pay; receive the tutor's contact | [Seen](https://www.ruangguru.com/privat/kimia) |

Details worth copying:

- Preply shows only bookable times, and explains that a missing time may be inside the tutor's notice period. After booking, the lesson sits under Upcoming. [Seen](https://help.preply.com/en/articles/4179487-how-to-book-a-trial-lesson)
- Preply offers a way out of a bad match: "If the first tutor isn't a match, try 2 more for free." [Seen](https://preply.com/en/online/math-tutors) Ruangguru also allows a tutor change. [Seen](https://www.ruangguru.com/privat)

The two Ruangguru pages disagree on whether payment comes before or after meeting the tutor; the subject page may be older. Ruangguru says that if no schedule fits, staff help within "maks 5x24 jam" [Seen](https://www.ruangguru.com/privat). Instant self-service confirmation is where TutorDek can feel clearly better [Inference].

### When signup is required

- Preply and italki: lists, profiles, prices and reviews opened without an account. [Seen: [Preply](https://preply.com/en/tutor/364533), [italki](https://www.italki.com/en/teacher/4157252)] The signup point inside booking is **not verified**.
- Cambly: the [home page](https://www.cambly.com/english) says you can "Explore all Cambly has to offer without a subscription" [Seen], but the student address I tried redirected to a [login page](https://www.cambly.com/student/login) [Seen]. No public tutor list was found.
- Duolingo: its guide puts language choice, goal questions and the starting point first, then "create a profile to save your progress". [Seen](https://blog.duolingo.com/duolingo-101-how-to-learn-a-language-on-duolingo/)
- Khan Academy: logged-out work is possible, but that progress is not saved, and a banner says so. [Excerpt, staff replies in the community forum](https://support.khanacademy.org/hc/en-us/community/posts/360056256111-Lost-progress)
- Ruangguru: the home page offers a discount in exchange for a phone number near the top. [Seen](https://www.ruangguru.com/)

Research:

- A former Duolingo growth lead: "Simply moving the sign-up screen back a few steps led to about a 20% increase in DAUs." Later tuning of optional and required signup screens added 8.2%. These are company claims about a free daily app, not tutoring. [Seen](https://review.firstround.com/the-tenets-of-a-b-testing-from-duolingos-master-growth-hacker/)
- NN/g: give value before asking for registration; login walls suit highly personal services. [Seen](https://www.nngroup.com/articles/login-walls/)
- Baymard: offering the account after the order performed better than before or during checkout. [Seen](https://baymard.com/blog/delayed-account-creation)

Baymard's finding would favour booking as a guest. TutorDek needs an account to show the session in Sesi Saya, so signup at confirm is a compromise [Inference]. Letting guests confirm first and then save the session to an account is worth considering in the booking ticket.

### What a returning learner sees

- **Duolingo**: one path to follow step by step. Learners had been unsure they were using the app the right way. After scrolling away, a button jumps back to the current spot. [Seen](https://blog.duolingo.com/new-duolingo-home-screen-design) The trade-off is less choice over what to study next.
- **Duolingo** shows the streak at the top of the screen. [Seen](https://blog.duolingo.com/duolingo-101-how-to-learn-a-language-on-duolingo/) A weekend streak protector raised 7- and 14-day retention by 2.1% and 4%. [Seen](https://review.firstround.com/the-tenets-of-a-b-testing-from-duolingos-master-growth-hacker/)
- **Khan Academy**: Learner Home is the first page after login, with classes, chosen courses (up to nine), and streak and level progress. A newer layout also exists, and which one is the default is unclear. [Excerpt](https://support.khanacademy.org/hc/en-us/articles/360030629852-What-is-my-Learner-Home-page-and-what-can-I-do-there)
- **Preply**: booked lessons are under My lessons, Upcoming, and follow-ups start there rather than from search. [Seen](https://help.preply.com/en/articles/13924649-how-to-schedule-a-lesson) What its Home shows first was not verified.
- **Cambly**: the dashboard has Schedule a lesson. [Seen](https://studentsupport.cambly.com/hc/articles/360034185052-Find-your-favorite-tutors)

For TutorDek [Inference]: Sesi Saya needs its own `Pesan lagi` action that keeps the tutor and subject, and asks only for a time.

### Guest home page

- Cambly leads with a short promise and Get started, then goals, tutors and progress. [Seen](https://www.cambly.com/english)
- Ruangguru leads with a scale claim and a phone-number discount, then products by level, packages, promotions, student stories and teachers. [Seen](https://www.ruangguru.com/)

For TutorDek [Inference]: open with the promise and a subject-and-level picker that leads straight to tutors, then real tutor cards, then reviews.

### Zenius

Zenius announced its closure in January 2024 ([Jawa Pos](https://www.jawapos.com/aplikasi/013695015/zenius-tutup-ini-5-alternatif-platform-edutech-yang-bisa-jadi-pilihan-teman-belajar)). It resumed in July 2024 with a rebuilt website and relaunched its Android app in July 2026. Free access covers videos, practice questions and ZenCore with limits; premium adds answer keys, discussions and monthly tryouts ([Selular.ID](https://selular.id/2026/11/zenius-kembali-beroperasi-kini-perluas-layanan-lewat-zenius-group/)). These are news reports. [zenius.net](https://www.zenius.net/) could not be read, so no interface pattern here comes from Zenius.
