(function(){
  var c=window.PORTFOLIO_CONFIG||{};
  var toggle=document.createElement('button');
  toggle.id='chat-toggle';toggle.setAttribute('aria-label','Open chat assistant');toggle.textContent='Ask a question';
  var box=document.createElement('div');box.className='chat-container';box.setAttribute('role','dialog');box.setAttribute('aria-label','Chat assistant');
  box.innerHTML='<div class="chat-header"><span>Saif\u2019s assistant</span><button id="close-chat" aria-label="Close chat">Close</button></div>'
   +'<div class="chat-body" id="chat-messages" aria-live="polite"><div class="message bot-msg">Hello! Ask me about Saif\u2019s projects, skills, education or contact details.</div></div>'
   +'<div class="chat-input-area"><input type="text" id="chat-input" placeholder="Type a message" aria-label="Your message"><button id="send-chat">Send</button></div>';
  document.body.appendChild(toggle);document.body.appendChild(box);
  var msgs=box.querySelector('#chat-messages'),input=box.querySelector('#chat-input');
  toggle.onclick=function(){box.style.display='flex';toggle.style.display='none';input.focus()};
  box.querySelector('#close-chat').onclick=function(){box.style.display='none';toggle.style.display='block'};
  function add(t,u){var d=document.createElement('div');d.className='message '+(u?'user-msg':'bot-msg');d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight}
  function has(s,words){return words.some(function(w){return new RegExp('\\b'+w,'i').test(s)})}
  function reply(s){
    if(has(s,['hello','hi','hey','namaste','salaam']))return 'Hello! How can I help you with Saif\u2019s portfolio?';
    if(has(s,['project','work','portfolio']))return 'Saif has built RentX, a Flask car rental website with accounts, booking and Razorpay payments, and IMEDHUB, an academic portal for MCA students with a Node.js payment server. See the Projects page.';
    if(has(s,['skill','tech','language','python','react','flask','node','mongo']))return 'Python, JavaScript, Java, HTML5, CSS3, React.js, Bootstrap, Node.js, Express.js, Flask, MongoDB, MySQL, SQLite, Git, GitHub, VS Code and Postman.';
    if(has(s,['education','study','college','mca','degree']))return 'Saif is an MCA (Master of Computer Applications) student based in Pune, Maharashtra.';
    if(has(s,['contact','email','reach','github']))return 'Email: '+c.email+(c.github?'  |  GitHub: '+c.github:'')+'. You can also use the Contact page.';
    if(has(s,['job','hire','internship','opportunit']))return 'Saif is looking to start a career as a Full-Stack Developer. Please use the Contact page.';
    return 'I\u2019m not sure about that. Try asking about projects, skills, education or contact details.';
  }
  function send(){var t=input.value.trim();if(!t)return;add(t,true);input.value='';setTimeout(function(){add(reply(t),false)},400)}
  box.querySelector('#send-chat').onclick=send;
  input.addEventListener('keydown',function(e){if(e.key==='Enter')send()});
})();
