import { Imagem, Logo, TextHeader } from './styles'

import logo from '../../assets/images/logo.png'
import fundo from '../../assets/images/fundo.png'

const Header = () => (
  <Imagem style={{ backgroundImage: `url(${fundo})` }}>
    <Logo src={logo} alt="eFood" />
    <TextHeader>
      Viva experiências gastronômicas no conforto da sua casa
    </TextHeader>
  </Imagem>
)

export default Header
