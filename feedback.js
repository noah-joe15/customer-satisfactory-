const sb = supabase.createClient(
  'https://fmaaudmdgmgklvqcmvad.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZtYWF1ZG1kZ21na2x2cWNtdmFkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODcxMzk2MjMsImV4cCI6MjEwMjcxNTYyM30.yGKizF1gywUIctA_VKDVuI9YO8rH7i-kfQ2RfDb2u_E'
);

// FORCE DEFAULT TO SWAHILI ('sw')
let lang = localStorage.getItem('fb_lang') || 'sw';

// DEBUG LOG: This will show in the browser console (F12) so we know it's working
console.log('TANTRADE Brain initialized. Current language is:', lang);

window.__ans = {};

const REGIONS = ['Arusha','Dar es Salaam','Dodoma','Geita','Iringa','Kagera','Katavi','Kigoma','Kilimanjaro','Lindi','Manyara','Mara','Mbeya','Morogoro','Mtwara','Mwanza','Njombe','Pemba Kaskazini','Pemba Kusini','Pwani','Rukwa','Ruvuma','Shinyanga','Simiyu','Singida','Songwe','Tabora','Tanga','Unguja Kaskazini','Unguja Kusini','Mjini Magharibi'];

const DISTRICTS = {
  "Arusha": ["Arusha City", "Arusha", "Karatu", "Longido", "Monduli", "Meru", "Ngorongoro"],
  "Dar es Salaam": ["Ilala", "Kinondoni", "Temeke", "Ubungo", "Kigamboni"],
  "Dodoma": ["Dodoma City", "Bahi", "Chamwino", "Chemba", "Kondoa", "Kongwa", "Mpwapwa"],
  "Geita": ["Geita", "Bukombe", "Chato", "Mbogwe", "Nyang'hwale"],
  "Iringa": ["Iringa City", "Iringa", "Kilolo", "Mafinga", "Mufindi"],
  "Kagera": ["Bukoba City", "Bukoba", "Biharamulo", "Karagwe", "Kyerwa", "Missenyi", "Muleba", "Ngara"],
  "Katavi": ["Mpanda", "Mpanda Mjini", "Nsimbo", "Mlele"],
  "Kigoma": ["Kigoma", "Kasulu", "Kasulu Mjini", "Kibondo", "Buhigwe", "Uvinza"],
  "Kilimanjaro": ["Moshi", "Moshi Mjini", "Hai", "Rombo", "Siha", "Same", "Mwanga"],
  "Lindi": ["Lindi", "Lindi Mjini", "Kilwa", "Liwale", "Nachingwea", "Ruangwa"],
  "Manyara": ["Babati", "Babati Mjini", "Hanang", "Kiteto", "Mbulu", "Simanjiro"],
  "Mara": ["Musoma", "Musoma Mjini", "Bunda", "Butiama", "Rorya", "Serengeti", "Tarime"],
  "Mbeya": ["Mbeya City", "Mbeya", "Chunya", "Mbarali", "Rungwe", "Busokelo", "Kyela"],
  "Morogoro": ["Morogoro", "Morogoro Mjini", "Gairo", "Kilombero", "Kilosa", "Malinyi", "Mvomero", "Ulanga"],
  "Mtwara": ["Mtwara", "Mtwara Mjini", "Masasi", "Masasi Mjini", "Nanyumbu", "Newala", "Tandahimba"],
  "Mwanza": ["Mwanza City", "Ilemela", "Nyamagana", "Kwimba", "Magu", "Misungwi", "Sengerema", "Ukerewe"],
  "Njombe": ["Njombe", "Njombe Mjini", "Ludewa", "Makambako", "Makete", "Wanging'ombe"],
  "Pemba Kaskazini": ["Wete", "Micheweni"],
  "Pemba Kusini": ["Chake Chake", "Mkoani"],
  "Pwani": ["Kibaha", "Kibaha Mjini", "Bagamoyo", "Chalinze", "Kisarawe", "Mafia", "Mkuranga", "Rufiji"],
  "Rukwa": ["Sumbawanga", "Sumbawanga Mjini", "Kalambo", "Nkasi"],
  "Ruvuma": ["Songea", "Songea Mjini", "Mbinga", "Namtumbo", "Nyasa", "Tunduru"],
  "Shinyanga": ["Shinyanga", "Shinyanga Mjini", "Kahama", "Kahama Mjini", "Kishapu", "Msalala"],
  "Simiyu": ["Bariadi", "Busega", "Itilima", "Maswa", "Meatu"],
  "Singida": ["Singida", "Singida Mjini", "Ikungi", "Iramba", "Itigi", "Manyoni", "Mkalama"],
  "Songwe": ["Vwawa", "Ileje", "Mbozi", "Momba"],
  "Tabora": ["Tabora", "Tabora Mjini", "Igunga", "Kaliua", "Nzega", "Sikonge", "Urambo", "Uyui"],
  "Tanga": ["Tanga", "Tanga Mjini", "Handeni", "Handeni Mjini", "Kilindi", "Korogwe", "Korogwe Mjini", "Lushoto", "Muheza", "Pangani"],
  "Unguja Kaskazini": ["Kaskazini A", "Kaskazini B"],
  "Unguja Kusini": ["Kusini", "Kati"],
  "Mjini Magharibi": ["Mjini", "Magharibi"]
};

