const myGames = [
    {
      title: "Settlers of Catan",
      type: "strategy",
      numberOfPlayers: 4,
      rating: 8,
      shortDescription: "A resource game about building settlements."
    },
    {
      title: "Uno",
      type: "card",
      numberOfPlayers: 10,
      rating: 6,
      shortDescription: "A fast-paced card game."
    },
    {
      title: "Monopoly",
      type: "strategy",
      numberOfPlayers: 6,
      rating: 7,
      shortDescription: "A classic board game where you try to monopolize the board."
    }
  ];

  const userChoice = window.prompt(
    "I have " + myGames.length + 
    " games in my collection. Pick a number between 1 and " + myGames.length
  );

  const selectedIndex = Number(userChoice) - 1;

  window.alert(
    "You selected " + myGames[selectedIndex].title +
    ", which is a " + myGames[selectedIndex].type +
    " game for up to " + myGames[selectedIndex].numberOfPlayers +
    " players. Rating: " + myGames[selectedIndex].rating +
    ". " + myGames[selectedIndex].shortDescription
  );

  