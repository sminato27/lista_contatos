import styled from 'styled-components'
import { Botao } from '../../styles/styles'

export const Card = styled.div`
  background-color: #fcfcfc;
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
  padding: 16px;
  margin-bottom: 32px;
  border-radius: 16px;
`

export const Nome = styled.h3`
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 16px;
`

export const Dados = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
`

export const Info = styled.input`
  display: block;
  width: 100%;
  color: #8b8b8b;
  font-size: 14px;
  border: none;
  background-color: transparent;
  padding: 4px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);

  &:disabled {
    border-bottom: none;
  }
`

export const BarraAcoes = styled.div`
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  padding-top: 16px;
`

export const BotaoCancelarRemover = styled(Botao)`
  background-color: #c23616;
`
