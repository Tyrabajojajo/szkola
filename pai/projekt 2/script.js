const player = {

    name: "Geralt",

    level: 1,

    xp: 0,

    maxXP: 100,

    skillPoints: 0,



    stats: {

        agility: 3,

        luck: 0,

        mysticism: 0

    },



    gold: 100000,

    hp: 100,

    maxHP: 100,



    weapon: {

        id: "starter-sword",

        name: "Srebrny miecz",

        baseName: "Srebrny miecz",

        upgradeLevel: 0,

        dmg: 15,

        image: "anigivare.jpg",

        weight: 3

    },



    ownedWeapons: [],



    armor: {

        helmet: null,

        chest: null,

        pants: null,

        boots: null

    },



    ownedArmor: [],



    inventory: [

        {

            name: "Mikstura leczenia",

            image: "mikstura.jpg",

            type: "healing",

            quantity: 1

        },

        {

            name: "Bomba",

            image: "bomba.jpg",

            type: "bomb",

            quantity: 1

        }

    ]

};



// DANE WYPOSAŻENIA



const armorItems = [

    {

        id: "leather-helmet",

        name: "Skórzany kaptur",

        slot: "helmet",

        image: "helmet_leather.jpg",

        price: 35,

        weight: 2,

        defense: 3,

        agility: 1,

        luck: 0,

        mysticism: 0,

        description: "Lekki kaptur ze skóry."

    },

    {

        id: "steel-helmet",

        name: "Stalowy hełm",

        slot: "helmet",

        image: "helmet_steel.jpg",

        price: 75,

        weight: 6,

        defense: 10,

        agility: 0,

        luck: 0,

        mysticism: 1,

        description: "Ciężki hełm zapewniający dobrą ochronę."

    },

    {

        id: "leather-chest",

        name: "Skórzana kurtka",

        slot: "chest",

        image: "chest_leather.jpg",

        price: 60,

        weight: 5,

        defense: 7,

        agility: 1,

        luck: 0,

        mysticism: 0,

        description: "Lekka zbroja nieograniczająca ruchów."

    },

    {

        id: "steel-chest",

        name: "Stalowy napierśnik",

        slot: "chest",

        image: "chest_steel.jpg",

        price: 120,

        weight: 12,

        defense: 20,

        agility: -1,

        luck: 0,

        mysticism: 0,

        description: "Solidna ochrona przed ciosami."

    },

    {

        id: "leather-pants",

        name: "Skórzane spodnie",

        slot: "pants",

        image: "pants_leather.jpg",

        price: 40,

        weight: 3,

        defense: 4,

        agility: 1,

        luck: 0,

        mysticism: 0,

        description: "Wygodne spodnie do podróży."

    },

    {

        id: "steel-pants",

        name: "Wzmocnione spodnie",

        slot: "pants",

        image: "pants_steel.jpg",

        price: 85,

        weight: 8,

        defense: 12,

        agility: -1,

        luck: 0,

        mysticism: 0,

        description: "Spodnie z metalowymi wzmocnieniami."

    },

    {

        id: "leather-boots",

        name: "Skórzane buty",

        slot: "boots",

        image: "boots_leather.jpg",

        price: 30,

        weight: 2,

        defense: 3,

        agility: 1,

        luck: 1,

        mysticism: 0,

        description: "Lekkie buty zapewniające swobodę ruchu."

    },

    {

        id: "steel-boots",

        name: "Stalowe buty",

        slot: "boots",

        image: "boots_steel.jpg",

        price: 70,

        weight: 6,

        defense: 9,

        agility: -1,

        luck: 0,

        mysticism: 1,

        description: "Ciężkie buty z metalowymi elementami."

    }

];



const weaponItems = [

    {

        id: "wolf-sword",

        name: "Miecz Wilka",

        type: "weapon",

        image: "sword_wolf.jpg",

        price: 100,

        dmg: 22,

        weight: 4,

        description: "Solidny miecz wiedźmiński."

    },

    {

        id: "steel-sword",

        name: "Stalowy miecz",

        type: "weapon",

        image: "sword_steel.jpg",

        price: 150,

        dmg: 28,

        weight: 6,

        description: "Ciężki miecz zadający duże obrażenia."

    }

];



// SKLEP



const shopItems = [

    {

        name: "Mikstura leczenia",

        price: 15,

        description: "Przywraca 25 HP",

        type: "healing",

        image: "mikstura.jpg"

    },

    {

        name: "Bomba",

        price: 20,

        description: "Zadaje 25 obrażeń podczas walki",

        type: "bomb",

        image: "bomba.jpg"

    },

    ...armorItems,

    ...weaponItems

];



// QUESTY



