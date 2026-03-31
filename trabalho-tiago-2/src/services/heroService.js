import heroes from "../models/ heroes";

class HeroService {
  add(name, image, type) {
    if (!name || name.trim().length === 0) {
      return { error: "O nome precisa ter caracteres." };
    }

    const newHero = {
      id: Date.now(),
      name,
      image,
      type,
    };

    heroes.push(newHero);
    return newHero;
  }

  list() {
    return heroes;
  }

  remove(id) {
    const index = heroes.findIndex((hero) => hero.id === id);

    if (index !== -1) {
      heroes.splice(index, 1);
    }

    return heroes;
  }
}

export default new HeroService();