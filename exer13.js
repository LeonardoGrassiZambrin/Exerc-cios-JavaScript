const jogos = ["Hay Day", "Roblox", "Brawl Stars", "Clash Royale"];

console.log("\n")

console.log("O array por enquanto é:", jogos, "\n");

console.log("A segunda jogo é:", jogos[1], '\n'); 

jogos.push("Minecraft");

console.log("O array agora é:", jogos, "\n");

console.log("Lista de jogos: \n");
for (let i = 0; i < jogos.length; i++) {
  console.log(jogos[i], "\n");
}