const quests = [

    {

        id: 1,

        name: "Bestia z Białego Sadu",

        description: "Pokonaj wilka terroryzującego okolicę.",

        reward: 100,

        xp: 100,

        enemy: {

            name: "Wilk",

            image: "wilk.jpg",

            hp: 100,

            damage: 18

        }

    },

    {

        id: 2,

        name: "Zaginiony kupiec",

        description: "Odnajdź kupca i pokonaj ghula.",

        reward: 75,

        xp: 150,

        enemy: {

            name: "Ghoul",

            image: "ghul.jpg",

            hp: 150,

            damage: 23

        }

    },

    {

        id: 3,

        name: "Problemy na trakcie",

        description: "Pokonaj bandytów na trakcie.",

        reward: 50,

        xp: 75,

        enemy: {

            name: "Bandyta",

            image: "bandyta.jpg",

            hp: 120,

            damage: 20

        }

    }

];



let acceptedQuests = [];

let completedQuests = [];



let currentQuest = null;

let currentEnemy = null;

let enemyHP = 0;



let attackInterval = null;

let attackPosition = 0;

let attackDirection = 1;



let battleActive = false;

// Wiedźmińskie znaki
let signCharges = 3;
const maxSignCharges = 3;
let quenActive = false;
let axiiActive = false;
let yrdenTurns = 0;



const $ = id => document.getElementById(id);





// POMOCNICZE FUNKCJE WYPOSAŻENIA



function getEquippedArmor() {

    return Object.values(player.armor)

        .filter(item => item !== null);

}



function getTotalWeight() {

    let weight = player.weapon.weight;



    getEquippedArmor().forEach(item => {

        weight += item.weight;

    });



    return weight;

}



function getMaxWeight() {

    return 30 + player.stats.agility * 2;

}



function isOverweight() {

    return getTotalWeight() > getMaxWeight();

}



function getArmorDefense() {

    const total = getEquippedArmor().reduce((sum, item) => {

        return sum + item.defense;

    }, 0);



    return Math.min(total, 60);

}



function getArmorBonus(stat) {

    return getEquippedArmor().reduce((sum, item) => {

        return sum + item[stat];

    }, 0);

}



function getEffectiveStat(stat) {

    let value = player.stats[stat] + getArmorBonus(stat);



    if (stat === "agility" && isOverweight()) {

        value = Math.floor(value * 0.5);

    }



    return Math.max(0, value);

}



function getPlayerDamage() {

    let damage = player.weapon.dmg;



    if (isOverweight()) {

        damage *= 0.8;

    }



    return Math.floor(damage);

}





// ZAKŁADKI



document.querySelectorAll(".tab").forEach(button => {

    button.addEventListener("click", () => {



        document.querySelectorAll(".tab").forEach(tab => {

            tab.classList.remove("active");

        });



        document.querySelectorAll(".tab-content").forEach(section => {

            section.hidden = true;

        });



        button.classList.add("active");



        $(button.dataset.tab).hidden = false;



        if (button.dataset.tab === "equipment") {

            renderEquipment();

        }



        if (button.dataset.tab === "kuznia") {

            renderForge();

        }



    });

});





// WYŚWIETLANIE POSTACI



function renderPlayer() {



    $("name").textContent = player.name;

    $("level").textContent = "Poziom " + player.level;



    $("gold").textContent = player.gold;

    $("shop-gold").textContent = player.gold;



    $("damage").textContent = getPlayerDamage();



    $("hp-text").textContent =

        `${player.hp} / ${player.maxHP}`;



    $("hp-bar").style.width =

        `${player.hp / player.maxHP * 100}%`;



    $("xp-text").textContent =

        `${player.xp} / ${player.maxXP}`;



    $("xp-bar").style.width =

        `${player.xp / player.maxXP * 100}%`;



    $("weapon").innerHTML = `

        <div class="item">

            <img src="${player.weapon.image}" alt="${player.weapon.name}">

            <strong>${player.weapon.name}</strong>

            <p>Obrażenia: ${getPlayerDamage()}</p>

            <p>Waga: ${player.weapon.weight} kg</p>

        </div>

    `;



    renderInventory();

    renderLevelUp();

    renderEquipment();

    renderForge();

}





// ZWYKŁY EKWIPUNEK



function renderInventory() {



    $("items").innerHTML = "";



    player.inventory.forEach((item, index) => {



        const element = document.createElement("div");



        element.className = "item";



        element.innerHTML = `

            <img src="${item.image}" alt="${item.name}">

            <strong>${item.name}</strong>

            <p>Ilość: ${item.quantity}</p>

        `;



        if (item.type !== "bomb") {

            element.addEventListener("click", () => {

                useItem(index);

            });

        }



        $("items").appendChild(element);



    });

}





// EQUIPMENT