// 4 sections: Service/Channel, 6 Rated Attributes, Resolution, Improvement+Consent+Contact
const SECTIONS = [
  {id:1, qs:['q1','q2']},
  {id:2, qs:['q3','q4','q5','q6','q7','q8']},
  {id:3, qs:['q9']},
  {id:4, qs:['q10','q11','q12']}
];

// 1-5 + N/A rating scale
const RATE = ['Very dissatisfied','Dissatisfied','Neutral','Satisfied','Very satisfied','N/A'];
const RATE_SW = ['Sijaridhika kabisa','Sijaridhika','Wastani','Nimeridhika','Nimeridhika sana','Haihusiki'];

// Textarea questions (open-ended)
const TEXTAREAS = ['q10','q12'];

const T = {
  en: {
    brandSub:'Customer Service Satisfaction',
    formTitle:'Tell us about yourself',
    formSub:'Your feedback helps us improve our services. Participation is voluntary and will not affect your service.',
    name:'Full name', phone:'Phone number', email:'Email address',
    gender:'Gender', male:'Male', female:'Female',
    region:'Region', district:'District',
    next:'Continue to questionnaire', back:'Back', submit:'Submit feedback',
    thanksTitle:'Thank you!', thanksMsg:'Your feedback has been recorded successfully.',
    again:'Submit another response',
    vizTitle:'Your feedback matters',
    vizSub:'It takes less than 2 minutes to help us serve you better.',
    vizChip1:'2 minutes',
    vizChip2:'English / Kiswahili',
    errPersonal:'Please fill in name, phone, email, gender and region.',
    errEmail:'Please enter a valid email address.',
    sec1:'Section 1: Service & Channel',
    sec2:'Section 2: Rate each (1 = Very dissatisfied ... 5 = Very satisfied, N/A = Not applicable)',
    sec3:'Section 3: Resolution',
    sec4:'Section 4: Improvement & Follow-up',
    q1:'Which TanTrade service did you use?',
    q1o:['Trade information','Exhibitions','Business advisory','BrandMark','Other'],
    q2:'Which channel did you use to reach TanTrade?',
    q2o:['Phone','Email','WhatsApp','Website/App','Office'],
    q3:'Ease of access',
    q3o:RATE,
    q4:'Response speed',
    q4o:RATE,
    q5:'Courtesy',
    q5o:RATE,
    q6:'Clarity',
    q6o:RATE,
    q7:'Accuracy',
    q7o:RATE,
    q8:'Overall satisfaction',
    q8o:RATE,
    q9:'Was your issue resolved?',
    q9o:['Yes','Partly','No'],
    q10:'What should we improve?',
    q11:'Do you agree to be contacted about this feedback?',
    q11o:['Yes','No'],
    q12:'Contact details (optional)'
  },
  sw: {
    brandSub:'Kuridhika kwa Huduma kwa Wateja',
    formTitle:'Tuambie kuhusu wewe',
    formSub:'Maoni yako yatasaidia kuboresha huduma zetu. Ushiriki ni wa hiari na hautaathiri huduma.',
    name:'Jina kamili', phone:'Namba ya simu', email:'Barua pepe',
    gender:'Jinsia', male:'Mwanaume', female:'Mwanamke',
    region:'Mkoa', district:'Wilaya',
    next:'Endelea kwa maswali', back:'Rudi', submit:'Tuma maoni',
    thanksTitle:'Asante!', thanksMsg:'Maoni yako yamehifadhiwa kwa mafanikio.',
    again:'Tuma maoni mengine',
    vizTitle:'Maoni yako ni muhimu',
    vizSub:'Inachukua chini ya dakika 2 kutusaidia kukuhudumia vizuri zaidi.',
    vizChip1:'Dakika 2',
    vizChip2:'Kiswahili / English',
    errPersonal:'Tafadhali jaza jina, simu, barua pepe, jinsia na mkoa.',
    errEmail:'Tafadhali weka barua pepe sahihi.',
    sec1:'Sehemu ya 1: Huduma na Njia',
    sec2:'Sehemu ya 2: Toa alama (1 = Sijaridhika kabisa ... 5 = Nimeridhika sana, N/A = Haihusiki)',
    sec3:'Sehemu ya 3: Utatuzi',
    sec4:'Sehemu ya 4: Uboreshaji na Mawasiliano ya baadaye',
    q1:'Ulitumia huduma gani ya TanTrade?',
    q1o:['Taarifa za biashara','Maonesho','Ushauri wa biashara','BrandMark','Nyingine'],
    q2:'Ulitumia njia gani kuwasiliana na TanTrade?',
    q2o:['Simu','Barua pepe','WhatsApp','Tovuti/App','Ofisi'],
    q3:'Urahisi wa kupata huduma',
    q3o:RATE_SW,
    q4:'Kasi ya majibu',
    q4o:RATE_SW,
    q5:'Heshima',
    q5o:RATE_SW,
    q6:'Uwazi wa maelezo',
    q6o:RATE_SW,
    q7:'Usahihi',
    q7o:RATE_SW,
    q8:'Kuridhika kwa ujumla',
    q8o:RATE_SW,
    q9:'Je, suala lako limetatuliwa?',
    q9o:['Ndiyo','Kwa kiasi','Hapana'],
    q10:'Tuboreshe nini?',
    q11:'Unakubali kuwasiliana nawe kuhusu maoni haya?',
    q11o:['Ndiyo','Hapana'],
    q12:'Mawasiliano (hiari)'
  }
};

