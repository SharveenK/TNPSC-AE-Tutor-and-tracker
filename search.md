---
title: Search
---
# 🔍 Search the portal

[🏠 Home](README.md)

<input id="q" type="search" placeholder="Type a topic, e.g. consolidation, slope deflection, CPM" style="width:100%;padding:10px;font-size:16px;box-sizing:border-box">
<div id="results" style="margin-top:12px"></div>

<script>
(function(){
  var data=[], box=document.getElementById('q'), out=document.getElementById('results');
  fetch('{{ "/assets/search.json" | relative_url }}').then(function(r){return r.json()}).then(function(d){data=d; run();});
  function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function run(){
    var q=box.value.trim().toLowerCase(); out.innerHTML='';
    if(q.length<2) return;
    var hits=data.filter(function(p){return (p.title+' '+p.text).toLowerCase().indexOf(q)>-1});
    if(!hits.length){out.innerHTML='<p>No match found.</p>';return;}
    hits.forEach(function(p){
      var t=p.text, i=t.toLowerCase().indexOf(q), snip=i>-1?t.substring(Math.max(0,i-60),i+100):'';
      out.innerHTML+='<p><a href="'+p.url+'"><b>'+esc(p.title)+'</b></a><br><small>…'+esc(snip)+'…</small></p>';
    });
  }
  box.addEventListener('input',run);
})();
</script>