function renderEquipment() {



    if (!$("equipment")) return;



    const totalWeight = getTotalWeight();

    const maxWeight = getMaxWeight();

    const overloaded = isOverweight();



    $("weight-text").textContent =

        `${totalWeight} / ${maxWeight} kg`;



    $("weight-bar").style.width =

        `${Math.min(totalWeight / maxWeight * 100, 100)}%`;



    $("weight-bar").classList.toggle("overweight", overloaded);



    $("weight-message").classList.toggle("overweight", overloaded);



    if (overloaded) {

        $("weight-message").textContent =

            "PRZECIĄŻENIE! Obrażenia -20%, zwinność -50%.";

    } else {

        $("weight-message").textContent =

            "Waga wyposażenia jest prawidłowa.";

    }



    $("armor-reduction").textContent =

        getArmorDefense() + "%";



    $("armor-agility").textContent =

        getArmorBonus("agility") >= 0

            ? "+" + getArmorBonus("agility")

            : getArmorBonus("agility");



    $("armor-luck").textContent =

        getArmorBonus("luck") >= 0

            ? "+" + getArmorBonus("luck")

            : getArmorBonus("luck");



    $("armor-mysticism").textContent =

        getArmorBonus("mysticism") >= 0

            ? "+" + getArmorBonus("mysticism")

            : getArmorBonus("mysticism");



    renderEquipmentSlot("helmet", "equipment-helmet");

    renderEquipmentSlot("chest", "equipment-chest");

    renderEquipmentSlot("pants", "equipment-pants");

    renderEquipmentSlot("boots", "equipment-boots");



    renderEquipmentWeapons();



}





// WYŚWIETLANIE CZĘŚCI ZBROJI



function renderEquipmentSlot(slot, containerId) {



    const container = $(containerId);

    container.innerHTML = "";



    const equipped = player.armor[slot];



    if (equipped) {



        const element = document.createElement("div");



        element.className = "equipment-item equipped";



        element.innerHTML = `

            <img src="${equipped.image}" alt="${equipped.name}">

            <strong>${equipped.name}</strong>

            <p>Założone</p>

            <p>Redukcja obrażeń: ${equipped.defense}%</p>

            <p>Waga: ${equipped.weight} kg</p>

            <button>ZDEJMIJ</button>

        `;



        element.querySelector("button").addEventListener("click", () => {

            unequipArmor(slot);

        });



        container.appendChild(element);



    } else {



        container.innerHTML = "<p>Brak założonego przedmiotu.</p>";



    }



    const owned = player.ownedArmor.filter(item => {

        return item.slot === slot && item.id !== equipped?.id;

    });



    owned.forEach(item => {



        const element = document.createElement("div");



        element.className = "equipment-item";



        element.innerHTML = `

            <img src="${item.image}" alt="${item.name}">

            <strong>${item.name}</strong>

            <p>Redukcja obrażeń: ${item.defense}%</p>

            <p>Waga: ${item.weight} kg</p>

            <p>Zwinność: ${item.agility >= 0 ? "+" : ""}${item.agility}</p>

            <p>Szczęście: ${item.luck >= 0 ? "+" : ""}${item.luck}</p>

            <p>Mistycyzm: ${item.mysticism >= 0 ? "+" : ""}${item.mysticism}</p>

            <button>ZAŁÓŻ</button>

        `;



        element.querySelector("button").addEventListener("click", () => {

            equipArmor(item.id);

        });



        container.appendChild(element);



    });



}





// ZAKŁADANIE ZBROJI



function equipArmor(id) {



    const item = player.ownedArmor.find(item => item.id === id);



    if (!item) return;



    const previous = player.armor[item.slot];



    if (previous) {

        player.ownedArmor.push(previous);

    }



    player.ownedArmor = player.ownedArmor.filter(owned => {

        return owned.id !== item.id;

    });



    player.armor[item.slot] = item;



    $("equipment-message").textContent =

        `Założono: ${item.name}`;



    renderPlayer();



}





// ZDEJMOWANIE ZBROJI



function unequipArmor(slot) {



    const item = player.armor[slot];



    if (!item) return;



    player.ownedArmor.push(item);

    player.armor[slot] = null;



    $("equipment-message").textContent =

        `Zdjęto: ${item.name}`;



    renderPlayer();



}





// WYŚWIETLANIE MIECZY



function renderEquipmentWeapons() {



    const container = $("equipment-weapon");

    container.innerHTML = "";



    const current = document.createElement("div");



    current.className = "equipment-item equipped";



    current.innerHTML = `

        <img src="${player.weapon.image}" alt="${player.weapon.name}">

        <strong>${player.weapon.name}</strong>

        <p>Aktualna broń</p>

        <p>Obrażenia: ${player.weapon.dmg}</p>

        <p>Waga: ${player.weapon.weight} kg</p>

    `;



    container.appendChild(current);



    player.ownedWeapons.forEach(weapon => {



        const element = document.createElement("div");



        element.className = "equipment-item";



        element.innerHTML = `

            <img src="${weapon.image}" alt="${weapon.name}">

            <strong>${weapon.name}</strong>

            <p>Obrażenia: ${weapon.dmg}</p>

            <p>Waga: ${weapon.weight} kg</p>

            <button>ZAŁÓŻ</button>

        `;



        element.querySelector("button").addEventListener("click", () => {

            equipWeapon(weapon.id);

        });



        container.appendChild(element);



    });



}





// ZAKŁADANIE MIECZA



function equipWeapon(id) {



    const index = player.ownedWeapons.findIndex(weapon => {

        return weapon.id === id;

    });



    if (index === -1) return;



    const newWeapon = player.ownedWeapons[index];



    player.ownedWeapons.splice(index, 1);



    player.ownedWeapons.push(player.weapon);



    player.weapon = newWeapon;



    $("equipment-message").textContent =

        `Założono broń: ${newWeapon.name}`;



    renderPlayer();



}





