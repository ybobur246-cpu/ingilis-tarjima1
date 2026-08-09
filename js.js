let inp=document.querySelector('input')
let but=document.querySelector('button')
let ul=document.querySelector('ul')
but.addEventListener('click',()=>{
  let li=document.createElement('li')
  li.innerHTML=`${inp.value}`
  ul.appendChild(li)
})