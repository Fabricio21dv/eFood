import { useParams } from 'react-router-dom'

import { HeaderFoods } from '../../components/Header'
import SaibaMaisList from '../../components/SaibaMaisList'
import Cart from '../../components/Cart'

import { useGetRestaurantQuery } from '../../services/api'

const SaibaMais = () => {
  const { id } = useParams<{ id: string }>()

  const { data: restaurantes, isLoading } = useGetRestaurantQuery(id || '')

  if (isLoading) return <h3>Carregando...</h3>
  if (!restaurantes) return <h3>Restaurante não encontrado</h3>

  return (
    <>
      <HeaderFoods />
      <SaibaMaisList foods={restaurantes} cardapio={restaurantes.cardapio} />
      <Cart />
    </>
  )
}

export default SaibaMais
