function write() {
     let person = document.getElementById('person').value;
     let fantasyworld = document.getElementById('fantasyworld').value;
     let carnivalride = document.getElementById('carnivalride').value;
     let city = document.getElementById('city').value;
     let Animals = document.getElementById('Animals').value;
     let transportation = document.getElementById('transportation').value;
     let object = document.getElementById('object').value;
     let mythicalcreature = document.getElementById('mythicalcreature').value;
     let Villain = document.getElementById('Villian').value;
     let Food = document.getElementById('Food').value;
     let weapon = document.getElementById('weapon').value;

     let Title = document.querySelector("input[name='Title']:checked").value;
     console.log(person);
     console.log("My [persons name] took me to the [name a fantasy world] carnival. As I was on the [name a thing] ride, it suddenly stopped. I meet a [name of a mythical creature]. They lead me through the tunnels of [name a city], where I meet other [give a plural of an animal]. They help me escape the carnival, by using a [name a way of transportation] to get around the tunnels faster. We take a left and i end up tripping on [name an object] and cutting my knee. The [name of mythical creature] gives me a [name a food] to heal my knee. It was disgusting. I see a light at the end of the tunnel.Just as I am about to escape, a huge [name a video game character boss] blocks the exit. I use a [name weapon] and the power of [name a food] to defeat them, and escape the carnival. ");

     document.getElementById('Output').innerHTML = ` My ${person} took me to the ${fantasyworld} carnival. As I was on the ${carnivalride} ride, it suddenly stopped. I meet a ${mythicalcreature}. They lead me through the tunnels of ${city}, where I meet other ${Animals}. They help me escape the carnival, by using a ${transportation} to get around the tunnels faster. We take a left and i end up tripping on ${object} and cutting my knee. The ${mythicalcreature} gives me a ${Food} to heal my knee. It was disgusting. I see a light at the end of the tunnel. Just as I am about to escape, a huge ${Villain} blocks the exit. I use a ${weapon} and the power of ${Food} to defeat them, and escape the carnival.`
}