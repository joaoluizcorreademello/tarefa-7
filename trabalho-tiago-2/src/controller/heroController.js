import heroService from "../services/heroService";

class HeroController {
  addHero(name, image, type) {
    return heroService.add(name, image, type);
  }

  getHeroes() {
    return heroService.list();
  }

  removeHero(id) {
    return heroService.remove(id);
  }
}

export default new HeroController();