import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import { Campo, BotaoSalvar, Container } from '../../styles/styles'
import { Form } from './styles'
import { cadastrar } from '../../store/reducers/contatos'

const Formulario = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  const cadastrarContato = (evento) => {
    evento.preventDefault()

    dispatch(
      cadastrar({
        nome,
        email,
        telefone
      })
    )
    navigate('/')
  }

  return (
    <Container>
      <h2>Novo contato</h2>
      <Form onSubmit={cadastrarContato}>
        <Campo
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
          type="text"
          placeholder="Nome completo"
          required
        />
        <Campo
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
          type="email"
          placeholder="E-mail"
          required
          style={{ margin: '8px 0' }}
        />
        <Campo
          value={telefone}
          onChange={(evento) => setTelefone(evento.target.value)}
          type="tel"
          placeholder="Telefone"
          required
        />
        <BotaoSalvar type="submit" style={{ marginTop: '16px' }}>
          Cadastrar
        </BotaoSalvar>
        <BotaoSalvar
          type="button"
          onClick={() => navigate('/')}
          style={{ marginTop: '16px', backgroundColor: '#666' }}
        >
          Voltar
        </BotaoSalvar>
      </Form>
    </Container>
  )
}

export default Formulario
