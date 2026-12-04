const $=s=>document.querySelector(s);
const translations={
 ja:{
  navLabel:'メインナビゲーション',navAbout:'プロフィール',navProjects:'プロジェクト',navTourism:'観光',navContact:'お問い合わせ',
  menu:'メニュー',switchLanguage:'英語に切り替え',
  heroTitle:'ウェブサイトを作り、訪れたくなる場所を紹介しています。',
  heroDescription:'見やすく快適なウェブサイトを制作し、日本とネパールの旅や観光の魅力を発信しています。',
  heroProjects:'制作実績を見る',heroContact:'お問い合わせ',
  aboutTitle:'プロフィール',aboutDescription:'私はキラン・ブダです。旅行や写真、デジタルでの情報発信に関心を持つウェブ開発者・デザイナーです。アイデアや場所の魅力を伝える、使いやすいウェブサイトやビジュアルコンテンツを制作しています。',
  tourismDescription:'ネパールの文化や観光地の魅力を発信し、より多くの人にその美しさと伝統を知ってもらいたいと考えています。',
  skillsLabel:'スキル',skillJapanese:'日本語',skillEnglish:'英語',skillNepali:'ネパール語',
  projectsTitle:'プロジェクト',sweetsDescription:'夜パフェ専門店のコンセプトサイト。メニューや店舗情報、所在地を紹介します。',
  viewProject:'プロジェクトを見る',projectTwo:'Onsen2',projectTwoDescription:'客室、季節の料理、くつろぎの滞在を紹介するモダンな旅館のウェブサイト。',projectThree:'プロジェクト3',
  projectPlaceholder:'このプロジェクトの内容を一文で紹介してください。',viewDetails:'詳細を見る',
  creativeTitle:'ポスター・写真作品',galleryControls:'ギャラリー操作',galleryLeft:'ギャラリーを左にスクロール',galleryRight:'ギャラリーを右にスクロール',
  workGallery:'ポスターと写真作品',posterPreviewLabel:'ネパール観光ポスターを拡大表示',posterAlt:'ネパール観光ポスター「Discover Nepal」',
  discoverNepal:'ネパールを発見',tourismPoster:'観光ポスター',sakuraAlt:'季節の桜パフェ',sakuraTitle:'桜の夜パフェ',
  foodPhoto:'フードフォト',figAlt:'いちじくとキャラメルのパフェ',figTitle:'いちじくとキャラメル',
  strawberryAlt:'いちごとピスタチオのパフェ',strawberryTitle:'いちごとピスタチオ',
  tourismTitle:'観光スポット',tourismPhotos:'観光スポットの紹介',
  badimalikaTitle:'バディマリカ',badimalikaDescription:'ネパール西部バジュラ郡の高地にある、神聖なバディマリカを訪れてみませんか。静かな山岳風景と毎年行われる巡礼で知られ、ネパールの精神文化と自然の魅力に触れられます。',
  bhaktapurTitle:'バクタプル・ダルバール広場',bhaktapurDescription:'歴史ある寺院や王宮の中庭、伝統的なネワール建築を楽しめます。伝統工芸や名物のヨーグルト「ジュジュ・ダウ」でも知られています。',
  chitwanTitle:'チトワン国立公園',chitwanDescription:'ネパール低地の森林や草原、川辺の自然を探索できます。一角サイなどの野生動物で知られ、ガイド付きの自然体験も楽しめます。',
  previousSlide:'前のスライド',nextSlide:'次のスライド',
  contactTitle:'お問い合わせ',nameLabel:'お名前',emailLabel:'メールアドレス',messageLabel:'メッセージ',sendMessage:'メッセージを送信',
  socialMedia:'ソーシャルメディア',close:'閉じる',posterDialog:'ポスターを拡大表示',closePoster:'ポスター表示を閉じる'
 }
};
let language='en';
const langToggle=$('#langToggle');
const applyLanguage=()=>{
 const japanese=language==='ja';
 document.documentElement.lang=language;
 document.title=japanese?'キラン・ブダ｜ウェブ開発・旅行':'Kiran Budha – Web Developer & Travel Writer';
 document.querySelectorAll('[data-i18n]').forEach(element=>{
  const key=element.dataset.i18n;
  if(japanese&&translations.ja[key])element.textContent=translations.ja[key];
  else element.textContent=element.dataset.enText||element.textContent;
 });
 document.querySelectorAll('[data-i18n-aria]').forEach(element=>{
  const key=element.dataset.i18nAria;
  if(!element.dataset.enAria)element.dataset.enAria=element.getAttribute('aria-label');
  element.setAttribute('aria-label',japanese?translations.ja[key]:element.dataset.enAria);
 });
 document.querySelectorAll('[data-i18n-alt]').forEach(element=>{
  const key=element.dataset.i18nAlt;
  if(!element.dataset.enAlt)element.dataset.enAlt=element.alt;
  element.alt=japanese?translations.ja[key]:element.dataset.enAlt;
 });
 langToggle.textContent=japanese?'English':'日本語';
 langToggle.lang=japanese?'en':'ja';
 langToggle.setAttribute('aria-label',japanese?'英語に切り替え':'Switch to Japanese');
 langToggle.setAttribute('aria-pressed',String(japanese));
 mb.textContent=japanese?'メニュー':'Menu';
};
document.querySelectorAll('[data-i18n]').forEach(element=>{
 element.dataset.enText=element.textContent;
});
langToggle.addEventListener('click',()=>{
 language=language==='en'?'ja':'en';
 applyLanguage();
});
// Mobile menu
const mb=$('#menuBtn'),nav=$('#nav');
mb.addEventListener('click',()=>{
 const isOpen=nav.classList.toggle('open');
 mb.setAttribute('aria-expanded',String(isOpen));
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
 nav.classList.remove('open');
 mb.setAttribute('aria-expanded','false');
}));
// Project modal
const dlg=$('#dlg');
document.querySelectorAll('.card').forEach(c=>c.addEventListener('click',()=>{
 if(c.dataset.href){location.href=c.dataset.href;return}
 $('#dTitle').textContent=language==='ja'?(c.dataset.titleJa||c.dataset.title):c.dataset.title;
 $('#dText').textContent=language==='ja'?(c.dataset.textJa||c.dataset.text):c.dataset.text;
 dlg.showModal();
}));
$('#close').addEventListener('click',()=>dlg.close());
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
// Slider
let i=0;const n=3,tr=$('#track');
const go=k=>{i=(k+n)%n;tr.style.transform='translateX(-'+i*100+'%)'};
$('#prev').onclick=()=>go(i-1);$('#next').onclick=()=>go(i+1);
const workGallery=$('#workGallery');
$('#galleryPrev').onclick=()=>workGallery.scrollBy({left:-workGallery.clientWidth*.8,behavior:'smooth'});
$('#galleryNext').onclick=()=>workGallery.scrollBy({left:workGallery.clientWidth*.8,behavior:'smooth'});
const posterPreview=$('#posterPreview'),posterPreviewImage=$('#posterPreviewImage');
const posterItems=document.querySelectorAll('.poster-item');
const openPosterPreview=(item)=>{
  posterPreviewImage.src=item.dataset.previewSrc;
  posterPreview.showModal();
};
posterItems.forEach(item=>{
  item.addEventListener('click',()=>openPosterPreview(item));
  item.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){
      e.preventDefault();
      openPosterPreview(item);
    }
  });
});
$('#posterPreviewClose').onclick=()=>posterPreview.close();
posterPreview.onclick=e=>{if(e.target===posterPreview)posterPreview.close()};
posterPreview.oncancel=e=>{e.preventDefault();posterPreview.close()};
// Contact form (opens email app; replace address)
$('#form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
 const subject=language==='ja'?'ポートフォリオからのお問い合わせ：'+f.get('name'):'Message from '+f.get('name');
 location.href='mailto:you@example.com?subject='+encodeURIComponent(subject)+
 '&body='+encodeURIComponent(f.get('msg')+'\n\n'+f.get('email'))};