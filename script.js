const b=document.getElementById('menu-btn'),n=document.querySelector('.navbar');
b.onclick=()=>b.setAttribute('aria-expanded',n.classList.toggle('open'));
n.onclick=()=>{n.classList.remove('open');b.setAttribute('aria-expanded','false')};

(()=>{
const $=i=>document.getElementById(i);
const sabores={},cart=[];
document.querySelectorAll('#salgadas li,#doces li').forEach(li=>{const t=li.querySelectorAll('.top span');sabores[t[0].textContent]=Math.round(parseFloat(t[1].textContent.replace('R$','').replace(',','.'))*100)});
const bebidas={'Coca-Cola 2L':1500,'Guaraná 1,5L':1200,'Mineiro 1,5L':1000,'Água com gás':400,'Água mineral':300};
for(const n in sabores){$('s1').add(new Option(n,n));$('s2').add(new Option(n,n))}
for(const n in bebidas)$('beb').add(new Option(n,n));
const rs=c=>'R$ '+(c/100).toFixed(2).replace('.',',');
const soma=()=>cart.reduce((a,i)=>a+i.q*i.v,0);
const linha=i=>i.q+'x '+i.n+' - '+rs(i.q*i.v);
function draw(){
 $('cart').textContent='';
 cart.forEach((i,k)=>{const li=document.createElement('li'),b=document.createElement('button');li.textContent=linha(i)+' ';b.type='button';b.textContent='Remover';b.onclick=()=>{cart.splice(k,1);draw()};li.append(b);$('cart').append(li)});
 $('total').textContent='Total: '+rs(soma());
}
function add(n,v){const i=cart.find(x=>x.n===n);i?i.q++:cart.push({n,v,q:1});$('erro').textContent='';draw()}
$('addp').onclick=()=>{const a=$('s1').value,b=$('s2').value,bd=$('borda').value,meio=b&&b!==a;
 let n=meio?a+' + '+b+' (meio a meio)':a;
 n+=' - Grande (8 fatias)';if(bd)n+=', borda de '+bd;
 add(n,Math.max(sabores[a],meio?sabores[b]:0)+(bd?1500:0));$('s2').value='';$('borda').value=''};
$('addb').onclick=()=>add($('beb').value,bebidas[$('beb').value]);
document.querySelectorAll('.add').forEach(a=>a.onclick=()=>{$('s1').value=a.dataset.s});
$('enviar').onclick=()=>{
 const nome=$('nome').value.trim(),hora=$('hora').value,obs=$('obs').value.trim();
 if(!cart.length)return $('erro').textContent='Adicione pelo menos um item ao pedido.';
 if(!nome)return $('erro').textContent='Informe seu nome.';
 if(hora&&(hora<'18:00'||hora>'23:00'))return $('erro').textContent='Escolha um horário entre 18h e 23h.';
 $('erro').textContent='';
 let m='Olá! Gostaria de fazer o seguinte pedido:\n\n'+cart.map(i=>'• '+linha(i)).join('\n')+'\n\nTotal: '+rs(soma())+'\n\nNome: '+nome+'\nReceber por: Retirada';
 if(hora)m+='\nHorário: '+hora;
 if(obs)m+='\nObservações: '+obs;
 window.open('https://wa.me/5562999446909?text='+encodeURIComponent(m),'_blank');
};
draw();
})();
