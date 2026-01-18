let form = document.querySelector('form')
let searchTerm = document.querySelector('.searchTerm')

form.addEventListener('submit' , async(e)=>{
    e.preventDefault()
    let url = `https://api.tvmaze.com/search/shows?q=${searchTerm.value}`
   let res = await fetch(url)
   let data = await res.json()
   createCards(data)
    searchTerm.value = ''
})

let container = document.createElement('section')
container.classList.add('movieContainer')
function createCards(movies){
    container.innerHTML = ''
  console.log(movies);
  movies.forEach((el)=>{
    console.log(el.show);
    
    if(el?.show?.image?.medium){
    
       let card = document.createElement('div')
       card.classList.add('card')
       let img = document.createElement('img')
       img.src = el.show.image.medium
       let title = document.createElement('h2')
       title.innerText = el.show.name.slice(0,20)
        let gen = document.createElement('p')
        gen.innerHTML = el.show.genres.join(' ')


       card.appendChild(img)
       card.appendChild(title)
       card.appendChild(gen)


       container.appendChild(card)

    }
  })
}
document.body.appendChild(container)
