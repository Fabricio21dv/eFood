class Game {
  description: string
  image: string
  infos: string[]
  title: string
  id: number

  constructor(
    id: number,
    description: string,
    title: string,
    image: string,
    infos: string[]
  ) {
    this.id = id
    this.description = description
    this.image = image
    this.title = title
    this.infos = infos
  }
}

export default Game
