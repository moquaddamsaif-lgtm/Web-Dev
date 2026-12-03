(function(){
  var c=window.PORTFOLIO_CONFIG||{};
  function all(s){return [].slice.call(document.querySelectorAll(s))}
  all('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});
  all('[data-email]').forEach(function(e){e.textContent=c.email;e.href='mailto:'+c.email});
  all('[data-mailto]').forEach(function(e){e.href='mailto:'+c.email+'?subject='+encodeURIComponent('Portfolio enquiry')});
  all('[data-github]').forEach(function(e){if(!c.github){e.hidden=true;return}e.href=c.github;e.target='_blank';e.rel='noopener'});
  all('[data-social]').forEach(function(box){
    var items=[];
    if(c.github)items.push([c.github,'GitHub']);
    if(c.linkedin)items.push([c.linkedin,'LinkedIn']);
    box.innerHTML=items.map(function(i){return '<a href="'+i[0]+'" target="_blank" rel="noopener">'+i[1]+'</a>'}).join('');
  });
  var form=document.getElementById('contact-form');
  if(form)form.addEventListener('submit',function(e){
    e.preventDefault();
    var n=document.getElementById('name').value.trim(),m=document.getElementById('message').value.trim();
    window.location.href='mailto:'+c.email+'?subject='+encodeURIComponent('Portfolio enquiry from '+n)+'&body='+encodeURIComponent('Hi Saif, I am '+n+'.\n\n'+m);
  });
})();
