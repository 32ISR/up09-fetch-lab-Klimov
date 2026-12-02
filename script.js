const BASE_URL = "https://strapi.kitek-pg.ru"
const API_URL = `${BASE_URL}/api/dota-pers-kls?populate=*`
const API_TOKEN = "88eab8d8d20355d65bc2ad48c16ac3d242fe4685514ccdef60445863c007592f38e236c5424afd944d951c28ec8c7bbc2d48d2bacdc75452568cd591050e63d5afee9ac3d75c803973dcd53a023c4d803e8341de033eb025c1ae40ded6952212ced332ee660e17f3537fac2c1226824bbdfb7f1a687762fbacb5e0cdaca13bb7"


const statueEl = document.querySelector("#status")
const cardsEl = document.querySelector("#cards")

function createCard(item){
    return `                <article class="card">
                    <img
                        class="card__image"
                        src="https://via.placeholder.com/300x200"
                        alt="Название" />
                    <div class="card__body">
                        <h2 class="card__title">${item.name}</h2>
                        <p class="card__text">${item.description}</p>
                        <div class="card__footer">
                            <span class="card__price">Сила: ${item.str}</span>
                            <span class="card__price">Ловкость: ${item.agi}</span>
                            <span class="card__price">Интелект: ${item.int}</span>
                            <span class="badge badge--yes">Подробнее</span>
                        </div>
                    </div>
                </article>
                `
}


async function loadDotapersKL(){ 
    try {
        statueEl.textContent = 'Загрузка...'

        const res = await fetch(API_URL,{
    headers:{
        Authorization: `Bearer ${API_TOKEN}`
    }
})

if(!res.ok){
    throw new Error(`Ошибка запроса:${res.status}`)
}

const data = await res.json()
    console.log(data)

cardsEl.innerHTML = data.data.map(createCard).join('')
statueEl.textContent = ""
    } catch (error) {
        console.error(error)
        statueEl .textContent = `Не удалось загрузить данные: ${error.message}`
        statueEl.classList.add(`status--error`)

    }

}
loadDotapersKL()