// UŻYWANIE PRZEDMIOTÓW POZA WALKĄ



function useItem(index) {



    const item = player.inventory[index];



    if (!item || item.quantity <= 0) return;



    if (item.type === "healing") {



        if (player.hp === player.maxHP) {

            $("inventory-message").textContent =

                "Masz pełne zdrowie!";

            return;

        }



        const healing = Math.floor(

            25 * (1 + getEffectiveStat("mysticism") * 0.1)

        );



        const previousHP = player.hp;



        player.hp = Math.min(

            player.maxHP,

            player.hp + healing

        );



        const actualHealing = player.hp - previousHP;



        item.quantity--;



        $("inventory-message").textContent =

            `Odzyskano ${actualHealing} HP!`;



    }



    if (item.type === "strength") {



        const boost = Math.floor(

            10 * (1 + getEffectiveStat("mysticism") * 0.1)

        );



        player.weapon.dmg += boost;

        item.quantity--;



        $("inventory-message").textContent =

            `Obrażenia zwiększone o ${boost}!`;



    }



    renderPlayer();

}





// SKLEP



function renderShop() {

    const shop = document.getElementById("shop-items");

    shop.innerHTML = "";



    shopItems.forEach((item, index) => {

        let alreadyBought = false;



        if (item.type === "armor") {

            alreadyBought = player.ownedArmor.some(armor => armor.id === item.id) ||

                Object.values(player.armor).some(armor => armor && armor.id === item.id);

        }



        if (item.type === "sword") {

            alreadyBought = player.ownedWeapons.some(weapon => weapon.id === item.id) ||

                player.weapon.id === item.id;

        }



        if (alreadyBought) {

            return;

        }



        const div = document.createElement("div");

        div.className = "shop-item";



        div.innerHTML = `

            <img src="${item.image}" alt="${item.name}">

            <div>

                <h3>${item.name}</h3>

                <p>${item.description}</p>

                <p>Cena: ${item.price} złota</p>

            </div>

            <button onclick="buyItem(${index})">Kup</button>

        `;



        shop.appendChild(div);

    });

}



function getSlotName(slot) {



    const names = {

        helmet: "Hełm",

        chest: "Napierśnik",

        pants: "Spodnie",

        boots: "Buty"

    };



    return names[slot];

}





// KUPOWANIE PRZEDMIOTÓW



function buyItem(index) {



    const item = shopItems[index];



    if (player.gold < item.price) {

        $("shop-message").textContent =

            "Nie masz wystarczająco złota!";

        return;

    }



    player.gold -= item.price;



    if (item.slot) {



        player.ownedArmor.push({ ...item });



    } else if (item.type === "weapon") {



        player.ownedWeapons.push({

            ...item,

            baseName: item.name,

            upgradeLevel: 0

        });



    } else {



        const existing = player.inventory.find(i => {

            return i.type === item.type;

        });



        if (existing) {



            existing.quantity++;



        } else {



            player.inventory.push({

                name: item.name,

                image: item.image,

                type: item.type,

                quantity: 1

            });



        }

    }



    $("shop-message").textContent =

        `Kupiono: ${item.name}`;



    renderPlayer();



}





// KUŹNIA



function renderForge() {

    const container = $("forge-weapon");

    if (!container) return;



    const weapon = player.weapon;

    const level = weapon.upgradeLevel || 0;

    const price = (level + 1) * 100;



    container.innerHTML = `

        <div class="forge-item">

            <img src="${weapon.image}" alt="${weapon.name}">

            <h3>${weapon.name}</h3>

            <p>Poziom ulepszenia: +${level} / +5</p>

            <p>Obrażenia: ${weapon.dmg}</p>

            ${level < 5

                ? `<p>Koszt ulepszenia do +${level + 1}: ${price} złota</p>

                   <button id="forge-upgrade">ULEPSZ BROŃ</button>`

                : `<p class="forge-max">Broń osiągnęła maksymalny poziom!</p>`}

        </div>

    `;



    const button = $("forge-upgrade");

    if (button) {

        button.disabled = player.gold < price;

        button.addEventListener("click", upgradeWeapon);

    }



    $("forge-message").textContent =

        level < 5 && player.gold < price

            ? "Nie masz wystarczająco złota."

            : "";

}



function upgradeWeapon() {

    const weapon = player.weapon;

    const level = weapon.upgradeLevel || 0;



    if (level >= 5) {

        $("forge-message").textContent = "Broń jest już maksymalnie ulepszona!";

        return;

    }



    const price = (level + 1) * 100;



    if (player.gold < price) {

        $("forge-message").textContent = "Nie masz wystarczająco złota!";

        return;

    }



    player.gold -= price;

    weapon.upgradeLevel = level + 1;

    weapon.dmg += 5;

    weapon.baseName = weapon.baseName || weapon.name.replace(/\+\d+$/, "");

    weapon.name = `${weapon.baseName} +${weapon.upgradeLevel}`;



    $("forge-message").textContent =

        `Ulepszono broń! ${weapon.name}, +5 obrażeń.`;



    renderPlayer();

    renderShop();

}



