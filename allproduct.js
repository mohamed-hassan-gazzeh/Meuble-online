
const products = [
    { name: 'Colonne de salle de bain modéle 1', category: 'COLONNE', price: 1299, img: 'bain/clonne.jpg', desc: 'pratique et élégante pour ranger vos accessoires', badge: 'NEW',page : 'bain/colonne1.html' },

    { name: 'Colonne de salle de bain modele 2', category: 'COLONNE', price: 349, img: 'bain/clonne1.jpg', desc: 'pratique et élégante pour ranger vos accessoires', badge: '',page: 'bain/colonne2.html' },

    { name: 'Meuble Rangement Salle de Bain modéle 1', category: 'RANGEMENT', price: 1899, img: 'bain/rangement.jpg', desc: 'Pratique et compact, idéal pour organiser serviettes et accessoires', badge: 'BEST SELLER', page :'bain/rangement1.html' },

    { name: 'Meuble Rangement Salle de Bain modéle 2', category: 'RANGEMENT', price: 1899, img: 'bain/rangement1.jpg', desc: 'Pratique et compact, idéal pour organiser serviettes et accessoires', badge: '',page : 'bain/rangement2.html' },

    { name: 'Meuble sous lavabo modéle 1', category: 'SOUS', price: 1899, img: 'bain/sous_lavabo.jpg', desc: 'Rangement pratique et compact pour optimiser l’espace de votre salle de bain', badge: 'NEW', page : 'bain/sous1.html' },

    { name: 'Meuble sous lavabo modéle 2', category: 'SOUS', price: 1299, img: 'bain/sous_lavabo1.jpg', desc: 'Rangement pratique et compact pour optimiser l’espace de votre salle de bain', badge: 'NEW', page : 'bain/sous2.html' },

    { name: 'Meuble avec miroir medéle 1', category: 'MIROIR', price: 1299, img: 'bain/Meuble_avec_miroir.jpg', desc: 'Pratique et élégant, combine rangement et miroir pour votre salle de bain', badge: 'NEW',page : 'bain/mirroir1.html' },

    { name: 'Meuble avec miroir modéle 2', category: 'MIROIR', price: 1299, img: 'bain/Meuble_avec_miroir1.jpg', desc: 'Pratique et élégant, combine rangement et miroir pour votre salle de bain', badge: 'NEW',page : 'bain/mirroir2.html' },

    { name: 'Porte-Serviettes modéle 1', category: 'SERVIETTE', price: 599, img: 'bain/Porte-Serviettes.jpg', desc: 'Pratique pour suspendre et organiser vos serviettes dans la salle de bain', badge: '',page :'bain/port1.html' },

    { name: 'Porte-Serviettes modéle 2', category: 'SERVIETTE', price: 599, img: 'bain/Porte-Serviettes1.jpg', desc: 'Pratique pour suspendre et organiser vos serviettes dans la salle de bain', badge: '',page : 'bain/port2.html' },

    { name: 'Bureau modéle 1', category: 'BUREAU', price: 1299, img: 'bureautique/Bureau-simple.jpg', desc: 'pratique pour travail ou étude', badge: 'NEW',page :'bureautique/bureau1.html' },

    { name: 'Bureau modele 2', category: 'BUREAU', price: 349, img: 'bureautique/Bureau-simple1.jpg', desc: 'pratique pour travail ou étude', badge: '',page:'bureautique/bureau2.html' },

    { name: 'Bureau modéle 3', category: 'BUREAU', price: 1899, img: 'bureautique/Bureau-simple2.jpg', desc: 'pratique pour travail ou étude', badge: 'BEST SELLER',page:'bureautique/bureau3.html' },

    { name: 'Chaise modéle 1', category: 'CHAISE', price: 1899, img: 'bureautique/chaise_bureau.jpg', desc: 'confortable et ergonomique', badge: '',page:'bureautique/chaise1.html' },

    { name: 'Chaise modéle 2', category: 'CHAISE', price: 1899, img: 'bureautique/chaise_bureau1.jpg', desc: 'confortable et ergonomique', badge: 'NEW',page:'bureautique/chaise2.html' },

    { name: 'Armoire de bureau modéle 1', category: 'ARMOIRE', price: 1299, img: 'bureautique/Armoire_de_bureau.jpg', desc: 'pratique pour le rangement des documents', badge: 'NEW',page:'bureautique/armoir1.html' },

    { name: 'Armoire de bureau medéle 2', category: 'ARMOIRE', price: 1299, img: 'bureautique/Armoire_de_bureau1.jpg', desc: 'pratique pour le rangement des documents', badge: 'NEW',page:'bureautique/armoir2.html' },

    { name: 'Table de réunion modéle 1', category: 'TABLE', price: 1299, img: 'bureautique/Table_de_réunion.jpg', desc: 'fonctionnelle, idéale pour les espaces professionnels', badge: 'NEW',page:'bureautique/rn1.html' },

    { name: 'Table de réunion modéle 2', category: 'TABLE', price: 599, img: 'bureautique/Table_de_réunion1.jpg', desc: 'fonctionnelle, idéale pour les espaces professionnels', badge: '',page:'bureautique/rn2.html' },

    { name: 'Étagères modéle 1', category: 'ETAGIER', price: 599, img: 'bureautique/bibliotheque_decotek.jpg', desc: 'pratique pour un rangement organisé', badge: '',page:'bureautique/bib1.html' },

    { name: 'Étagères modéle 2', category: 'ETAGIER', price: 599, img: 'bureautique/bibliotheque_decotek1.jpg', desc: 'pratique pour un rangement organisé', badge: '',page:'bureautique/bib2.html' },


    { name: 'Canapé de bureau modéle 1', category: 'CANAPE', price: 449, img: 'bureautique/canape.jpg', desc: 'confortable et élégant pour espaces professionnels', badge: '',page:'bureautique/canapé1.html' },

    { name: 'Canapé de bureau mpdéle 2', category: 'CANAPE', price: 449, img: 'bureautique/canape1.jpg', desc: 'confortable et élégant pour espaces professionnels', badge: '',page:'bureautique/canapé2.html' },

    { name: 'Chaise modéle 3', category: 'CHAISE', price: 449, img: 'bureautique/chaise_bureau2.jpg', desc: 'confortable et ergonomique', badge: '',page:'chaise3.html' },
    
    { name: 'Lit à deux places modéle 1', category: 'LIT', price: 1299, img: 'Chambre_coucher/lit_chambre_à_coucher.jpg', desc: 'confortable et élégant pour la chambre à coucher', badge: 'NEW',page : 'Chambre_coucher/lit1.html' },

    { name: 'Lit à deux places modele 2', category: 'LIT', price: 349, img: 'Chambre_coucher/lit_chambre_à_coucher1.jpg', desc: 'confortable et élégant pour la chambre à coucher', badge: '',page : 'Chambre_coucher/lit2.html' },

    { name: 'Lit à deux places modéle 3', category: 'LIT', price: 1899, img: 'Chambre_coucher/lit_chambre_à_coucher2.jpg', desc: 'confortable et élégant pour la chambre à coucher', badge: 'BEST SELLER',page : 'Chambre_coucher/lit3.html' },

    { name: 'Armoire modéle 1', category: 'ARMOIRE', price: 1899, img: 'Chambre_coucher/Armoire.jpg', desc: 'spacieuse et élégante pour ranger vos vêtements', badge: '',page : 'Chambre_coucher/aremoir1.html' },

    { name: 'Armoire modéle 2', category: 'ARMOIRE', price: 1899, img: 'Chambre_coucher/Armoire1.jpg', desc: 'spacieuse et élégante pour ranger vos vêtements', badge: 'NEW',page :'Chambre_coucher/aremoir2.html' },

    { name: 'Coiffeuse modéle 1', category: 'COIFFEUSE', price: 1299, img: 'Chambre_coucher/Coiffeuse.jpg', desc: 'fonctionnelle pour organiser maquillage et accessoires', badge: 'NEW',page :'Chambre_coucher/coiffeuse1.html' },

    { name: 'Coiffeuse medéle 2', category: 'COIFFEUSE', price: 1299, img: 'Chambre_coucher/Coiffeuse2.jpg', desc: 'fonctionnelle pour organiser maquillage et accessoires', badge: 'NEW',page :'Chambre_coucher/coiffeuse2.html' },

    { name: 'Table de nuit modéle 1', category: 'NUIT', price: 1299, img: 'Chambre_coucher/Table_de_nuit.jpg', desc: 'pratique et compacte pour chambre à coucher', badge: 'NEW',page : 'Chambre_coucher/nuit1.html' },

    { name: 'Table de nuit modéle 2', category: 'NUIT', price: 599, img: 'Chambre_coucher/Table_de_nuit1.jpg', desc: 'pratique et compacte pour chambre à coucher', badge: '',page : 'Chambre_coucher/nuit2.html' },

    { name: 'Coffre de rangement modéle 1', category: 'RANGEMENT', price: 599, img: 'Chambre_coucher/Coffre_de_rangement.jpg', desc: 'pratique pour organiser vos affaires', badge: '',page:'Chambre_coucher/coffre1.html' },

    { name: 'Coffre de rangement modéle 2', category: 'RANGEMENT', price: 599, img: 'Chambre_coucher/Coffre_de_rangement1.jpg', desc: 'pratique pour organiser vos affaires', badge: '',page:'Chambre_coucher/coffre2.html' },


    { name: 'Veilleuse led lampe de chevet modéle 1', category: 'LAMP', price: 449, img: 'Chambre_coucher/lamp.jpg', desc: 'compacte, idéale comme lampe de chevet', badge: '',page:'Chambre_coucher/led1.html' },

    { name: 'Veilleuse led lampe de chevet mpdéle 2', category: 'LAMP', price: 449, img: 'Chambre_coucher/lamp1.jpg', desc: 'compacte, idéale comme lampe de chevet', badge: '',page:'Chambre_coucher/led2.html'},

    { name: 'Veilleuse led lampe de chevet mpdéle 3', category: 'LAMP', price: 449, img: 'Chambre_coucher/lamp2.jpg', desc: 'compacte, idéale comme lampe de chevet', badge: '',page:'Chambre_coucher/led3.html' },
    
    { name: 'Lit enfant modéle 1', category: 'LIT', price: 1299, img: 'chambre_enfant/Lit_enfant_simple.jpg', desc: 'sûr et confortable', badge: 'NEW', page : 'chambre_enfant/lit1.html' },

    { name: 'Lit enfant modele 2', category: 'LIT', price: 349, img: 'chambre_enfant/Lit_enfant_simple1.jpg', desc: 'sûr et confortable', badge: '',page : 'chambre_enfant/lit2.html' },

    { name: 'Lit enfant modéle 3', category: 'LIT', price: 1899, img: 'chambre_enfant/Lit_enfant_simple2.jpg', desc: 'sûr et confortable', badge: 'BEST SELLER',page : 'chambre_enfant/lit3.html' },

    { name: 'Armoire chambre enfant modéle 1', category: 'ARMOIRE', price: 1899, img: 'chambre_enfant/Armoire_chambre_enfant.jpg', desc: 'pratique et solide pour ranger les vêtements des enfants', badge: '',page: 'chambre_enfant/arrimoir1.html' },

    { name: 'Armoire chambre enfant modéle 2', category: 'ARMOIRE', price: 1899, img: 'chambre_enfant/Armoire_chambre_enfant1.jpg', desc: 'pratique et solide pour ranger les vêtements des enfants', badge: 'NEW',page : 'chambre_enfant/arrimoir2.html' },

    { name: 'Bureau enfant avec étagères modéle 1', category: 'BUREAU', price: 1299, img: 'chambre_enfant/chambre_enfant/Bureau_enfant_avec_étagères.jpg', desc: 'Bureau enfant pratique avec étagère pour ranger fournitures et livres', badge: 'NEW',page : 'chambre_enfant/bureau1.html'  },

    { name: 'Bureau enfant avec étagères medéle 2', category: 'BUREAU', price: 1299, img: 'chambre_enfant/Bureau_enfant_avec_étagères1.jpg', desc: 'Bureau enfant pratique avec étagère pour ranger fournitures et livres', badge: 'NEW',page :'chambre_enfant/bureau2.html' },

    { name: 'Table de nuit enfant modéle 1', category: 'NUIT', price: 1299, img: 'chambre_enfant/table_de_nuit_enfant.jpg', desc: 'pratique et sécurisée pour la chambre des enfants', badge: 'NEW',page :'chambre_enfant/nuit1.html' },

    { name: 'Table de nuit enfant modéle 2', category: 'NUIT', price: 599, img: 'chambre_enfant/table_de_nuit_enfant1.jpg', desc: 'pratique et sécurisée pour la chambre des enfants', badge: '',page : 'chambre_enfant/nuit2.html' },

    { name: 'Etagère pour chambre enfant modéle 1', category: 'ETAGIERE', price: 599, img: 'chambre_enfant/étagère_pour_chambre_enfant.jpg', desc: 'pratique pour organiser jouets et livres des enfants', badge: '',page : 'chambre_enfant/etage1.html' },

    { name: 'Etagère pour chambre enfant modéle 2', category: 'ETAGIERE', price: 599, img: 'chambre_enfant/étagère_pour_chambre_enfant1.jpg', desc: 'pratique pour organiser jouets et livres des enfants', badge: '',page : 'chambre_enfant/etage2.html' },


    { name: 'Chaise de Bureau enfant modéle 1', category: 'CHAISE', price: 449, img: 'chambre_enfant/chaise_enfant.jpg', desc: 'confortable et adaptée aux enfants', badge: '',page : 'chambre_enfant/chaise1.html' },

    { name: 'Chaise de Bureau enfant mpdéle 2', category: 'CHAISE', price: 449, img: 'chambre_enfant/chaise_enfant1.jpg', desc: 'confortable et adaptée aux enfants', badge: '',page :'chambre_enfant/chaise2.html' },

    { name: 'Chaise de Bureau enfant mpdéle 3 ', category: 'CHAISE', price: 449, img: 'chambre_enfant/chaise_enfant2.jpg', desc: 'confortable et adaptée aux enfants', badge: '',page : 'chambre_enfant/chaise3.html' },
    
    { name: 'Table de cuisine modéle 1', category: 'TABLE', price: 1299, img: 'cuisin/table_cuisine.jpg', desc: 'Table de cuisine pratique, idéale pour un usage quotidiens', badge: 'NEW', page : 'cuisin/table1.html' },

    { name: 'Table de cuisine modele 2', category: 'TABLE', price: 349, img: 'cuisin/table_cuisine2.jpg', desc: 'Table de cuisine pratique, idéale pour un usage quotidien', badge: '',page : 'cuisin/table2.html' },

    { name: 'able de cuisine modéle 3', category: 'TABLE', price: 1899, img: 'cuisin/table_cuisine3.jpg', desc: 'Table de cuisine pratique, idéale pour un usage quotidien', badge: 'BEST SELLER', page : 'cuisin/table3.html' },

    { name: 'Meuble bas de cuisine modéle 1', category: 'BAS', price: 1899, img: 'cuisin/meuble_bas.jpg', desc: 'pratique pour le rangement, adapté à un usage quotidien', badge: '', page : 'cuisin/bas1.html' },

    { name: 'Meuble bas de cuisine modéle 2', category: 'BAS', price: 1899, img: 'cuisin/Meuble_bas1.jpg', desc: 'pratique pour le rangement, adapté à un usage quotidien', badge: 'NEW', page : 'cuisin/bas2.html' },

    { name: 'Meuble pour Four ou Lave-vaisselle modéle 1', category: 'BAS', price: 1299, img: 'cuisin/meuble_fr_ou_vc.jpg', desc: 'pratique et fonctionnel pour la cuisine', badge: 'NEW', page : 'cuisin/bas3.html' },

    { name: 'Meuble pour Four ou Lave-vaisselle medéle 2', category: 'BAS', price: 1299, img: 'cuisin/meuble_fr_ou-vc1.jpg', desc: 'pratique et fonctionnel pour la cuisine', badge: 'NEW', page : 'cuisin/bas4.html' },

    { name: 'meuble haut de cuisine modéle 1', category: 'HAUT', price: 1299, img: 'cuisin/meuble_haut.jpg', desc: 'pratique, idéal pour le rangement au quotidien', badge: 'NEW', page : 'cuisin/haut1.html' },

    { name: 'meuble haut de cuisine modéle 2', category: 'HAUT', price: 599, img: 'cuisin/meuble_haut1.jpg', desc: 'pratique, idéal pour le rangement au quotidien', badge: '', page : 'cuisin/haut2.html' },

    { name: 'meuble haut de cuisine modéle 3', category: 'HAUT', price: 599, img: 'cuisin/meuble_haut2.jpg', desc: 'pratique, idéal pour le rangement au quotidien', badge: '', page : 'cuisin/haut3.html' },

    { name: 'buffet de cuisine modéle 1', category: 'BUFFET', price: 599, img: 'cuisin/buffet.jpg', desc: 'pratique offrant un espace de rangement fonctionnel', badge: '',page : 'cuisin/buffet1.html' },


    { name: 'buffet de cuisine modéle 2', category: 'BUFFET', price: 449, img: 'cuisin/buffet1.jpg', desc: 'pratique offrant un espace de rangement fonctionnel', badge: '',page : 'cuisin/buffet2.html' },

    { name: 'chaise de cuisine mpdéle 1', category: 'CHAISE', price: 449, img: 'cuisin/chaise_cuisine.jpg', desc: 'confortable et pratique pour un usage quotidien', badge: '', page : 'chaise1.html' },

    { name: 'chaise de cuisine mpdéle 2', category: 'CHAISE', price: 449, img: 'cuisin/chaise_cuisine1.jpg', desc: 'confortable et pratique pour un usage quotidien', badge: '', page : 'cuisin/chaise2.html' },

    { name: 'chaise de cuisine mpdéle 3', category: 'CHAISE', price: 299, img: 'cuisin/chaise_cuisin2.jpg', desc: 'confortable et pratique pour un usage quotidien', badge: 'SALE',page : 'cuisin/chaise3.html' }, 
    
    { name: 'Canapé moderne modéle 1', category: 'CANAPE', price: 1299, img: 'sallon/canapé.jpg', desc: 'Contemporary two-seater with clean lines', badge: 'NEW', page: 'sallon/OneProduct.html' },

    { name: 'Canapé moderne modele 2', category: 'CANAPE', price: 349, img: 'sallon/canape-convertible.jpg', desc: 'Contemporary two-seater with clean lines ', badge: '', page : 'sallon/canapé2.html' },

    { name: 'Chaise salon model 1', category: 'CHAISE', price: 1899, img: 'sallon/chaise.jpg', desc: 'chaise modern avec un style elegant', badge: 'BEST SELLER', page : 'sallon/chaise1.html' },

    { name: 'Chaise salon model 2', category: 'CHAISE', price: 1899, img: 'sallon/chaise2.jpg', desc: 'chaise modern avec un style elegant', badge: '', page : 'sallon/chaise2.html' },

    { name: 'Chaise salon model 3', category: 'CHAISE', price: 1899, img: 'sallon/chaise3.jpg', desc: 'chaise modern avec un style elegant', badge: 'NEW', page : 'sallon/chaise3.html' },

    { name: 'Salon modéle 1', category: 'CANAPE', price: 1299, img: 'sallon/salon1.jpg', desc: 'salon modern', badge: 'NEW', page : 'sallon/salon1.html' },

    { name: 'Salon medéle 2', category: 'CANAPE', price: 1299, img: 'sallon/salon2.jpg', desc: 'salon nouveau model en noir', badge: 'NEW', page : 'sallon/salon2.html' },

    { name: 'Salon modéle 3', category: 'CANAPE', price: 1299, img: 'sallon/salon3.jpg', desc: 'salon nouveau model en noir', badge: 'NEW', page : 'sallon/salon3.html' },

    { name: 'Table pour Télé modéle 1', category: 'TABLE TV', price: 599, img: 'sallon/table_tele.jpg', desc: 'table tv en bois avec le blanc', badge:'', page : 'sallon/tele1.html' },

    { name: 'Table pour Télé modéle 2', category: 'TABLE TV', price: 599, img: 'sallon/Table_Télé1.jpg', desc: 'table tv en bois avec le noir', badge: '', page : 'sallon/tele2.html' },

    { name: 'Table pour Télé modéle 3', category: 'TABLE TV', price: 599, img: 'sallon/Table_Télé2.jpg', desc: 'table tv modern', badge: '', page : 'sallon/tele3.html' },


    { name: 'Table basse modéle 1', category: 'TABLE BAS', price: 449, img: 'sallon/table_base.jpg', desc: 'table basse en bois', badge: '', page : 'sallon/table1.html' },

    { name: 'Table basse mpdéle 2', category: 'TABLE BAS', price: 449, img: 'sallon/table_base2.jpg', desc: 'table basse en bois', badge: '', page : 'sallon/table2.html'},

    { name: 'Table basse modéle 3', category: 'TABLE BAS', price: 449, img: 'sallon/table_base3.jpg', desc: 'table basse noir', badge: '', page : 'sallon/table3.html' },

    { name: 'Lampadaire', category: 'LIGHTING', price: 299, img: 'sallon/lampadaire.jpg', desc: 'lampe decor en bois', badge: 'SALE', page : 'sallon/lamp1.html' },

    { name: 'abat-jour modéle 1', category: 'LIGHTING', price: 299, img: 'sallon/aba1.jpg', desc: 'abat-jout', badge: 'SALE', page : 'sallon/lamp2.html' },

     { name: 'abat-jour modéle 2', category: 'LIGHTING', price: 299, img: 'sallon/aba2.jpg', desc: 'abat-jour', badge: 'SALE', page : 'sallon/lamp3.html' },
             
     { name: 'abat-jour modéle 3', category: 'LIGHTING', price: 299, img: 'sallon/aba3.jpg', desc: 'abat-jour', badge: 'SALE', page : 'sallon/lamp4.html' },




];

