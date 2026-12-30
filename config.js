/* Website settings.
   applyUrl  : paste the Apps Script web app URL here (it ends with /exec). Applications cannot be sent while it is "".
   applyKey  : optional. Must equal CONFIG.SHARED_KEY in the Apps Script if you set one there.
   leadDays  : how many days from today are greyed out in the calendar.
   opensAt   : earliest start time, in Thailand time (14 = 2 PM).
   closesAt  : time when every session must be finished, in Thailand time (23 = 11 PM). */
window.SA_CONFIG = {
  applyUrl: "https://script.google.com/macros/s/AKfycbxSdN4OLUyEQJkya2J5AsAwGidJ7i2Nh4U_3gKMHKO633VXz1jX--tY2Xgp2Cr-BW-6/exec",
  applyKey: "",
  newsletterUser: "",   // your Buttondown username; signup stays off while it is ""
  leadDays: 7,
  opensAt: 14,
  closesAt: 23
};
