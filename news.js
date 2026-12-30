/* ANNOUNCEMENTS: add one block per announcement inside the list below, newest first.
   dates, image and email are optional. If zh or th is left out, the English text is shown. */
(function () {
  var NEWS = [
    {
      dates: { en: "March 2027", zh: "2027 年 3 月", th: "มีนาคม 2027" },
      image: "assets/news/march-bangkok.jpg",
      email: "salemsharps@proton.me",
      en: { city: "Bangkok: guest artist @shiva__108", note: "Scarification sessions. Working side by side at the start and end of March. Limited slots." },
      zh: { city: "曼谷：客座艺术家 @shiva__108", note: "割痕艺术（scarification）预约。三月初与三月底联合进行。名额有限。" },
      th: { city: "กรุงเทพฯ: ศิลปินรับเชิญ @shiva__108", note: "เซสชันสร้างรอยแผลเป็นบนผิวหนัง (scarification) ทำงานร่วมกันช่วงต้นและปลายเดือนมีนาคม รับจำนวนจำกัด" }
    },
    {
      image: "assets/news/sharps-impact.jpg",
      email: "salemsharps@proton.me",
      en: { city: "Sharps & impact: participation registration", note: "Vetted community members only, for those able to travel to Bangkok. Sharps play and impact play only; no sexual services. Sharps bottoming from 3,500 THB per session (selected returning participants from 1,500 THB). A blood test is required. Non-members: please email for inquiries." },
      zh: { city: "利器与击打（Sharps & Impact）：参与登记", note: "仅限经过审核的社群成员，且须能前往曼谷。仅包含利器玩法与击打玩法，不提供任何性服务。利器承受方每次最低 3,500 泰铢（部分回访参与者每次 1,500 泰铢起）。参与前须做血液检测。非社群成员请发邮件咨询。" },
      th: { city: "Sharps & Impact: ลงทะเบียนเข้าร่วม", note: "เฉพาะสมาชิกชุมชนที่ผ่านการคัดกรองและเดินทางมากรุงเทพฯ ได้ มีเฉพาะการเล่นของมีคมและการตีกระทบ ไม่มีบริการทางเพศ ผู้รับการเล่นของมีคมเริ่มต้น 3,500 บาทต่อเซสชัน (ผู้เข้าร่วมเดิมที่ได้รับเลือกเริ่มต้น 1,500 บาท) ต้องตรวจเลือดก่อนเข้าร่วม ผู้ที่ไม่ใช่สมาชิกกรุณาสอบถามทางอีเมล" }
    }
  ];
  var lang = window.SA_LANG || "en";
  var list = document.getElementById("newsList");
  NEWS.forEach(function (n) {
    var t = n[lang] || n.en;
    var li = document.createElement("li");
    function add(parent, tag, cls, text) {
      var el = document.createElement(tag);
      if (cls) el.className = cls;
      if (text) el.textContent = text;
      parent.appendChild(el);
      return el;
    }
    if (n.image) {
      var a = add(li, "a", "news-poster");
      a.href = n.image; a.target = "_blank"; a.rel = "noopener";
      var img = add(a, "img");
      img.src = n.image; img.alt = t.city; img.width = 960; img.height = 1280; img.loading = "lazy";
    }
    if (n.dates) add(li, "p", "meta", n.dates[lang] || n.dates.en);
    add(li, "h3", "", t.city);
    add(li, "p", "", t.note);
    if (n.email) {
      var mail = add(add(li, "p"), "a", "news-mail", n.email);
      mail.href = "mailto:" + n.email;
    }
    list.appendChild(li);
  });
  document.getElementById("newsEmpty").hidden = NEWS.length > 0;

  var user = (window.SA_CONFIG || {}).newsletterUser;
  var form = document.getElementById("newsForm");
  var btn = document.getElementById("newsBtn");
  if (user) {
    form.action = "https://buttondown.com/api/emails/embed-subscribe/" + encodeURIComponent(user);
  } else {
    btn.disabled = true;
    document.getElementById("newsSoon").hidden = false;
  }
})();