// LEVEL UP



function renderLevelUp() {



    $("skill-points").textContent = player.skillPoints;



    const stats = [

        {

            id: "agility",

            name: "Zwinność",

            description: "Zwiększa szansę na uniknięcie ataku przeciwnika.",

            effect: `Szansa na unik: ${Math.min(getEffectiveStat("agility") * 5, 50)}%`,

            value: player.stats.agility

        },

        {

            id: "luck",

            name: "Szczęście",

            description: "Zwiększa ilość zdobywanego złota i doświadczenia.",

            effect: `Bonus do nagród: +${getEffectiveStat("luck") * 5}%`,

            value: player.stats.luck

        },

        {

            id: "mysticism",

            name: "Mistycyzm",

            description: "Zwiększa skuteczność używanych przedmiotów.",

            effect: `Moc przedmiotów: +${getEffectiveStat("mysticism") * 10}%`,

            value: player.stats.mysticism

        },

        {

            id: "health",

            name: "Zdrowie",

            description: "Zwiększa maksymalną ilość punktów zdrowia.",

            effect: `Maksymalne HP: ${player.maxHP}`,

            value: player.maxHP

        },

        {

            id: "damage",

            name: "Obrażenia",

            description: "Zwiększa obrażenia zadawane przeciwnikom.",

            effect: `Obrażenia broni: ${getPlayerDamage()}`,

            value: player.weapon.dmg

        }

    ];



    $("levelup-stats").innerHTML = "";



    stats.forEach(stat => {



        const element = document.createElement("div");



        element.className = "levelup-stat";



        element.innerHTML = `

            <div class="levelup-stat-info">

                <h3>${stat.name}</h3>

                <p>${stat.description}</p>

                <strong>${stat.effect}</strong>

            </div>



            <button ${player.skillPoints <= 0 ? "disabled" : ""}>

                +1 PUNKT

            </button>

        `;



        element.querySelector("button").addEventListener("click", () => {

            upgradeStat(stat.id);

        });



        $("levelup-stats").appendChild(element);



    });

}





// ULEPSZANIE STATYSTYK



function upgradeStat(stat) {



    if (player.skillPoints <= 0) return;



    player.skillPoints--;



    if (stat === "agility") {

        player.stats.agility++;

    }



    if (stat === "luck") {

        player.stats.luck++;

    }



    if (stat === "mysticism") {

        player.stats.mysticism++;

    }



    if (stat === "health") {

        player.maxHP += 10;

        player.hp = Math.min(player.maxHP, player.hp + 10);

    }



    if (stat === "damage") {

        player.weapon.dmg += 2;

    }



    renderPlayer();



}





// QUESTY



function renderQuests() {



    $("available-quests").innerHTML = "";

    $("accepted-quests").innerHTML = "";

    $("completed-quests").innerHTML = "";



    quests.forEach(quest => {



        const isAccepted = acceptedQuests.includes(quest.id);

        const isCompleted = completedQuests.includes(quest.id);



        if (isAccepted || isCompleted) return;



        const element = document.createElement("div");



        element.className = "quest-item";



        element.innerHTML = `

            <h3>${quest.name}</h3>

            <p>${quest.description}</p>

            <p>Nagroda: ${quest.reward} złota</p>

            <p>Doświadczenie: ${quest.xp} XP</p>

            <button>PRZYJMIJ</button>

        `;



        element.querySelector("button").addEventListener("click", () => {

            acceptQuest(quest.id);

        });



        $("available-quests").appendChild(element);



    });



    acceptedQuests.forEach(id => {



        const quest = quests.find(q => q.id === id);



        const element = document.createElement("div");



        element.className = "quest-item";



        element.innerHTML = `

            <h3>${quest.name}</h3>

            <p>${quest.description}</p>

            <p>Nagroda: ${quest.reward} złota</p>

            <p>Doświadczenie: ${quest.xp} XP</p>

            <button>ROZPOCZNIJ</button>

        `;



        element.querySelector("button").addEventListener("click", () => {

            startBattle(id);

        });



        $("accepted-quests").appendChild(element);



    });



    completedQuests.forEach(id => {



        const quest = quests.find(q => q.id === id);



        const element = document.createElement("div");



        element.className = "quest-item";



        element.innerHTML = `

            <h3>${quest.name}</h3>

            <p>Ukończono!</p>

        `;



        $("completed-quests").appendChild(element);



    });



}





// PRZYJMOWANIE QUESTÓW



function acceptQuest(id) {



    acceptedQuests.push(id);



    renderQuests();



}





// WALKA



