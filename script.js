let btnAjouter = document.getElementById("btn-add");
let inpIntitule = document.getElementById("intitule");
let inpMontant = document.getElementById("montant");
let categorie = document.getElementById("categorie");

//btnAjouter.addEventListener("click", clickHandler());
btnAjouter.addEventListener("click", () => {
  console.log(inpIntitule.value, inpMontant.value, categorie.value);
});
