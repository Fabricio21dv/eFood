import styled from 'styled-components'
import { cores } from '../../styles'
import { Link } from 'react-router-dom'

export const ButtonContainer = styled.button`
  background-color: ${cores.rosa};
  color: ${cores.salmao};
  font-size: 14px;
  font-weight: bold;
  padding: 4px 6px;
  display: inline-block;
`
export const ButtonLink = styled(Link)`
  background-color: ${cores.rosa};
  color: ${cores.salmao};
  font-size: 14px;
  font-weight: bold;
  padding: 4px 6px;
  display: inline-block;
  text-decoration: none;
  margin-bottom: 8px;
  margin-left: 8px;
`