function t(k){ return T[lang][k] || k; }

function setLang(l){
  capture();
  lang = l;
  localStorage.setItem('fb_lang', l);
  applyI18n();
  if(!document.getElementById('stepQuestions').classList.contains('hidden')){
    renderQuestions();
  }
}

function capture(){
  for(var i = 1; i <= 12; i++){
    if(TEXTAREAS.indexOf('q'+i) > -1) continue;
    var c = document.querySelector('input[name="q'+i+'"]:checked');
    if(c) window.__ans['q'+i] = +c.value;
  }
  var t10 = document.getElementById('q10ta');
  if(t10) window.__ans.q10 = t10.value;
  var t12 = document.getElementById('q12ta');
  if(t12) window.__ans.q12 = t12.value;
}

function applyI18n(){
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.getElementById('langEn').classList.toggle('active', lang==='en');
  document.getElementById('langSw').classList.toggle('active', lang==='sw');
}

function updateDistricts() {
  var region = document.getElementById('fRegion').value;
  var districtSelect = document.getElementById('fDistrict');
  districtSelect.innerHTML = '<option value="">--</option>';
  if (region && DISTRICTS[region]) {
    DISTRICTS[region].forEach(function(d) {
      var o = document.createElement('option');
      o.value = d;
      o.textContent = d;
      districtSelect.appendChild(o);
    });
  }
}

