// Vienoje vietoje keičiam kontaktus:
const CONTACT = {
    phoneRaw:    '+37060012345',     // skambinimui
    phoneDisplay:'+370 600 12 345',  // rodomas tekstas
    email:       'info@mano-verslas.lt'
};

document.addEventListener('DOMContentLoaded', () => {
    // Telefonai
    document.querySelectorAll('.js-phone').forEach(el=>{
        if(el.tagName.toLowerCase()==='a') el.href='tel:'+CONTACT.phoneRaw;
        el.textContent=CONTACT.phoneDisplay;
    });
    // El. paštai
    document.querySelectorAll('.js-email').forEach(el=>{
        if(el.tagName.toLowerCase()==='a') el.href='mailto:'+CONTACT.email;
        el.textContent=CONTACT.email;
    });
    // Placeholderiai
    document.querySelectorAll('input[type="tel"]').forEach(i=>i.placeholder=CONTACT.phoneDisplay);
    document.querySelectorAll('input[type="email"]').forEach(i=>i.placeholder=CONTACT.email);
    // Metai
    const y=document.getElementById('y'); if(y) y.textContent=new Date().getFullYear();
    // JSON-LD perrašymas (jei yra)
    const n=document.getElementById('org-jsonld');
    if(n) try{
        const j=JSON.parse(n.textContent); j.telephone=CONTACT.phoneRaw; j.email=CONTACT.email;
        n.textContent=JSON.stringify(j,null,2);
    }catch{}
});