function startBattle(id) {



    currentQuest = quests.find(q => q.id === id);

    currentEnemy = currentQuest.enemy;

    enemyHP = currentEnemy.hp;



    battleActive = true;

    // Odnowienie ładunków i wyzerowanie efektów na początku walki
    signCharges = maxSignCharges;
    quenActive = false;
    axiiActive = false;
    yrdenTurns = 0;
    $("sign-panel").hidden = true;
    $("sign-button").hidden = false;



    document.querySelectorAll(".tab-content").forEach(section => {

        section.hidden = true;

    });



    document.querySelector(".tabs").hidden = true;



    $("battle").hidden = false;



    $("battle-quest-name").textContent = currentQuest.name;



    $("enemy-icon").innerHTML = `

        <img src="${currentEnemy.image}" alt="${currentEnemy.name}">

    `;



    $("enemy-name").textContent = currentEnemy.name;

    $("battle-log").textContent = "Rozpoczyna się walka!";



    $("attack-panel").hidden = true;

    $("item-panel").hidden = true;
    $("sign-panel").hidden = true;

    $("battle-result").hidden = true;



    $("fight-button").hidden = false;

    $("item-button").hidden = false;
    $("sign-button").hidden = false;

    $("escape-button").hidden = false;



    updatePlayerBattleHP();

    updateEnemyHP();



}





// PASEK ZDROWIA PRZECIWNIKA



function updateEnemyHP() {



    $("enemy-hp-text").textContent =

        `${enemyHP} / ${currentEnemy.hp}`;



    $("enemy-hp-bar").style.width =

        `${Math.max(0, enemyHP / currentEnemy.hp * 100)}%`;



}





// PASEK ZDROWIA GRACZA



function updatePlayerBattleHP() {



    $("battle-player-hp").textContent =

        `${player.hp} / ${player.maxHP}`;



    $("battle-player-hp-bar").style.width =

        `${player.hp / player.maxHP * 100}%`;



}





// ATAK GERALTA



function startAttack() {



    if (!battleActive) return;



    $("attack-panel").hidden = false;

    $("item-panel").hidden = true;



    $("fight-button").hidden = true;

    $("item-button").hidden = true;

    $("escape-button").hidden = true;
    $("sign-button").hidden = true;



    attackPosition = 0;

    attackDirection = 1;



    clearInterval(attackInterval);



    attackInterval = setInterval(() => {



        attackPosition += attackDirection * 2.5;



        if (attackPosition >= 100 || attackPosition <= 0) {

            attackDirection *= -1;

        }



        $("attack-marker").style.left =

            attackPosition + "%";



    }, 20);



}





// POTWIERDZENIE ATAKU



$("attack-confirm").addEventListener("click", () => {



    if (!battleActive) return;



    clearInterval(attackInterval);



    const accuracy = Math.abs(attackPosition - 50);



    let multiplier;



    if (accuracy < 8) {

        multiplier = 2;

    } else if (accuracy < 25) {

        multiplier = 1.5;

    } else if (accuracy < 55) {

        multiplier = 1;

    } else {

        multiplier = 0.5;

    }



    const damage = Math.floor(

        getPlayerDamage() * multiplier

    );



    enemyHP = Math.max(0, enemyHP - damage);



    $("attack-panel").hidden = true;



    $("battle-log").textContent =

        `Geralt zadaje ${damage} obrażeń!`;



    updateEnemyHP();



    if (enemyHP <= 0) {

        winBattle();

        return;

    }



    enemyTurn();



});





// TURA PRZECIWNIKA



function enemyTurn() {



    if (!battleActive) return;



    const dodgeChance = Math.min(

        getEffectiveStat("agility") * 5,

        50

    );



    const dodged = Math.random() * 100 < dodgeChance;



    if (dodged) {



        $("battle-log").textContent +=

            " Geralt uniknął ataku przeciwnika!";



        $("fight-button").hidden = false;

        $("item-button").hidden = false;
        $("sign-button").hidden = false;

        $("escape-button").hidden = false;



        return;



    }



    const rawDamage = Math.floor(

        Math.random() * 7

    ) + currentEnemy.damage;



    let finalDamage = Math.floor(rawDamage * (1 - getArmorDefense() / 100));

    if (quenActive) {
        quenActive = false;
        $("battle-log").textContent += " QUEN pochłania cały atak przeciwnika!";
        showBattleActions();
        return;
    }
    if (axiiActive) {
        finalDamage *= 0.5;
        axiiActive = false;
    }
    if (yrdenTurns > 0) {
        finalDamage *= 0.7;
        yrdenTurns--;
    }
    const damage = Math.max(1, Math.floor(finalDamage));



    player.hp = Math.max(0, player.hp - damage);



    updatePlayerBattleHP();



    $("battle-log").textContent +=

        ` ${currentEnemy.name} zadaje ${damage} obrażeń po uwzględnieniu pancerza!`;



    if (player.hp <= 0) {

        loseBattle();

        return;

    }



    $("fight-button").hidden = false;

    $("item-button").hidden = false;
        $("sign-button").hidden = false;

    $("escape-button").hidden = false;



}





// WIEDŹMIŃSKIE ZNAKI

const witcherSigns = [
    { id: "aard", name: "AARD", description: "Fala energii: 15 obrażeń i pominięcie następnej tury przeciwnika." },
    { id: "igni", name: "IGNI", description: "Ognisty podmuch: 35 obrażeń." },
    { id: "quen", name: "QUEN", description: "Tarcza: całkowicie blokuje następny atak." },
    { id: "axii", name: "AXII", description: "Umysł przeciwnika: jego następny atak zadaje 50% mniej obrażeń." },
    { id: "yrden", name: "YRDEN", description: "Pułapka: przeciwnik zadaje 30% mniej obrażeń przez 2 tury." }
];

