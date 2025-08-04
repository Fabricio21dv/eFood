import Button from '../Button'
import Tag from '../Tag'
import { Card, Descricao, Titulo, Infos } from './styles'

type Props = {
  title: string
  description: string
  infos: string[]
  image: string
}

const Product = ({ title, description, infos, image }: Props) => (
  <Card>
    <img src={image} alt={title} />
    <Infos>
      {infos.map((info) => (
        <Tag key={info}>
          <span>{info}</span>
        </Tag>
      ))}
    </Infos>
    <Titulo>{title}</Titulo>
    <Descricao>{description}</Descricao>
    <Button type="link" to="/" title="Acesse nosso cardápio">
      Saiba mais
    </Button>
  </Card>
)

export default Product
