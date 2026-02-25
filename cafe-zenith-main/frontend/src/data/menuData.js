export const menuData = [
    {
        id: "coffee",
        name: "Café & Boissons Chaudes",
        icon: "",
        items: [
            {
                id: "espresso",
                name: "Espresso",
                description: "Riche et corsé, notre mélange signature",
                price: 3.5,
                category: "coffee",
                isPopular: true,
            },
            {
                id: "latte",
                name: "Latte Artisan",
                description: "Lait velouté, espresso maison et art latte soigné",
                price: 5.5,
                category: "coffee",
                isChefChoice: true,
            },
            {
                id: "cappuccino",
                name: "Cappuccino CLassique",
                description: "Équilibre parfait entre espresso, lait vapeur et mousse onctueuse",
                price: 5.0,
                category: "coffee",
                isPopular: true,
            },
            {
                id: "mocha",
                name: "Mocha Belge",
                description: "Chocolat belge premium fondu avec espresso et lait chaud",
                price: 6.0,
                category: "coffee",
            },
            {
                id: "matcha",
                name: "Matcha Cérémonial",
                description: "Matcha grade cérémonial japonais au lait d'avoine",
                price: 6.5,
                category: "coffee",
                isChefChoice: true,
            },
            {
                id: "chai",
                name: "Chai Latte Épicé",
                description: "Mélange chai maison aux épices chaudes et lait vapeur",
                price: 5.5,
                category: "coffee",
            },
        ],
    },
    {
        id: "cold",
        name: "Boissons Fraîches",
        icon: "",
        items: [
            {
                id: "cold-brew",
                name: "Cold Brew",
                description: "Infusion à froid 24h, doux et naturellement sucré",
                price: 5.5,
                category: "cold",
                isPopular: true,
            },
            {
                id: "iced-latte",
                name: "Latte Glacé",
                description: "Double shot sur glace avec lait frais",
                price: 5.5,
                category: "cold",
            },
            {
                id: "fresh-juice",
                name: "Jus Pressé Frais",
                description: "Sélection quotidienne de jus de saison pressés à froid",
                price: 7.0,
                category: "cold",
            },
            {
                id: "smoothie",
                name: "Smoothie Açaí & Baies",
                description: "Açaí bio, fruits rouges, banane et lait d'amande",
                price: 8.5,
                category: "cold",
                isChefChoice: true,
            },
        ],
    },
    {
        id: "breakfast",
        name: "Petit Déjeuner",
        icon: "",
        items: [
            {
                id: "avocado-toast",
                name: "Avocado Toast Deluxe",
                description: "Avocat écrasé sur pain au levain, Œufs pochés, piment et micro-pousses",
                price: 14.0,
                category: "breakfast",
                isPopular: true,
                isChefChoice: true,
            },
            {
                id: "granola-bowl",
                name: "Bol Granola Maison",
                description: "Granola maison, yaourt grec, fruits de saison et miel",
                price: 12.0,
                category: "breakfast",
            },
            {
                id: "eggs-benedict",
                name: "Å’ufs Bénédicte",
                description: "Å’ufs pochés sur muffin anglais, sauce hollandaise et saumon fumé",
                price: 16.0,
                category: "breakfast",
                isChefChoice: true,
            },
            {
                id: "french-toast",
                name: "Pain Perdu Brioché",
                description: "Brioche épaisse avec crème vanille, fruits rouges et sirop d'érable",
                price: 15.0,
                category: "breakfast",
                isPopular: true,
            },
        ],
    },
    {
        id: "lunch",
        name: "Déjeuner",
        icon: "",
        items: [
            {
                id: "grain-bowl",
                name: "Bol Méditerranéen",
                description: "Céréales anciennes, légumes rôtis, feta, olives et sauce tahini",
                price: 16.0,
                category: "lunch",
                isPopular: true,
            },
            {
                id: "club-sandwich",
                name: "Club Sandwich Artisan",
                description: "Triple épaisseur avec dinde, bacon, avocat et aïoli maison",
                price: 17.0,
                category: "lunch",
            },
            {
                id: "soup",
                name: "Soupe du Jour",
                description: "Création quotidienne du chef servie avec pain au levain",
                price: 9.0,
                category: "lunch",
            },
            {
                id: "salmon-salad",
                name: "Salade de Saumon Grillé",
                description: "Saumon en croûte d'herbes sur mesclun avec vinaigrette aux agrumes",
                price: 19.0,
                category: "lunch",
                isChefChoice: true,
            },
        ],
    },
    {
        id: "dinner",
        name: "Dîner",
        icon: "",
        items: [
            {
                id: "steak",
                name: "Faux-Filet",
                description: "250g, beurre à l'ail rôti, frites à la truffe et légumes de saison",
                price: 38.0,
                category: "dinner",
                isChefChoice: true,
            },
            {
                id: "pasta",
                name: "Risotto Champignons Sauvages",
                description: "Riz Arborio aux cèpes, chanterelles, parmesan et huile de truffe",
                price: 24.0,
                category: "dinner",
                isPopular: true,
            },
            {
                id: "fish",
                name: "Bar Poêlé",
                description: "Filet de bar frais avec beurre blanc au citron et légumes rôtis",
                price: 32.0,
                category: "dinner",
            },
            {
                id: "vegan-bowl",
                name: "Bol Récolte Végétale",
                description: "Légumes rôtis de saison avec quinoa et chimichurri aux herbes",
                price: 22.0,
                category: "dinner",
            },
        ],
    },
    {
        id: "desserts",
        name: "Desserts",
        icon: "",
        items: [
            {
                id: "chocolate-cake",
                name: "Gâteau Chocolat Valrhona",
                description: "Gâteau riche au chocolat noir, feuille d'or et coulis framboise",
                price: 12.0,
                category: "desserts",
                isChefChoice: true,
                isPopular: true,
            },
            {
                id: "tiramisu",
                name: "Tiramisu Classique",
                description: "Tiramisu italien traditionnel aux biscuits imbibés d'espresso",
                price: 10.0,
                category: "desserts",
            },
            {
                id: "creme-brulee",
                name: "Crème Brûlée Vanille",
                description: "Crème vanille de Tahiti avec croûte de sucre caramélisé",
                price: 11.0,
                category: "desserts",
            },
            {
                id: "gelato",
                name: "Gelato Artisanale",
                description: "Trois boules de glace maison de saison",
                price: 9.0,
                category: "desserts",
            },
        ],
    },
];
export const getMenuByCategory = (categoryId) => {
    return menuData.find((cat) => cat.id === categoryId);
};
export const getAllItems = () => {
    return menuData.flatMap((cat) => cat.items);
};
export const getPopularItems = () => {
    return getAllItems().filter((item) => item.isPopular);
};
export const getChefChoiceItems = () => {
    return getAllItems().filter((item) => item.isChefChoice);
};

