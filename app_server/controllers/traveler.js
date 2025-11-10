module.exports.home = function(req, res) {
  res.render('travel', {
    title: 'Travlr Getaways',
    pageTitle: 'Travel',
    diveSites: [
      {
        image: 'reef1.jpg',
        name: 'Gale Reef',
        description1: 'Nestled in crystal-clear waters, Gale Reef is a diver’s paradise teeming with vibrant coral gardens and playful sea turtles.',
        description2: 'Its gentle currents make it perfect for beginners and photographers alike.'
      },
      {
        image: 'reef2.jpg',
        name: 'Dawson’s Reef',
        description1: 'Known for its dramatic drop-offs and colorful marine life, Dawson’s Reef offers thrilling exploration for intermediate and advanced divers.',
        description2: 'Keep an eye out for reef sharks and schools of barracuda.'
      },
      {
        image: 'reef3.jpg',
        name: 'Claire’s Reef',
        description1: 'A hidden gem with a serene atmosphere, Claire’s Reef features intricate coral formations and a kaleidoscope of tropical fish.',
        description2: 'It’s the ideal spot for a peaceful, awe-inspiring underwater escape.'
      }
    ]
  });
};

module.exports.travel = module.exports.home;