import Game from '../../models/Restaurante'
import Product from '../Product'

import { Container, List } from './styles'

export type Props = {
  games: Game[]
}

const ProductsList = ({ games }: Props) => (
  <Container>
    <div className="container">
      <List>
        {games.map((game) => (
          <Product
            key={game.id}
            description={game.description}
            image={game.image}
            infos={game.infos}
            title={game.title}
          />
        ))}
      </List>
    </div>
  </Container>
)

export default ProductsList
