# How Indonesian learners use learning apps

Research for [issue #3](https://github.com/RamadhaRanuh/TutorDek-Software-Engineer/issues/3). Sources read 1 January 2027.

## Verdict

**Keep phone-first. Do not let it become phone-only.**

- **The evidence for phones is strong and is about students.** In March 2025, 97.83% of SMA/SMK students had used a mobile phone in the last three months and 34.40% had used a computer. For SD it was 75.49% and 5.00% [1].
- **One source disagrees.** StatCounter shows desktop ahead of mobile for Indonesian web page views in every month from April to December 2026 (59% to 40% in December) [5]. It covers all ages and counts page views, not learners, but it is web traffic, and TutorDek is a website.
- **A third of SMA students use a computer.** Desktop needs a real design, as the map already says.
- **For SD, "the learner's phone" is often the wrong picture.** A quarter had not used a phone in three months [1], and younger children share phones more [3][4]. Expect a parent to be holding it or sitting alongside.

## Design constraints

Evidence is cited. Targets and design choices are our inference from it.

| Area | Constraint | Basis |
|---|---|---|
| Base phone width | **Design at 360 px** | 360x800 is the largest single size, 9.3% of mobile page views; the six 360-wide sizes listed total 17.8% [6] |
| Other phone widths | **Check 390 and 412.** Nothing may break at 320 | 384-385 wide: 10.6%. 390-393: 8.8%. 412-424: 9.9% [6]. The 320 floor is our safety margin |
| Desktop | **Design at 1366x768, check 1280x720 and 1920x1080** | 1920x1080: 34.2%, 1280x720: 15.0%, 1366x768: 14.7%, 1536x864: 11.6% of desktop page views [7] |
| Tablet | Must work, needs no separate design | 0.46% of page views [5] |
| Page weight | **First load: 1 MB or less transferred, with 300 KB or less of JavaScript** | See [Page weight](#page-weight) |
| Browsers | **Test Chrome on Android first, then Safari on iPhone.** Also check Samsung Internet, and Chrome and Edge on desktop | Mobile: Chrome 75.8%, Safari 17.8%, Samsung Internet 2.9%. Desktop: Chrome 81.5%, Edge 9.4% [8] |
| Oldest versions | **Chrome 138 and Safari 16.4.** Booking should degrade gracefully below that | Chrome 138 is the last version for Android 8 and 9 [9]; Android 9 and older is about 7% of Android page views, and iOS below 16.4 about 2% of iOS page views [10] |
| Poor signal | Keep form entries after a failed request. Show a retry. Never depend on video or autoplay | 40% of internet-using 12-17s named slow or poor signal as a barrier (2020-21) [3] |
| Shared phones | Make the active learner obvious and sign-out easy. Do not assume notifications reach the learner | 23% of smartphone-using 12-17s shared the phone; 27% at ages 12-13 [3] |
| Parents | **Show price, tutor credentials and session details in one view that can be shared with a parent** | See [Who decides and pays](#who-decides-and-pays) |

## Evidence

### Devices: students

BPS, Susenas March 2025, students aged 5-23, any use in the last three months [1]:

| Level | Mobile phone | Computer or laptop | Internet |
|---|---:|---:|---:|
| SD | 75.49% | 5.00% | 72.26% |
| SMP | 92.45% | 20.74% | 91.04% |
| SMA/SMK | 97.83% | 34.40% | 97.47% |

- **Computer use follows money and place.** It is 42.44% in the richest fifth of households and 9.09% in the poorest; 24.90% in cities and 12.12% in villages [1]. These rows include university students.
- **Learning is a minority online activity.** Among students who use the internet, 92.19% use it for entertainment and 33.40% for online learning [1].
- **Internet-using children aged 12-17:** all used smartphones and 6% used computers to go online, rising to 10% at 16-17. Survey of 995 children, November 2020 to February 2021 [3].
- **Sharing:** a UNICEF-commissioned report (2021) says over half of SMP students and above had their own phone, while many SD children shared with siblings or parents [4].

### Devices: general population

- **BPS 2025:** 99.08% of internet users went online by mobile phone, 10.29% by laptop and 2.97% by desktop. 19.94% of households had a computer [2].
- **APJII 2026:** 84.31% named a smartphone as the device they use for internet access, 9.41% a laptop. 8,700 respondents aged 13 and over [11]. We read press coverage, not the APJII report.

### Evidence against phone-first

**StatCounter, all ages, share of web page views [5]:**

| Month | Mobile | Desktop |
|---|---:|---:|
| January 2025 | 69.96% | 29.42% |
| January 2026 | 52.21% | 47.39% |
| June 2026 | 37.86% | 61.82% |
| December 2026 | 40.21% | 59.33% |

Why it does not overturn the verdict:

- It counts page views on sites that carry its tracker, unweighted, and not people [12]. One long desktop session outweighs several short phone visits. Time spent in phone apps is not counted.
- It cannot separate learners from office workers.
- The regional series jumps in ways real habits rarely do. Vietnam's desktop share fell from 59.91% to 35.59% between May and June 2026, and Thailand's from 40.18% to 18.25% between August and September [5].

Why it still matters: the Indonesian shift has lasted most of a year, and we found no explanation for it. It is a good reason to design desktop properly.

**Other limits on phone-first:**

- "Used a phone" does not show that learners *prefer* a phone for studying or booking. We found no national survey on that.
- Writing notes and using the drawing board may suit larger screens. That is our judgement, and worth testing on the study room.

### Phones and operating systems

- Android has 78.6% of mobile page views and iOS 21.4% (December 2026) [13].
- Budget phones dominated recently. Phones under US$150 were 55% of shipments in Q3 2025, falling to about 23% in Q3 2026 as shipments dropped 43% [14]. Phones already in use are therefore likely to be older and cheaper than new sales suggest (inference).

### Connection and data cost

- **Speed is decent on average.** The median mobile download was 70.8 Mbps in September 2026, 65th of 100 countries, according to press coverage of Ookla [15]. A median hides weak areas.
- **Data is cheap per gigabyte.** About US$0.28 per GB in 2023, 17th cheapest of 237 countries [16]. A 1 MB page costs a tiny fraction of a cent.
- **Budgets are still small.** In 2026, 55.3% of respondents spent Rp50,000-100,000 a month on mobile data, 32.5% spent less, and 84.7% of mobile service was prepaid [17].

### Page weight

Data price alone does not justify a strict budget. Slow phones and weak signal do.

- A published 2026 budget for a three-second load on a mid-range Android phone at 9 Mbps allows 2.0 MiB in total with 0.3 MiB of JavaScript for a light-script page [18]. It is a global baseline, not an Indonesian one.
- We halve the total to leave room for older phones and worse signal. The JavaScript limit stays about the same.
- For comparison, the median mobile home page in 2025 was about 2.6 MB with 632 KB of JavaScript [19].
- Tutor photos are the likely risk: serve them at display size, in a modern format, loaded as needed.

### Who decides and pays

**Plan for both: the learner uses the app, and a parent often approves or pays.** This is the weakest evidence in this document.

| Evidence | Points to |
|---|---|
| Ruangguru's own survey, reported by GSMA in 2018: parents made 30% of payments for its on-demand online tutoring; 70% of students said they paid themselves [20] | Learner |
| Interviews with SMA parents at two Medan schools (published 2022): the paper states that parents pay bimbel fees in full [21] | Parent |
| Survey of 258 parents choosing one bimbel in Surabaya (2017): price was the strongest factor [22] | Parent |

- The first row covers short, cheap sessions sold by the company being surveyed. It says nothing about where students got the money.
- The other two studied parents only, so they cannot show how often learners choose.
- **By level (inference):** SD is parent-led, SMP is mixed, and SMA learners search and choose while a parent often pays.

**Who already gets help, 2024 [23]:**

- 16.43% of SD, 15.65% of SMP and 18.06% of SMA/SMK students took a course, training or bimbel in the past year.
- Among students who had help studying outside school, a private tutor was the helper for 25.90% at SD, 27.98% at SMP and 42.71% at SMA/SMK. Parents fell from 65.53% at SD to 33.72% at SMA/SMK.
- Course-taking is 25.87% in the richest fifth of households and 11.18% in the poorest 40%. Likely tutoring customers are therefore better off than the average student, and **more likely to have a computer** (inference).

### Rules that affect the design

- **Parental consent is law for children's accounts.** PP 17/2025, Article 21: under-16s may hold accounts only on low-risk services with parental consent, and 16-17s also need consent [24]. A demo can show this as one simple step. This is not legal advice.
- **Phones are restricted at school.** Circular 18/2026 limits devices during school activities, except for supervised learning and similar cases [25]. Expect use after school and in the evening (inference).

## Gaps

- No current national data on who chooses and pays for tutoring.
- No data on the device learners prefer for booking or studying.
- No source for screen size or browser by age. All StatCounter figures cover the general population.
- 52% of mobile page views fall under "Other" screen sizes [6], so the width shares are partial.
- Device sharing and signal data date from 2020-21, during school closures.
- We could not open the full APJII 2026 report, Ookla's own page, or Opensignal's July 2026 report.

**Cheapest way to close the biggest gap:** ask five to eight learners and two or three parents to book a session on the prototype, and note whose device they use and who approves.

## Sources

1. BPS, [Statistik Pendidikan 2025](https://www.bps.go.id/id/publication/2025/11/21/d048070f37740b0e04d99350/statistik-pendidikan-2025.html), section 4.1 and Table 4.1. Data: March 2025.
2. BPS, [Statistik Telekomunikasi Indonesia 2025](https://www.bps.go.id/id/publication/2026/08/31/49c6f2edbe4fdc176175d833/statistik-telekomunikasi-indonesia-2025.html), Figure 16 and the household computer section. Data: 2025.
3. ECPAT, INTERPOL and UNICEF, [Disrupting Harm in Indonesia](https://ecpat.org/wp-content/uploads/2022/09/DH_Indonesia_ONLINE_final.pdf), section 1.1. Data: November 2020 to February 2021. Internet-using children only.
4. UNICEF Indonesia, [Situational Analysis on Digital Learning Landscape](https://www.unicef.org/indonesia/media/8766/file/Digital%20Learning%20Landscape%20in%20Indonesia.pdf), section 4.2. February 2021, citing Empatika research.
5. StatCounter, [platform share, Indonesia](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/indonesia), with the same series for [Vietnam](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/viet-nam) and [Thailand](https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/thailand). Monthly CSV data, to December 2026. Recent months can still be revised.
6. StatCounter, [mobile screen resolution, Indonesia](https://gs.statcounter.com/screen-resolution-stats/mobile/indonesia). October to December 2026, top 20 sizes from the CSV data.
7. StatCounter, [desktop screen resolution, Indonesia](https://gs.statcounter.com/screen-resolution-stats/desktop/indonesia). December 2026.
8. StatCounter, browser share, Indonesia: [mobile](https://gs.statcounter.com/browser-market-share/mobile/indonesia) and [desktop](https://gs.statcounter.com/browser-market-share/desktop/indonesia). December 2026.
9. Chromium developers, [Android 8 and 9 deprecation notice](https://groups.google.com/a/chromium.org/g/chromium-dev/c/vEZz0721rUY). 2025.
10. StatCounter, version share, Indonesia: [Android](https://gs.statcounter.com/android-version-market-share/mobile-tablet/indonesia) and [iOS](https://gs.statcounter.com/ios-version-market-share/mobile-tablet/indonesia). December 2026.
11. GoodStats, [report on the APJII 2026 survey](https://data.goodstats.id/statistic/mayoritas-warganet-ri-habiskan-4-6-jam-sehari-untuk-mengakses-internet-jNJFU). Data: February to March 2026. Secondary.
12. StatCounter, [FAQ on method](https://gs.statcounter.com/faq).
13. StatCounter, [mobile operating system share, Indonesia](https://gs.statcounter.com/os-market-share/mobile/indonesia). December 2026.
14. Counterpoint, [Indonesia smartphone shipments, Q3 2026](https://counterpointresearch.com/en/insights/indonesia-smartphone-shipments-decline-43-percent-in-q3-2026). The page gives both 23% and 24%.
15. IDN Times, [fastest mobile internet 2026](https://www.idntimes.com/tech/trend/daftar-mobile-internet-tercepat-2026-c1c2-01-jct2y-0vx0sm), citing Ookla. September 2026. Secondary.
16. Cable.co.uk study, now hosted at [bestbroadbanddeals.co.uk](https://bestbroadbanddeals.co.uk/mobiles/worldwide-data-pricing/). Data: 2023.
17. Katadata, [report on the APJII 2026 survey](https://katadata.co.id/digital/teknologi/6a350b4ba26a5/survei-apjii-mayoritas-warga-ri-bayar-internet-rp-100-ribu-dan-wifi-rp-300-ribu). Secondary.
18. Alex Russell, [The Performance Inequality Gap, 2026](https://infrequently.org/2025/11/performance-inequality-gap-2026/). November 2025. Expert recommendation, not a standard.
19. HTTP Archive, [Web Almanac 2025, page weight](https://almanac.httparchive.org/en/2025/page-weight). The chapter also gives 2,362 KB for July 2025.
20. GSMA, [Ruangguru case study](https://www.gsma.com/mobilefordevelopment/wp-content/uploads/2018/05/Ruangguru-Accelerating-Indonesia%E2%80%99s-educational-outcomes.pdf). 2018. Sample size not given.
21. Panjaitan and Sipayung, [parents' views of bimbel costs](https://journal.ipts.ac.id/index.php/ED/article/download/3335/2173), Jurnal Education and Development 10(1). January 2022. Stated as background, not measured.
22. Rakhmadia, [parents choosing Primagama in Surabaya](https://ejournal.unesa.ac.id/index.php/jptn/article/view/21612), JPTN 5(2). 2017. Abstract only.
23. BPS, [Statistik Penunjang Pendidikan 2024](https://www.bps.go.id/id/publication/2025/05/28/1d3b07ea55c4e8d8ce5d5859/statistik-penunjang-pendidikan-2024.html), Tables 3.4 and 3.9. Data: 2024.
24. [Peraturan Pemerintah 17/2025](https://jdih.komdigi.go.id/produk_hukum/unduh/id/965/t/peraturan+pemerintah+nomor+17+tahun+2025), Article 21.
25. Kemendikdasmen, [Surat Edaran 18/2026](https://www.kemendikdasmen.go.id/en/download/file/1973). July 2026.
