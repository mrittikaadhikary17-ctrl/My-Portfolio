(() => {
    const houses = {
        gryffindor: {
            image: 'img/Uniform/GU.jpeg',
            primary: '#B5342C',
            secondary: '#E0A93F',
            glow: 'rgba(181, 52, 44, 0.78)',
        },
        slytherin: {
            image: 'img/Uniform/Slyth.png',
            primary: '#1E6B4F',
            secondary: '#C9CDD1',
            glow: 'rgba(30, 107, 79, 0.78)',
        },
        hufflepuff: {
            image: 'img/Uniform/Huff.png',
            primary: '#D19A1D',
            secondary: '#3B3B3B',
            glow: 'rgba(209, 154, 29, 0.72)',
        },
        ravenclaw: {
            image: 'img/Uniform/RC.png',
            primary: '#2C4A7C',
            secondary: '#B8935A',
            glow: 'rgba(44, 74, 124, 0.78)',
        },
    };

    const requestedHouse = new URLSearchParams(window.location.search).get('house');
    const house = Object.prototype.hasOwnProperty.call(houses, requestedHouse)
        ? requestedHouse
        : 'gryffindor';
    const theme = houses[house];
    const root = document.documentElement;
    const home = document.getElementById('home');

    root.dataset.house = house;
    home.style.setProperty('--hero-profile-image', `url("${theme.image}")`);
    home.style.setProperty('--hero-house-primary', theme.primary);
    home.style.setProperty('--hero-house-secondary', theme.secondary);
    home.style.setProperty('--hero-house-glow', theme.glow);
})();
