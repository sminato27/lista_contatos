import { useSelector } from 'react-redux'
import Contato from '../../components/Contato'
import { Container } from '../../styles/styles'
const ListaDeContatos = () => {
  const { itens } = useSelector((state) => state.contatos)

  return (
    <Container>
      <ul>
        {itens.map((c) => (
          <li key={c.id}>
            <Contato
              id={c.id}
              nome={c.nome}
              email={c.email}
              telefone={c.telefone}
            />
          </li>
        ))}
      </ul>
    </Container>
  )
}

export default ListaDeContatos
