// Additions for the static restoration of carbonpotentials.org (December 2026).
// The original site was a Laravel application; these replace two server features.
(function(){
  // 1. /compare?p=<id> preselected a potential on the server side.
  var p=parseInt((location.search.match(/[?&]p=(\d+)/)||[])[1],10);
  var el=document.querySelector('compare');
  if(el&&p){el.setAttribute(':selected-potential',String(p));}
  // 2. The "download" button on each plot asked the server for a CSV of the traces.
  window.cpDownloadTraces=function(plot,traces,nameFn,tab){
    var strip=function(s){return String(s==null?'':s).replace(/<[^>]*>/g,'');};
    var q=function(s){return '"'+strip(s).replace(/"/g,'""')+'"';};
    var rows=[['trace',strip(plot.label_x)||'x',strip(plot.label_y)||'y'].map(q).join(',')];
    for(var i in traces){var t=traces[i],x=String(t.data_x).split(','),y=String(t.data_y).split(',');
      for(var j=0;j<x.length;j++){rows.push([q(nameFn(t)),x[j].trim(),(y[j]||'').trim()].join(','));}}
    var name=strip(plot.title).replace(/[^A-Za-z0-9]+/g,'_')+(tab&&tab.name?'_'+strip(tab.name).replace(/[^A-Za-z0-9.]+/g,'_'):'')+'.csv';
    var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows.join('\n')],{type:'text/csv'}));
    a.download=name;document.body.appendChild(a);a.click();document.body.removeChild(a);
  };
})();
