import ky from 'ky';

const pokeClient = ky.create({
  prefix: 'https://pokeapi.co/api/v2',
});

export default pokeClient;
