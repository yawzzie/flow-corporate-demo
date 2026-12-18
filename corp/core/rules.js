/* Flow Corporate: Malaysian dates and rates that change every year. Data only, so a yearly update touches this file and nothing else.
   Holidays: Prime Minister's Department lists for 2026 (HKA-2026) and 2027 (HKA_2027), for Selangor and Kuala Lumpur. "moon" = may move with the moon sighting.
   2027 replacement days are worked out from the Holidays Act 1951, section 3 (not an official list): HR should check them each year. */
(function (root) {
  'use strict';
  const FC = root.FC;
  const H = [
    ["2026-01-01", "New Year's Day"], ["2026-02-01", "Thaipusam"], ["2026-02-02", "Thaipusam (replacement)"], ["2026-02-17", "Chinese New Year"], ["2026-02-18", "Chinese New Year, day 2"], ["2026-03-07", "Nuzul Al-Quran"], ["2026-03-21", "Hari Raya Aidilfitri"], ["2026-03-22", "Hari Raya Aidilfitri, day 2"], ["2026-03-23", "Hari Raya Aidilfitri (replacement)"], ["2026-05-01", "Labour Day"], ["2026-05-27", "Hari Raya Haji"], ["2026-05-31", "Wesak Day"], ["2026-06-01", "Agong's Birthday"], ["2026-06-02", "Wesak Day (replacement)"], ["2026-06-17", "Awal Muharram"], ["2026-08-25", "Maulidur Rasul"], ["2026-08-31", "National Day"], ["2026-09-16", "Malaysia Day"], ["2026-11-08", "Deepavali"], ["2026-11-09", "Deepavali (replacement)"], ["2026-12-11", "Sultan of Selangor's Birthday"], ["2026-12-25", "Christmas Day"],
    ["2027-01-01", "New Year's Day"], ["2027-01-22", "Thaipusam"], ["2027-02-06", "Chinese New Year"], ["2027-02-07", "Chinese New Year, day 2"], ["2027-02-08", "Chinese New Year (replacement)"], ["2027-02-24", "Nuzul Al-Quran"], ["2027-03-10", "Hari Raya Aidilfitri", 1], ["2027-03-11", "Hari Raya Aidilfitri, day 2", 1], ["2027-05-01", "Labour Day"], ["2027-05-17", "Hari Raya Haji", 1], ["2027-05-20", "Wesak Day"], ["2027-06-06", "Awal Muharram"], ["2027-06-07", "Agong's Birthday"], ["2027-06-08", "Awal Muharram (replacement)"], ["2027-08-15", "Maulidur Rasul"], ["2027-08-16", "Maulidur Rasul (replacement)"], ["2027-08-31", "National Day"], ["2027-09-16", "Malaysia Day"], ["2027-10-28", "Deepavali", 1], ["2027-12-11", "Sultan of Selangor's Birthday"], ["2027-12-25", "Christmas Day"],
  ];
  FC.holidays = (a, b) => H.filter((x) => +x[0].slice(0, 4) >= a && +x[0].slice(0, 4) <= b).map((x) => ({ date: x[0], name: x[1], moon: !!x[2] }));
  /* dates a marketing team plans for (days that are not all holidays); ahead = weeks before the day when work should start */
  FC.seasons = [
    { date: '2026-12-25', name: 'Christmas', ahead: 4 }, { date: '2027-01-01', name: 'New Year', ahead: 4 }, { date: '2027-02-06', name: 'Chinese New Year', ahead: 7 }, { date: '2027-02-08', name: 'Ramadan starts (expected)', ahead: 5 }, { date: '2027-02-14', name: "Valentine's Day", ahead: 3 }, { date: '2027-03-10', name: 'Hari Raya Aidilfitri', ahead: 8 }, { date: '2027-05-09', name: "Mother's Day", ahead: 3 }, { date: '2027-08-31', name: 'National Day', ahead: 4 }, { date: '2027-09-16', name: 'Malaysia Day', ahead: 4 }, { date: '2027-10-28', name: 'Deepavali', ahead: 6 }, { date: '2027-11-11', name: '11.11 sale', ahead: 4 }, { date: '2027-12-12', name: '12.12 sale', ahead: 4 }, { date: '2027-12-25', name: 'Christmas', ahead: 5 }];
  FC.rates = { serviceTax: 8, minWage: 1700, einvoiceFrom: 3000000, einvoiceSingle: 10000 };
  if (typeof module !== 'undefined' && module.exports) module.exports = FC.rates;
})(typeof window !== 'undefined' ? window : globalThis);
