const articles = {

ic2:{
title:"IndustrialCraft 2",
text:`
<h2>IndustrialCraft 2</h2>

<p>
Информация по IC2.
</p>

<ul>
<li>Энергия EU</li>
<li>Механизмы</li>
<li>Автоматизация</li>
<li>Фермы ресурсов</li>
</ul>
`
},

ae2:{
title:"Applied Energistics 2",
text:`
<h2>Applied Energistics 2</h2>

<p>
Информация по МЭ системе.
</p>
`
},

create:{
title:"Create",
text:`
<h2>Create</h2>

<p>
Механизмы и автоматизация.
</p>
`
},

guides:{
title:"Гайды",
text:`
<h2>Гайды</h2>

<p>
Ваши инструкции.
</p>
`
},

sites:{
title:"Полезные сайты",
text:`
<h2>Полезные сайты</h2>

<ul>
<li>GitHub</li>
<li>YouTube</li>
<li>Google</li>
</ul>
`
},

notes:{
title:"Заметки",
text:`
<h2>Заметки</h2>

<p>
Личные заметки.
</p>
`
},

projects:{
title:"Проекты",
text:`
<h2>Проекты</h2>

<p>
Описание проектов.
</p>
`
}

};

function showArticle(id){

document.getElementById("title").textContent =
articles[id].title;

document.getElementById("text").innerHTML =
articles[id].text;

}

document.querySelectorAll(".collapsible")
.forEach(item => {

item.addEventListener("click", () => {

const content =
item.nextElementSibling;

if(content.style.display === "none"){

content.style.display = "block";

item.textContent =
item.textContent.replace("▶","▼");

}else{

content.style.display = "none";

item.textContent =
item.textContent.replace("▼","▶");

}

});

});