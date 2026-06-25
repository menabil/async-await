// js practice - async and await

// API theke data ashte kichu ta shomoy lage but JS normally karor jnno wait kre na ,
// ek line er kaj sesh howa matroi onno line e chle jaay , ai problem solve korar jnnoi async and await use kora hoy

// easy vabe bolle:

// async (Asynchronous): kono function er age async likhe dile JavaScript bujhte pare je ,
// ai function er vitor amn kichu kaj ache jar jnno kichu ta time lagte pare

// await : eta shudho async function er vitor e use kora jaay , API call korar age await boshiye dile,
// JavaScript-কে বলা হয় "wait koro API theke data na asha prjnto , data pele trpr porer line er kaj shuro kro"

// example: JavaScript;
async function fetchUserData() {
  // 1. API theke response asha prjnto wait krbe
  const response = await fetch("https://api.example.com/users");

  // 2. data ashar por, sheta ke JSON e convert kora prjnto wait krbe
  const data = await response.json();

  // 3. data ready hle print krbe
  console.log(data);
}