function renderBattleSigns() {
    $("sign-charges").textContent = `${signCharges} / ${maxSignCharges}`;
    $("battle-signs").innerHTML = "";
    witcherSigns.forEach(sign => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "sign-item";
        button.disabled = signCharges <= 0;
        button.innerHTML = `<strong>${sign.name}</strong><span>${sign.description}</span>`;
        button.addEventListener("click", () => useSign(sign.id));
        $("battle-signs").appendChild(button);
    });
}

function showBattleActions() {
    $("fight-button").hidden = false;
    $("item-button").hidden = false;
    $("sign-button").hidden = false;
    $("escape-button").hidden = false;
}

function useSign(id) {
    if (!battleActive || signCharges <= 0) return;
    signCharges--;
    const power = 1 + getEffectiveStat("mysticism") * 0.1;
    let message = "";

    if (id === "aard" || id === "igni") {
        const baseDamage = id === "aard" ? 15 : 35;
        const damage = Math.floor(baseDamage * power);
        enemyHP = Math.max(0, enemyHP - damage);
        message = `Geralt używa znaku ${id.toUpperCase()} i zadaje ${damage} obrażeń!`;
        if (id === "aard") message += " Przeciwnik traci swoją turę!";
        updateEnemyHP();
        $("sign-panel").hidden = true;
        $("battle-log").textContent = message;
        if (enemyHP <= 0) { winBattle(); return; }
        if (id === "aard") { showBattleActions(); return; }
    } else if (id === "quen") {
        quenActive = true;
        message = "Geralt używa znaku QUEN. Następny atak zostanie całkowicie zablokowany.";
    } else if (id === "axii") {
        axiiActive = true;
        message = "Geralt używa znaku AXII. Następny atak będzie słabszy o 50%.";
    } else if (id === "yrden") {
        yrdenTurns = 2;
        message = "Geralt używa znaku YRDEN. Przeciwnik zadaje o 30% mniej obrażeń przez 2 tury.";
    }

    $("sign-panel").hidden = true;
    $("battle-log").textContent = message;
    enemyTurn();
}

$("sign-button").addEventListener("click", () => {
    if (!battleActive) return;
    $("sign-panel").hidden = false;
    $("item-panel").hidden = true;
    $("attack-panel").hidden = true;
    $("fight-button").hidden = true;
    $("item-button").hidden = true;
    $("sign-button").hidden = true;
    $("escape-button").hidden = true;
    renderBattleSigns();
});

$("close-signs").addEventListener("click", () => {
    $("sign-panel").hidden = true;
    showBattleActions();
});


// PRZEDMIOTY W WALCE



$("item-button").addEventListener("click", () => {



    if (!battleActive) return;



    $("item-panel").hidden = false;

    $("attack-panel").hidden = true;



    $("fight-button").hidden = true;

    $("item-button").hidden = true;
    $("sign-button").hidden = true;

    $("escape-button").hidden = true;



    renderBattleItems();



});





// WYŚWIETLANIE PRZEDMIOTÓW W WALCE



function renderBattleItems() {



    $("battle-items").innerHTML = "";



    player.inventory.forEach((item, index) => {



        if (item.quantity <= 0) return;



        const element = document.createElement("div");



        element.className = "battle-item";



        let description = "";



        if (item.type === "healing") {



            const healing = Math.floor(

                25 * (1 + getEffectiveStat("mysticism") * 0.1)

            );



            description = `Przywraca ${healing} HP`;



        } else if (item.type === "strength") {



            const boost = Math.floor(

                10 * (1 + getEffectiveStat("mysticism") * 0.1)

            );



            description = `Zwiększa obrażenia o ${boost}`;



        } else if (item.type === "bomb") {



            const damage = Math.floor(

                25 * (1 + getEffectiveStat("mysticism") * 0.1)

            );



            description = `Zadaje ${damage} obrażeń`;



        }



        element.innerHTML = `

            <img src="${item.image}" alt="${item.name}">



            <div class="battle-item-info">

                <strong>${item.name}</strong>

                <p>${description}</p>

                <small>Ilość: ${item.quantity}</small>

            </div>

        `;



        element.addEventListener("click", () => {

            useBattleItem(index);

        });



        $("battle-items").appendChild(element);



    });



    if ($("battle-items").innerHTML === "") {

        $("battle-items").textContent =

            "Nie masz żadnych przedmiotów!";

    }



}





// UŻYWANIE PRZEDMIOTÓW W WALCE