let currentProducts = [...products];


// Display products in the grid
function renderProducts(productsArray = currentProducts) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    if (productsArray.length === 0) {
        grid.innerHTML = '<p style="text-align:center; margin-top:20px;">No products found.</p>';
        return;
    }
    

    productsArray.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            <div class="product-image">
                <img src="${product.img}" alt="${product.name}">
            </div>
            <div class="product-overlay">
                <button class="quick-view" onclick="openProduct('${product.page}')">QUICK VIEW</button>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category.toUpperCase()}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-description">${product.desc}</div>
                <div class="product-footer">
                    <div class="product-price">${product.price} TND</div>
                    <button class="add-to-cart" onclick="addToCart('${product.name}')">EN STOCK</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Filter by category
function filterCategory(category) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    currentProducts = (category === 'all') ? [...products] : products.filter(p => p.category === category);
    renderProducts();
}

// Sort products
function sortProducts(sortBy) {
    switch (sortBy) {
        case 'price-low':
            currentProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            currentProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            currentProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            currentProducts = [...products];
    }
    renderProducts();
}

// Add to cart
function addToCart(productName) {
    cartCount++;
    document.getElementById('cart-count').textContent = cartCount;
    alert(`${productName} added to cart!`);
}

// Handle search from URL
const urlParams = new URLSearchParams(window.location.search);
const searchQuery = urlParams.get('search')?.toLowerCase() || "";

if(searchQuery) {
    currentProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchQuery) ||
        p.category.toLowerCase().includes(searchQuery)
    );
}
function openProduct(page) {
            window.location.href = page;
        }

// Initial render
renderProducts();


