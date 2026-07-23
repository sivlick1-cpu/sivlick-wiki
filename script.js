const articles = {

bee1:{
title:"Сведущая",
text:`
<img src="images/bee1.png" class="article-image">

<p>3 Сушки</p>
`
},

bee2:{
title:"Разлагающаяся",
text:`
<img src="images/bee2.png" class="article-image">

<p>Пустыня</p>
`
},

bee3:{
title:"Душевная",
text:`
<img src="images/bee3.png" class="article-image">

<p>Ад, 2 Увлажнения</p>
`
},

bee4:{
title:"Едко-Кислотная",
text:`
<img src="images/bee4.png" class="article-image">

<p>Джунгли</p>
`
},

bee5:{
title:"Ядовитая",
text:`
<img src="images/bee5.png" class="article-image">

<p>Джунгли</p>
`
},

bee6:{
title:"Самовластная",
text:`
<img src="images/bee6.png" class="article-image">

<p>Охлаждение</p>
`
}

};

function showArticle(id){

document.getElementById("title").textContent =
articles[id].title;

document.getElementById("text").innerHTML =
articles[id].text;

}