function useBattleItem(index) {



    if (!battleActive) return;



    const item = player.inventory[index];



    if (!item || item.quantity <= 0) return;



    if (item.type === "healing") {



        if (player.hp === player.maxHP) {



            $("battle-log").textContent =

                "Masz pełne zdrowie!";



            return;



        }



        const healing = Math.floor(

            25 * (1 + getEffectiveStat("mysticism") * 0.1)

        );



        const previousHP = player.hp;



        player.hp = Math.min(

            player.maxHP,

            player.hp + healing

        );



        const actualHealing = player.hp - previousHP;



        item.quantity--;



        $("battle-log").textContent =

            `Geralt używa mikstury leczenia i odzyskuje ${actualHealing} HP!`;



    }



    else if (item.type === "strength") {



        const boost = Math.floor(

            10 * (1 + getEffectiveStat("mysticism") * 0.1)

        );



        player.weapon.dmg += boost;

        item.quantity--;



        $("battle-log").textContent =

            `Geralt wzmacnia swoją broń o ${boost} obrażeń!`;



    }



    else if (item.type === "bomb") {



        const bombDamage = Math.floor(

            25 * (1 + getEffectiveStat("mysticism") * 0.1)

        );



        enemyHP = Math.max(

            0,

            enemyHP - bombDamage

        );



        item.quantity--;



        $("battle-log").textContent =

            `Geralt rzuca bombę! Przeciwnik otrzymuje ${bombDamage} obrażeń!`;



        updateEnemyHP();



        if (enemyHP <= 0) {



            $("item-panel").hidden = true;



            winBattle();



            return;



        }



    }



    $("item-panel").hidden = true;



    updatePlayerBattleHP();



    renderPlayer();



    enemyTurn();



}





// POWRÓT Z PRZEDMIOTÓW



$("close-items").addEventListener("click", () => {



    $("item-panel").hidden = true;



    $("fight-button").hidden = false;

    $("item-button").hidden = false;
    $("sign-button").hidden = false;

    $("escape-button").hidden = false;



});





// UCIECZKA



$("escape-button").addEventListener("click", () => {



    if (!battleActive) return;



    endBattle();



    $("result-title").textContent = "Uciekłeś!";



    $("result-description").textContent =

        "Zadanie nadal czeka na ukończenie.";



});





// ZDOBYWANIE DOŚWIADCZENIA



function gainXP(amount) {



    const bonus = 1 + getEffectiveStat("luck") * 0.05;



    const gainedXP = Math.floor(amount * bonus);



    player.xp += gainedXP;



    let levelUps = 0;



    while (player.xp >= player.maxXP) {



        player.xp -= player.maxXP;

        player.level++;

        player.maxXP += 50;

        player.skillPoints += 3;



        levelUps++;



    }



    if (levelUps > 0) {



        $("battle-log").textContent =

            `Awans! Geralt osiągnął poziom ${player.level}! Otrzymujesz ${levelUps * 3} punktów umiejętności!`;



    }



    renderPlayer();



    return gainedXP;



}





// ZWYCIĘSTWO



function winBattle() {



    endBattle();



    const goldReward = Math.floor(

        currentQuest.reward *

        (1 + getEffectiveStat("luck") * 0.05)

    );



    const xpReward = currentQuest.xp;



    player.gold += goldReward;



    acceptedQuests = acceptedQuests.filter(

        id => id !== currentQuest.id

    );



    completedQuests.push(currentQuest.id);



    const previousLevel = player.level;



    const gainedXP = gainXP(xpReward);



    $("battle-result").hidden = false;



    $("result-title").textContent = "Zwycięstwo!";



    let description =

        `Pokonałeś przeciwnika! Otrzymujesz ${goldReward} złota i ${gainedXP} XP!`;



    if (player.level > previousLevel) {



        description +=

            ` Awansowałeś na poziom ${player.level}!`;



        description +=

            ` Otrzymujesz ${(player.level - previousLevel) * 3} punktów umiejętności!`;



    }



    $("result-description").textContent = description;



    renderPlayer();



}





// PORAŻKA



function loseBattle() {



    endBattle();



    $("result-title").textContent = "Porażka!";



    $("result-description").textContent =

        "Geralt został pokonany. Po powrocie odzyskasz część zdrowia.";



    player.hp = 30;



    renderPlayer();



}





// ZAKOŃCZENIE WALKI



function endBattle() {



    battleActive = false;



    clearInterval(attackInterval);



    $("attack-panel").hidden = true;

    $("item-panel").hidden = true;
    $("sign-panel").hidden = true;



    $("fight-button").hidden = true;

    $("item-button").hidden = true;
    $("sign-button").hidden = true;

    $("escape-button").hidden = true;



    $("battle-result").hidden = false;



}





// POWRÓT DO QUESTÓW



$("return-button").addEventListener("click", () => {



    $("battle").hidden = true;

    $("battle-result").hidden = true;



    document.querySelector(".tabs").hidden = false;



    document.querySelectorAll(".tab-content").forEach(section => {

        section.hidden = true;

    });



    $("questy").hidden = false;



    document.querySelectorAll(".tab").forEach(tab => {

        tab.classList.remove("active");

    });



    document.querySelector('[data-tab="questy"]')

        .classList.add("active");



    renderPlayer();

    renderQuests();



});





// PRZYCISK ATAKU



$("fight-button").addEventListener("click", startAttack);





// URUCHOMIENIE STRONY



renderPlayer();

renderShop();

renderQuests();