function renderQuestions(){
  var wrap = document.getElementById('qWrap');
  var html = '';
  SECTIONS.forEach(function(s){
    html += '<h2 class="q-sec">'+t('sec'+s.id)+'</h2>';
    s.qs.forEach(function(q){
      html += '<div class="q-block"><p class="q-text">'+t(q)+'</p>';
      if(TEXTAREAS.indexOf(q) > -1){
        html += '<textarea id="'+q+'ta" class="fb-ta" placeholder="...">'+(window.__ans[q]||'')+'</textarea>';
      } else {
        html += '<div class="q-opts">';
        T[lang][q+'o'].forEach(function(opt,i){
          var chk = (window.__ans[q] === i) ? ' checked' : '';
          html += '<label class="q-opt"><input type="radio" name="'+q+'" value="'+i+'"'+chk+'><span>'+opt+'</span></label>';
        });
        html += '</div>';
      }
      html += '</div>';
    });
  });
  wrap.innerHTML = html;
}

function goToQuestions(){
  var name = document.getElementById('fName').value.trim();
  var phone = document.getElementById('fPhone').value.trim();
  var email = document.getElementById('fEmail').value.trim();
  var gender = document.getElementById('fGender').value;
  var region = document.getElementById('fRegion').value;
  if(!name || !phone || !email || !gender || !region){ alert(t('errPersonal')); return; }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ alert(t('errEmail')); return; }
  document.getElementById('stepPersonal').classList.add('hidden');
  document.getElementById('stepQuestions').classList.remove('hidden');
  renderQuestions();
  window.scrollTo(0,0);
}

function backToPersonal(){
  capture();
  document.getElementById('stepQuestions').classList.add('hidden');
  document.getElementById('stepPersonal').classList.remove('hidden');
}

async function submitSurvey(){
  capture();

  function getAnswerText(qNum) {
    if (window.__ans[qNum] != null && T[lang]['q'+qNum+'o']) {
      return T[lang]['q'+qNum+'o'][window.__ans[qNum]];
    }
    return null;
  }

  // Pack q10 (improvement), q11 (consent), q12 (contact) into comment column
  var extra = [];
  if (window.__ans.q10) extra.push('Improve: ' + window.__ans.q10);
  var consent = getAnswerText(11);
  if (consent) extra.push('Follow-up consent: ' + consent);
  if (window.__ans.q12) extra.push('Contact: ' + window.__ans.q12);
  var commentText = extra.join('\n');

  var payload = {
    name: document.getElementById('fName').value.trim(),
    phone: document.getElementById('fPhone').value.trim(),
    email: document.getElementById('fEmail').value.trim(),
    gender: document.getElementById('fGender').value,
    region: document.getElementById('fRegion').value,
    district: document.getElementById('fDistrict').value.trim(),
    q1: window.__ans.q1 != null ? window.__ans.q1 : null,
    q2: window.__ans.q2 != null ? window.__ans.q2 : null,
    q3: window.__ans.q3 != null ? window.__ans.q3 : null,
    q4: window.__ans.q4 != null ? window.__ans.q4 : null,
    q5: window.__ans.q5 != null ? window.__ans.q5 : null,
    q6: window.__ans.q6 != null ? window.__ans.q6 : null,
    q7: window.__ans.q7 != null ? window.__ans.q7 : null,
    q8: window.__ans.q8 != null ? window.__ans.q8 : null,
    q9: window.__ans.q9 != null ? window.__ans.q9 : null,
    comment: commentText || null,
    lang: lang
  };

  var r = await sb.from('survey_responses').insert([payload]);

  if(r.error){
    console.error("Supabase Error:", r.error);
    alert("Error saving: " + r.error.message);
    return;
  }

  document.getElementById('stepQuestions').classList.add('hidden');
  document.getElementById('stepDone').classList.remove('hidden');
  window.scrollTo(0,0);
}

// Initialize on load — populate regions and apply language
(function(){
  var reg = document.getElementById('fRegion');
  REGIONS.forEach(function(r){
    var o = document.createElement('option');
    o.value = r;
    o.textContent = r;
    reg.appendChild(o);
  });
  reg.addEventListener('change', updateDistricts);
  applyI18n();
})();
