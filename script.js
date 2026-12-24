
//Message dans la console
console.log("Bienvenue chez Dolce Bellezza");

//Animation d'apparition des cartes 
documents.addEventlistener("DOMContentLoaded", function(){
	const cartes = document.querySelectorAll(".cartes");
	cartes.forEach(function(cartes, index){
		carte.style.opacity = "0";
		setTimeout(function(){
			carte.style.transition = "opacity 0.8s ease";
			carte.style.opacity = "1";
		}, 200 * index);
	});
});